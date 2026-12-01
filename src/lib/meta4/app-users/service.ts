import "server-only";

import type { ResolvedAuthSession } from "@/lib/auth/service";
import { getMeta4OperationalContext } from "@/lib/meta4/operational-context";
import {
  organizationParam,
  runPortalSelect,
  type PortalSqlParam,
  type PortalSqlRow,
} from "@/lib/portal/peoplenet/query";

import {
  APP_USER_EDITABLE_FIELDS,
  validateAppUserValues,
  type AppUserFormValues,
} from "./editable";
import { isMeta4AppUsersError, Meta4AppUsersError } from "./errors";
import { APP_USER_LOCK_FIELD, appUserLockState, appUserLockWrites } from "./lock";
import { appUserWriteMode } from "./mode";
import { applyAppUserUpdate, AppUserWriteError, type AppUserRowOwner } from "./write";
import {
  mapAccount,
  mapAliasRows,
  mapIdentityRows,
  mapImpersonationTargets,
  mapLogonForbiddenRows,
  type AppUserAccountRow,
  type AppUserAliasRow,
  type AppUserIdentityRow,
  type AppUserLogonForbiddenRow,
  type AppUserProfileRow,
  type ImpersonationTargetRow,
} from "./mapper";
import {
  APP_USER_ACCOUNT,
  APP_USER_MASK_UPDATE,
  APP_USER_ROLE_MASK,
  APP_USER_ROLES,
  APP_USER_SOCIETIES,
  APP_USER_TYPES,
  APP_USER_WRITER_ROLE,
  APP_USER_ALIASES,
  APP_USER_LOGON_FORBIDDEN,
  APP_USER_PROFILES,
  APP_USERS_BY_SOCIETY,
  IMPERSONATION_CURRENT,
  IMPERSONATION_DEBUG_USERS,
  IMPERSONATION_TARGETS,
} from "./sql";
import type {
  AppUserAccount,
  AppUserAlias,
  AppUserCatalogEntry,
  AppUserCatalogs,
  AppUserEditor,
  AppUserWriteResult,
  AppUserIdentity,
  AppUserLogonForbidden,
  AppUserRows,
  AppUsersListResult,
  ImpersonationAuthorization,
} from "./types";

export type AppUsersDeps = {
  getOperationalContext?: typeof getMeta4OperationalContext;
  select?: typeof runPortalSelect;
  log?: (message: string, details: Record<string, string>) => void;
};

/** `M4RSC_APPUSER.ID_APP_USER` es `varchar(30)`. */
const appUserParam = (appUserId: string): PortalSqlParam => ({
  type: "varchar",
  length: 30,
  value: appUserId,
});

const fetchFailed = (): Meta4AppUsersError =>
  new Meta4AppUsersError(
    "APP_USERS_FETCH_FAILED",
    "No se han podido cargar los usuarios de aplicación desde PeopleNet.",
  );

/** Cuentas de las personas con ficha en la sociedad que resuelve el servidor. */
export const listAppUserIdentities = async (
  authSession: ResolvedAuthSession,
  deps: AppUsersDeps = {},
): Promise<AppUsersListResult> => {
  const select = deps.select ?? runPortalSelect;
  const context = await (deps.getOperationalContext ?? getMeta4OperationalContext)(authSession);
  const { society } = context;

  try {
    const rows = await select<AppUserIdentityRow>(APP_USERS_BY_SOCIETY, {
      organization: organizationParam(society),
    });
    const users = mapIdentityRows(rows);
    deps.log?.("meta4-app-users-list", {
      society,
      code: "OK",
      count: String(users.length),
    });
    return { society, users };
  } catch {
    deps.log?.("meta4-app-users-list", { society, code: "APP_USERS_FETCH_FAILED" });
    throw fetchFailed();
  }
};

export type AuthorizedAppUserAccount = {
  readonly identity: AppUserIdentity;
  readonly row: AppUserAccountRow;
  readonly society: string;
  readonly select: typeof runPortalSelect;
};

/**
 * Vuelve a comprobar en servidor que la cuenta pertenece a una persona de la
 * sociedad activa antes de leer su ficha. El navegador solo envía el
 * identificador de la cuenta.
 */
export const authorizeAppUserAccount = async (
  authSession: ResolvedAuthSession,
  appUserId: string,
  deps: AppUsersDeps,
): Promise<AuthorizedAppUserAccount> => {
  const select = deps.select ?? runPortalSelect;
  const { society, users } = await listAppUserIdentities(authSession, deps);
  const identity = users.find((user) => user.appUserId === appUserId);
  if (!identity) {
    deps.log?.("meta4-app-user-detail", { society, code: "APP_USER_FORBIDDEN" });
    throw new Meta4AppUsersError(
      "APP_USER_FORBIDDEN",
      "Esta cuenta no pertenece a una persona de la sociedad activa.",
    );
  }

  let rows: AppUserAccountRow[];
  try {
    rows = await select<AppUserAccountRow>(APP_USER_ACCOUNT, {
      appUser: appUserParam(appUserId),
    });
  } catch {
    deps.log?.("meta4-app-user-detail", { society, code: "APP_USERS_FETCH_FAILED" });
    throw fetchFailed();
  }

  const row = rows[0];
  if (!row) {
    deps.log?.("meta4-app-user-detail", { society, code: "APP_USER_NOT_FOUND" });
    throw new Meta4AppUsersError(
      "APP_USER_NOT_FOUND",
      "La cuenta ya no está en PeopleNet. Vuelve a buscarla.",
    );
  }
  return { identity, row, society, select };
};

/**
 * Lectura secundaria de la ficha: si falla, la sección queda pendiente en
 * lugar de tumbar la ficha completa.
 */
const loadOptional = async <Row extends PortalSqlRow, Mapped>(
  { select, society }: AuthorizedAppUserAccount,
  statement: string,
  appUserId: string,
  map: (rows: readonly Row[]) => readonly Mapped[],
  deps: AppUsersDeps,
  code: string,
): Promise<AppUserRows<Mapped>> => {
  try {
    return map(await select<Row>(statement, { appUser: appUserParam(appUserId) }));
  } catch {
    deps.log?.("meta4-app-user-detail", { society, code });
    return null;
  }
};

export const loadAppUserAliases = (
  authorized: AuthorizedAppUserAccount,
  appUserId: string,
  deps: AppUsersDeps,
): Promise<AppUserRows<AppUserAlias>> =>
  loadOptional<AppUserAliasRow, AppUserAlias>(
    authorized,
    APP_USER_ALIASES,
    appUserId,
    mapAliasRows,
    deps,
    "ALIASES_UNREAD",
  );

export const loadAppUserLogonForbidden = (
  authorized: AuthorizedAppUserAccount,
  appUserId: string,
  deps: AppUsersDeps,
): Promise<AppUserRows<AppUserLogonForbidden>> =>
  loadOptional<AppUserLogonForbiddenRow, AppUserLogonForbidden>(
    authorized,
    APP_USER_LOGON_FORBIDDEN,
    appUserId,
    mapLogonForbiddenRows,
    deps,
    "LOGON_FORBIDDEN_UNREAD",
  );

/** Ficha de «Usuarios de aplicación». Solo `SELECT`; ninguna escritura. */
export const getAppUserAccount = async (
  authSession: ResolvedAuthSession,
  appUserId: string,
  deps: AppUsersDeps = {},
): Promise<AppUserAccount> => {
  const authorized = await authorizeAppUserAccount(authSession, appUserId, deps);
  const aliases = await loadAppUserAliases(authorized, appUserId, deps);
  const logonForbidden = await loadAppUserLogonForbidden(authorized, appUserId, deps);
  deps.log?.("meta4-app-user-detail", { society: authorized.society, code: "OK" });
  return mapAccount(authorized.identity, authorized.row, aliases, logonForbidden);
};

/** Perfiles de la cuenta. Un fallo aquí tumba la ficha: es su contenido. */
export const readAppUserProfiles = async (
  { select, society }: AuthorizedAppUserAccount,
  appUserId: string,
  deps: AppUsersDeps,
): Promise<AppUserProfileRow[]> => {
  try {
    return await select<AppUserProfileRow>(APP_USER_PROFILES, {
      appUser: appUserParam(appUserId),
    });
  } catch {
    deps.log?.("meta4-user-maintenance", { society, code: "APP_USERS_FETCH_FAILED" });
    throw fetchFailed();
  }
};

/**
 * Lo que PeopleNet autoriza suplantar a la cuenta conectada: los usuarios de
 * `M4RSC_USERS_TO_IMPERSONATE`, los usuarios de depuración de
 * `M4RSC_DEBUG_USERS` y la identidad en curso de `M4RSC_USER_IMPERS` con su
 * motivo. Cero filas significa que PeopleNet no autoriza ninguna.
 */
export const getImpersonationAuthorization = async (
  authSession: ResolvedAuthSession,
  deps: AppUsersDeps = {},
): Promise<ImpersonationAuthorization> => {
  const select = deps.select ?? runPortalSelect;
  const { society, username } = await (deps.getOperationalContext ?? getMeta4OperationalContext)(
    authSession,
  );
  const appUser = appUserParam(username);

  try {
    const [targetRows, debugRows, currentRows] = await Promise.all([
      select<ImpersonationTargetRow>(IMPERSONATION_TARGETS, { appUser }),
      select<{ ID_DEBUG_USER: string | null }>(IMPERSONATION_DEBUG_USERS, { appUser }),
      select<{
        ID_DEBUG_USER: string | null;
        ID_IMPERS_USER: string | null;
        REASON: string | null;
      }>(IMPERSONATION_CURRENT, { appUser }),
    ]);
    const targets = mapImpersonationTargets(targetRows, society);
    deps.log?.("meta4-impersonation-authorization", {
      society,
      code: "OK",
      targets: String(targets.length),
      debugUsers: String(debugRows.length),
      current: String(currentRows.length),
    });
    return {
      society,
      appUserId: username,
      targets,
      debugUsers: debugRows.flatMap((row) => {
        const id = row.ID_DEBUG_USER?.trim();
        return id ? [id] : [];
      }),
      current: currentRows.map((row) => ({
        debugUser: row.ID_DEBUG_USER?.trim() || null,
        impersonatedUser: row.ID_IMPERS_USER?.trim() || null,
        reason: row.REASON?.trim() || null,
      })),
    };
  } catch {
    deps.log?.("meta4-impersonation-authorization", {
      society,
      code: "APP_USERS_FETCH_FAILED",
    });
    throw new Meta4AppUsersError(
      "APP_USERS_FETCH_FAILED",
      "No se ha podido leer en PeopleNet qué usuarios puedes suplantar.",
    );
  }
};

/** Catálogos de Meta4 que el formulario de la cuenta ofrece en desplegables. */
export const getAppUserCatalogs = async (deps: AppUsersDeps = {}): Promise<AppUserCatalogs> => {
  const select = deps.select ?? runPortalSelect;
  const entries = async (
    statement: string,
    id: string,
    esp: string,
    eng: string,
  ): Promise<AppUserCatalogEntry[]> => {
    const rows = await select<Record<string, string | null>>(statement);
    return rows.flatMap((row) => {
      const value = row[id]?.trim();
      if (!value) return [];
      return [{ id: value, name: row[esp]?.trim() || row[eng]?.trim() || null }];
    });
  };

  const [userTypes, appRoles, societies] = await Promise.all([
    entries(APP_USER_TYPES, "ID_USR_TYPE", "N_USR_TYPEESP", "N_USR_TYPEENG"),
    entries(APP_USER_ROLES, "ID_APP_ROLE", "N_APP_ROLEESP", "N_APP_ROLEENG"),
    entries(APP_USER_SOCIETIES, "ID_ORGANIZATION", "NM_ORGANIZATIONESP", "NM_ORGANIZATIONENG"),
  ]);
  return { userTypes, appRoles, societies };
};

/** Valor de cada columna editable tal como lo espera el formulario. */
const editorValues = (row: AppUserAccountRow): Record<string, string> => {
  const values: Record<string, string> = {};
  for (const field of APP_USER_EDITABLE_FIELDS) {
    const raw = row[field.column];
    if (raw === null || raw === undefined) {
      values[field.column] = "";
      continue;
    }
    if (raw instanceof Date) {
      const iso = raw.toISOString();
      values[field.column] = field.kind === "datetime" ? iso.slice(0, 16) : iso.slice(0, 10);
      continue;
    }
    values[field.column] = String(raw).trim();
  }
  // El conmutador del bloqueo es el valor que deriva `FILL_IS_LOCK_USER`.
  values[APP_USER_LOCK_FIELD] = appUserLockState(row).locked ? "1" : "0";
  return values;
};

/** La ficha editable: cuenta, catálogos, modo y valores de partida. */
export const getAppUserEditor = async (
  authSession: ResolvedAuthSession,
  appUserId: string,
  deps: AppUsersDeps = {},
): Promise<AppUserEditor> => {
  const authorized = await authorizeAppUserAccount(authSession, appUserId, deps);
  const aliases = await loadAppUserAliases(authorized, appUserId, deps);
  const logonForbidden = await loadAppUserLogonForbidden(authorized, appUserId, deps);
  const catalogs = await getAppUserCatalogs(deps);
  return {
    account: mapAccount(authorized.identity, authorized.row, aliases, logonForbidden),
    catalogs,
    mode: appUserWriteMode(),
    values: editorValues(authorized.row),
  };
};

/** El rol M4ADM no tiene restricciones de máscara, como en el alta. */
const UNRESTRICTED_MASK = "M4ADM";

/**
 * Usuario y rol con los que se sella la fila, y permiso de modificación de su
 * máscara sobre `M4RSC_APPUSER` (`M4RDC_SEC_LOBJ.MASK_UPD`), como lo comprueba
 * la LDB de Meta4 antes de grabar.
 */
export const loadAppUserWriter = async (
  username: string,
  select: typeof runPortalSelect,
): Promise<AppUserRowOwner & { readonly mask: string }> => {
  const appUser = appUserParam(username);
  const [writer] = await select<{
    ID_APP_USER: string | null;
    ID_APP_ROLE_CON: string | null;
    ID_APP_ROLE_DEF: string | null;
  }>(APP_USER_WRITER_ROLE, { appUser });
  const secUser = writer?.ID_APP_USER?.trim();
  const appRole = writer?.ID_APP_ROLE_CON?.trim() || writer?.ID_APP_ROLE_DEF?.trim();
  if (!secUser || !appRole) {
    throw new Meta4AppUsersError(
      "APP_USER_FORBIDDEN",
      "Tu usuario no tiene rol de aplicación en Meta4, así que no puede grabar.",
    );
  }

  const [maskRow] = await select<{ ID_RSM: string | null }>(APP_USER_ROLE_MASK, {
    appRole: appUserParam(appRole),
  });
  const mask = maskRow?.ID_RSM?.trim() ?? "";
  if (mask !== "" && mask !== UNRESTRICTED_MASK) {
    const allowed = await select<{ ID_OBJECT: string | null }>(APP_USER_MASK_UPDATE, {
      mask: appUserParam(mask),
    });
    if (allowed.length === 0) {
      throw new Meta4AppUsersError(
        "APP_USER_FORBIDDEN",
        `La máscara ${mask} del rol ${appRole} no permite modificar los usuarios de aplicación.`,
      );
    }
  }
  return { secUser, appRole, mask };
};

/**
 * Ensaya o graba los cambios de la ficha. Sin `commit` la transacción se
 * deshace siempre; con `commit` solo graba si el servidor está en modo
 * `directo` y el usuario lo confirmó.
 */
export const runAppUserUpdate = async (
  authSession: ResolvedAuthSession,
  input: { readonly appUserId: string; readonly values: AppUserFormValues },
  options: { readonly commit?: boolean } = {},
  deps: AppUsersDeps = {},
): Promise<AppUserWriteResult> => {
  const commit = options.commit === true;
  const mode = appUserWriteMode();
  if (commit && mode !== "directo") {
    return {
      ok: false,
      message:
        "La grabación está desactivada en este servidor (META4_APP_USER_MODE). Solo se puede ensayar.",
    };
  }

  try {
    const authorized = await authorizeAppUserAccount(authSession, input.appUserId, deps);
    const catalogs = await getAppUserCatalogs(deps);
    const { values, errors } = validateAppUserValues(input.values, {
      userTypes: catalogs.userTypes.map(({ id }) => id),
      appRoles: catalogs.appRoles.map(({ id }) => id),
      societies: catalogs.societies.map(({ id }) => id),
    });
    if (errors.length > 0) {
      return { ok: false, message: "Revisa los campos marcados.", errors };
    }

    // `LOCK_UNLOCK_USER`: el conmutador derivado se traduce a sus columnas y
    // la regla manda sobre lo que trajera el formulario.
    const writeValues = new Map(values);
    const requestedLock = writeValues.get(APP_USER_LOCK_FIELD);
    if (requestedLock !== undefined) {
      for (const [column, value] of appUserLockWrites(authorized.row, requestedLock === "1")) {
        writeValues.set(column, value);
      }
    }

    const owner = await loadAppUserWriter(
      authSession.authContext.username,
      deps.select ?? runPortalSelect,
    );
    const report = await applyAppUserUpdate(input.appUserId, authorized.row, writeValues, owner, {
      commit,
    });
    deps.log?.("meta4-app-user-write", {
      society: authorized.society,
      code: report.committed ? "GRABADO" : "ENSAYO",
      changes: String(report.changes.length),
    });

    // Grabado: la ficha tiene que ver el estado nuevo, no el de antes.
    const account = report.committed
      ? await getAppUserAccount(authSession, input.appUserId, deps)
      : mapAccount(
          authorized.identity,
          authorized.row,
          await loadAppUserAliases(authorized, input.appUserId, deps),
          await loadAppUserLogonForbidden(authorized, input.appUserId, deps),
        );
    return { ok: true, report, account, mode };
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
