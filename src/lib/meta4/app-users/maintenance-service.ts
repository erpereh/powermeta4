import "server-only";

/**
 * Orquestación de «Mantenimiento de usuarios» editable: la ficha con sus
 * catálogos y el ensayo o la grabación de la pantalla completa.
 *
 * Como en la pantalla de Meta4, el guardado va en una sola transacción:
 * los campos de la cuenta, los accesos por sociedad y los alias.
 */
import type { ResolvedAuthSession } from "@/lib/auth/service";
import { runPortalSelect } from "@/lib/portal/peoplenet/query";

import {
  parseAppUserAccesses,
  parseAppUserAliases,
  planAppUserAccesses,
  planAppUserAliases,
  type AppUserAccessRow,
  type AppUserAliasRowValue,
} from "./accesses";
import { USER_MAINTENANCE_COLUMNS, validateAppUserValues } from "./editable";
import { isMeta4AppUsersError } from "./errors";
import { applyUserMaintenance } from "./maintenance-write";
import { appUserWriteMode } from "./mode";
import {
  authorizeAppUserAccount,
  getAppUserCatalogs,
  loadAppUserAliases,
  loadAppUserLogonForbidden,
  loadAppUserWriter,
  readAppUserProfiles,
  type AppUsersDeps,
} from "./service";
import { APP_USER_DOMAINS } from "./sql";
import { mapMaintenance, mapProfileRows } from "./mapper";
import { AppUserWriteError } from "./write";
import type {
  AppUserCatalogEntry,
  UserMaintenanceAccessValue,
  UserMaintenanceAliasValue,
  UserMaintenanceCatalogs,
  UserMaintenanceEditor,
  UserMaintenanceWriteResult,
} from "./types";

const domainCatalog = async (deps: AppUsersDeps): Promise<readonly AppUserCatalogEntry[]> => {
  const select = deps.select ?? runPortalSelect;
  const rows = await select<{
    ID_DOMAIN: string | null;
    N_DOMAINESP: string | null;
    N_DOMAINENG: string | null;
  }>(APP_USER_DOMAINS);
  return rows.flatMap((row) => {
    const id = row.ID_DOMAIN?.trim();
    if (!id) return [];
    return [{ id, name: row.N_DOMAINESP?.trim() || row.N_DOMAINENG?.trim() || null }];
  });
};

const maintenanceCatalogs = async (deps: AppUsersDeps): Promise<UserMaintenanceCatalogs> => {
  const [catalogs, domains] = await Promise.all([getAppUserCatalogs(deps), domainCatalog(deps)]);
  return { ...catalogs, domains };
};

/** Valor de las columnas que edita esta pantalla, como las espera el formulario. */
const maintenanceValues = (row: Readonly<Record<string, unknown>>): Record<string, string> => {
  const values: Record<string, string> = {};
  for (const column of USER_MAINTENANCE_COLUMNS) {
    const raw = row[column];
    if (raw === null || raw === undefined) {
      values[column] = "";
      continue;
    }
    values[column] = raw instanceof Date ? raw.toISOString().slice(0, 10) : String(raw).trim();
  }
  return values;
};

/** La ficha editable: cuenta, accesos, alias, catálogos y modo. */
export const getUserMaintenanceEditor = async (
  authSession: ResolvedAuthSession,
  appUserId: string,
  deps: AppUsersDeps = {},
): Promise<UserMaintenanceEditor> => {
  const authorized = await authorizeAppUserAccount(authSession, appUserId, deps);
  const profileRows = await readAppUserProfiles(authorized, appUserId, deps);
  const aliases = await loadAppUserAliases(authorized, appUserId, deps);
  const logonForbidden = await loadAppUserLogonForbidden(authorized, appUserId, deps);
  const defaultProfileId =
    authorized.row.ID_APP_ROLE_DEF === null
      ? null
      : String(authorized.row.ID_APP_ROLE_DEF).trim() || null;
  const profiles = mapProfileRows(profileRows, defaultProfileId);

  return {
    record: mapMaintenance(authorized.identity, authorized.row, profiles, aliases, logonForbidden),
    catalogs: await maintenanceCatalogs(deps),
    mode: appUserWriteMode(),
    values: maintenanceValues(authorized.row),
    accesses: profiles.flatMap((profile) =>
      profile.societies.map((access) => ({
        appRole: profile.id,
        society: access.society,
        start: access.dates.start ?? "",
        end: access.dates.end ?? "",
      })),
    ),
    aliases:
      aliases === null
        ? null
        : aliases.flatMap((alias) =>
            alias.domainId === null ? [] : [{ domain: alias.domainId, alias: alias.name }],
          ),
  };
};

export type UserMaintenanceUpdateInput = {
  readonly appUserId: string;
  readonly values: Readonly<Record<string, string>>;
  readonly accesses: unknown;
  readonly aliases: unknown;
};

/**
 * Ensaya o graba la pantalla completa. Sin `commit` la transacción se deshace
 * siempre; con `commit` solo graba en modo `directo`.
 */
export const runUserMaintenanceUpdate = async (
  authSession: ResolvedAuthSession,
  input: UserMaintenanceUpdateInput,
  options: { readonly commit?: boolean } = {},
  deps: AppUsersDeps = {},
): Promise<UserMaintenanceWriteResult> => {
  const commit = options.commit === true;
  if (commit && appUserWriteMode() !== "directo") {
    return {
      ok: false,
      message:
        "La grabación está desactivada en este servidor (META4_APP_USER_MODE). Solo se puede ensayar.",
    };
  }

  try {
    const authorized = await authorizeAppUserAccount(authSession, input.appUserId, deps);
    const catalogs = await maintenanceCatalogs(deps);
    const ids = {
      userTypes: catalogs.userTypes.map(({ id }) => id),
      appRoles: catalogs.appRoles.map(({ id }) => id),
      societies: catalogs.societies.map(({ id }) => id),
    };

    // Solo las columnas de esta pantalla: el resto de la cuenta no se toca.
    const submitted: Record<string, string> = {};
    for (const column of USER_MAINTENANCE_COLUMNS) {
      const value = input.values[column];
      if (typeof value === "string") submitted[column] = value;
    }
    const { values, errors } = validateAppUserValues(submitted, ids);

    const current = await getUserMaintenanceEditor(authSession, input.appUserId, deps);
    const accessPlan = planAppUserAccesses(
      current.accesses.map(toAccessRow),
      parseAppUserAccesses(input.accesses),
      { appRoles: ids.appRoles, societies: ids.societies },
    );
    const aliasPlan =
      current.aliases === null
        ? { operations: [], errors: [{ message: "Los alias no se han podido leer." }] }
        : planAppUserAliases(current.aliases.map(toAliasRow), parseAppUserAliases(input.aliases), {
            domains: catalogs.domains.map(({ id }) => id),
          });

    const issues = [...accessPlan.errors, ...aliasPlan.errors].map(({ message }) => message);
    if (errors.length > 0 || issues.length > 0) {
      return {
        ok: false,
        message: "Revisa los campos marcados.",
        errors: errors.length > 0 ? errors : undefined,
        issues: issues.length > 0 ? issues : undefined,
      };
    }

    const owner = await loadAppUserWriter(
      authSession.authContext.username,
      deps.select ?? runPortalSelect,
    );
    const report = await applyUserMaintenance(
      input.appUserId,
      authorized.row,
      { values, accesses: accessPlan.operations, aliases: aliasPlan.operations },
      owner,
      { commit },
    );
    deps.log?.("meta4-user-maintenance-write", {
      society: authorized.society,
      code: report.committed ? "GRABADO" : "ENSAYO",
      account: String(report.account.length),
      accesses: String(report.accesses.length),
      aliases: String(report.aliases.length),
    });

    return {
      ok: true,
      report: {
        account: report.account,
        accesses: report.accesses.map((operation) =>
          operation.kind === "delete"
            ? { kind: operation.kind, ...operation.key }
            : {
                kind: operation.kind,
                appRole: operation.row.appRole,
                society: operation.row.society,
              },
        ),
        aliases: report.aliases.map((operation) =>
          operation.kind === "delete"
            ? { kind: operation.kind, domain: operation.domain }
            : { kind: operation.kind, domain: operation.row.domain },
        ),
        statements: report.statements,
        committed: report.committed,
      },
      // Grabado: la ficha tiene que ver el estado nuevo, no el de antes.
      editor: report.committed
        ? await getUserMaintenanceEditor(authSession, input.appUserId, deps)
        : current,
    };
  } catch (error) {
    if (isMeta4AppUsersError(error)) return { ok: false, message: error.message };
    if (error instanceof AppUserWriteError) return { ok: false, message: error.message };
    return {
      ok: false,
      message: commit
        ? "No se ha podido grabar el cambio en PeopleNet."
        : "No se ha podido ensayar el cambio en PeopleNet.",
    };
  }
};

const toAccessRow = (value: UserMaintenanceAccessValue): AppUserAccessRow => ({
  appRole: value.appRole,
  society: value.society,
  start: value.start === "" ? null : value.start,
  end: value.end === "" ? null : value.end,
});

const toAliasRow = (value: UserMaintenanceAliasValue): AppUserAliasRowValue => ({
  domain: value.domain,
  alias: value.alias === "" ? null : value.alias,
});
