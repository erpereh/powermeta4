import "server-only";

import type { ResolvedAuthSession } from "@/lib/auth/service";
import { getMeta4OperationalContext } from "@/lib/meta4/operational-context";
import {
  organizationParam,
  runPortalSelect,
  type PortalSqlParam,
  type PortalSqlRow,
} from "@/lib/portal/peoplenet/query";

import { Meta4AppUsersError } from "./errors";
import {
  mapAccount,
  mapAliasRows,
  mapIdentityRows,
  mapImpersonationTargets,
  mapLogonForbiddenRows,
  mapMaintenance,
  mapProfileRows,
  type AppUserAccountRow,
  type AppUserAliasRow,
  type AppUserIdentityRow,
  type AppUserLogonForbiddenRow,
  type AppUserProfileRow,
  type ImpersonationTargetRow,
} from "./mapper";
import {
  APP_USER_ACCOUNT,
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
  AppUserIdentity,
  AppUserLogonForbidden,
  AppUserRows,
  AppUsersListResult,
  ImpersonationAuthorization,
  UserMaintenanceRecord,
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

type AuthorizedAccount = {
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
const authorizeAccount = async (
  authSession: ResolvedAuthSession,
  appUserId: string,
  deps: AppUsersDeps,
): Promise<AuthorizedAccount> => {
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
  { select, society }: AuthorizedAccount,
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

const loadAliases = (
  authorized: AuthorizedAccount,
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

const loadLogonForbidden = (
  authorized: AuthorizedAccount,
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
  const authorized = await authorizeAccount(authSession, appUserId, deps);
  const aliases = await loadAliases(authorized, appUserId, deps);
  const logonForbidden = await loadLogonForbidden(authorized, appUserId, deps);
  deps.log?.("meta4-app-user-detail", { society: authorized.society, code: "OK" });
  return mapAccount(authorized.identity, authorized.row, aliases, logonForbidden);
};

/** Ficha de «Mantenimiento de usuarios». Solo `SELECT`; ninguna escritura. */
export const getUserMaintenanceRecord = async (
  authSession: ResolvedAuthSession,
  appUserId: string,
  deps: AppUsersDeps = {},
): Promise<UserMaintenanceRecord> => {
  const authorized = await authorizeAccount(authSession, appUserId, deps);
  const { identity, row, society, select } = authorized;

  let profileRows: AppUserProfileRow[];
  try {
    profileRows = await select<AppUserProfileRow>(APP_USER_PROFILES, {
      appUser: appUserParam(appUserId),
    });
  } catch {
    deps.log?.("meta4-user-maintenance", { society, code: "APP_USERS_FETCH_FAILED" });
    throw fetchFailed();
  }

  const defaultProfileId =
    row.ID_APP_ROLE_DEF === null ? null : String(row.ID_APP_ROLE_DEF).trim() || null;
  const profiles = mapProfileRows(profileRows, defaultProfileId);
  const aliases = await loadAliases(authorized, appUserId, deps);
  const logonForbidden = await loadLogonForbidden(authorized, appUserId, deps);
  deps.log?.("meta4-user-maintenance", {
    society,
    code: "OK",
    profiles: String(profiles.length),
  });
  return mapMaintenance(identity, row, profiles, aliases, logonForbidden);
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
