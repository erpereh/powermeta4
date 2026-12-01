import "server-only";

/**
 * Orquestación de «Impersonarse» editable: lo que PeopleNet guarda sobre la
 * suplantación del usuario conectado y el ensayo o la grabación de sus tres
 * tablas.
 *
 * Solo se tocan las filas del usuario de la sesión y solo pueden apuntar a
 * cuentas de la sociedad activa. Antes de escribir se comprueba que la máscara
 * del rol permite cada operación sobre cada objeto lógico
 * (`M4RDC_SEC_LOBJ`), como hace la LDB de Meta4.
 */
import type { ResolvedAuthSession } from "@/lib/auth/service";
import { runPortalSelect, type PortalSqlParam } from "@/lib/portal/peoplenet/query";

import { Meta4AppUsersError, isMeta4AppUsersError } from "./errors";
import { planImpersonation, type ImpersonationPlan } from "./impersonation";
import { applyImpersonation } from "./impersonation-write";
import { appUserWriteMode } from "./mode";
import {
  getImpersonationAuthorization,
  listAppUserIdentities,
  loadAppUserWriter,
  type AppUsersDeps,
} from "./service";
import { MASK_ALLOWS_DELETE, MASK_ALLOWS_INSERT, MASK_ALLOWS_UPDATE } from "./sql";
import type {
  ImpersonationEditor,
  ImpersonationWriteResult,
  ImpersonationSubmissionInput,
} from "./types";
import { AppUserWriteError, type AppUserRowOwner } from "./write";

/** Objetos lógicos de Meta4 detrás de cada tabla de la suplantación. */
const OBJECTS = {
  targets: "SSC_USERS_TO_IMPERSONATE",
  debugUser: "SSC_DEBUG_USERS",
  identities: "SSC_USER_IMPERSONATION",
} as const;

const UNRESTRICTED_MASK = "M4ADM";

const objectParam = (value: string): PortalSqlParam => ({
  type: "varchar",
  length: 60,
  value,
});

/** La ficha editable: lo que hay, las cuentas de la sociedad y el modo. */
export const getImpersonationEditor = async (
  authSession: ResolvedAuthSession,
  deps: AppUsersDeps = {},
): Promise<ImpersonationEditor> => {
  const [authorization, accounts] = await Promise.all([
    getImpersonationAuthorization(authSession, deps),
    listAppUserIdentities(authSession, deps),
  ]);
  return { authorization, accounts: accounts.users, mode: appUserWriteMode() };
};

/** Operaciones que la máscara del rol no permite, nombradas una a una. */
const deniedOperations = async (
  plan: ImpersonationPlan,
  mask: string,
  select: typeof runPortalSelect,
): Promise<string[]> => {
  if (mask === "" || mask === UNRESTRICTED_MASK) return [];
  const needed = new Set<string>();
  const add = (object: string, kind: string) => needed.add(`${object}\u0000${kind}`);
  for (const operation of plan.targets) add(OBJECTS.targets, operation.kind);
  for (const operation of plan.debugUser) add(OBJECTS.debugUser, operation.kind);
  for (const operation of plan.identities) add(OBJECTS.identities, operation.kind);

  const denied: string[] = [];
  for (const entry of needed) {
    const [object, kind] = entry.split("\u0000");
    const statement =
      kind === "insert"
        ? MASK_ALLOWS_INSERT
        : kind === "update"
          ? MASK_ALLOWS_UPDATE
          : MASK_ALLOWS_DELETE;
    const rows = await select<{ ID_OBJECT: string | null }>(statement, {
      mask: objectParam(mask),
      object: objectParam(object ?? ""),
    });
    if (rows.length === 0) {
      const label = kind === "insert" ? "insertar" : kind === "update" ? "modificar" : "borrar";
      denied.push(`${label} en ${object}`);
    }
  }
  return denied;
};

/**
 * Ensaya o graba las tres tablas. Sin `commit` la transacción se deshace
 * siempre; con `commit` solo graba en modo `directo`.
 */
export const runImpersonationUpdate = async (
  authSession: ResolvedAuthSession,
  input: ImpersonationSubmissionInput,
  options: { readonly commit?: boolean } = {},
  deps: AppUsersDeps = {},
): Promise<ImpersonationWriteResult> => {
  const commit = options.commit === true;
  if (commit && appUserWriteMode() !== "directo") {
    return {
      ok: false,
      message:
        "La grabación está desactivada en este servidor (META4_APP_USER_MODE). Solo se puede ensayar.",
    };
  }

  try {
    const select = deps.select ?? runPortalSelect;
    const editor = await getImpersonationEditor(authSession, deps);
    const appUserId = editor.authorization.appUserId;
    const plan = planImpersonation(
      {
        targets: editor.authorization.targets.map(({ appUserId: id }) => id),
        debugUser: editor.authorization.debugUsers[0] ?? null,
        identities: editor.authorization.current.flatMap((identity) =>
          identity.debugUser === null || identity.impersonatedUser === null
            ? []
            : [
                {
                  debugUser: identity.debugUser,
                  impersonatedUser: identity.impersonatedUser,
                  reason: identity.reason,
                },
              ],
        ),
      },
      input,
      editor.accounts.map(({ appUserId: id }) => id),
    );

    if (plan.errors.length > 0) {
      return { ok: false, message: "Revisa los datos marcados.", issues: plan.errors };
    }

    const owner = await loadAppUserWriter(authSession.authContext.username, select);
    const denied = await deniedOperations(plan, owner.mask, select);
    if (denied.length > 0) {
      return {
        ok: false,
        message: `La máscara ${owner.mask} del rol ${owner.appRole} no permite ${denied.join(", ")}.`,
      };
    }

    const rowOwner: AppUserRowOwner = { secUser: owner.secUser, appRole: owner.appRole };
    const report = await applyImpersonation(appUserId, plan, rowOwner, { commit });
    deps.log?.("meta4-impersonation-write", {
      society: editor.authorization.society,
      code: report.committed ? "GRABADO" : "ENSAYO",
      targets: String(report.targets.length),
      debugUser: String(report.debugUser.length),
      identities: String(report.identities.length),
    });

    return {
      ok: true,
      report,
      // Grabado: la pantalla tiene que ver el estado nuevo, no el de antes.
      editor: report.committed ? await getImpersonationEditor(authSession, deps) : editor,
    };
  } catch (error) {
    if (isMeta4AppUsersError(error)) return { ok: false, message: error.message };
    if (error instanceof AppUserWriteError) return { ok: false, message: error.message };
    if (error instanceof Meta4AppUsersError) return { ok: false, message: error.message };
    return {
      ok: false,
      message: commit
        ? "No se ha podido grabar la suplantación en PeopleNet."
        : "No se ha podido ensayar la suplantación en PeopleNet.",
    };
  }
};
