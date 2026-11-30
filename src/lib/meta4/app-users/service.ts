import "server-only";

import type { ResolvedAuthSession } from "@/lib/auth/service";
import { getMeta4OperationalContext } from "@/lib/meta4/operational-context";
import {
  organizationParam,
  runPortalSelect,
  type PortalSqlParam,
} from "@/lib/portal/peoplenet/query";

import { Meta4AppUsersError } from "./errors";
import {
  mapAccount,
  mapAliasRows,
  mapIdentityRows,
  mapMaintenance,
  mapProfileRows,
  type AppUserAccountRow,
  type AppUserAliasRow,
  type AppUserIdentityRow,
  type AppUserProfileRow,
} from "./mapper";
import {
  APP_ROLE_NAME,
  APP_USER_ACCOUNT,
  APP_USER_ALIASES,
  APP_USER_PROFILES,
  APP_USERS_BY_SOCIETY,
} from "./sql";
import type {
  AppUserAccount,
  AppUserAlias,
  AppUserIdentity,
  AppUserRoleRef,
  AppUsersListResult,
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

const loadDefaultRole = async (
  { row, select }: AuthorizedAccount,
  log: AppUsersDeps["log"],
): Promise<AppUserRoleRef | null> => {
  const id = row.ID_APP_ROLE_DEF === null ? null : String(row.ID_APP_ROLE_DEF).trim();
  if (id === null || id === "") return null;
  try {
    const rows = await select<{ N_APP_ROLEESP: string | null }>(APP_ROLE_NAME, {
      appRole: appUserParam(id),
    });
    const name = rows[0]?.N_APP_ROLEESP;
    return { id, name: name === null || name === undefined || name.trim() === "" ? null : name };
  } catch {
    log?.("meta4-app-user-detail", { code: "DEFAULT_ROLE_UNREAD" });
    return { id, name: null };
  }
};

/** Ficha de «Usuarios de aplicación». Solo `SELECT`; ninguna escritura. */
export const getAppUserAccount = async (
  authSession: ResolvedAuthSession,
  appUserId: string,
  deps: AppUsersDeps = {},
): Promise<AppUserAccount> => {
  const authorized = await authorizeAccount(authSession, appUserId, deps);
  const { identity, row, society, select } = authorized;

  // Un fallo de alias deja la ficha en pendiente en lugar de tumbarla.
  let aliases: readonly AppUserAlias[] | null = null;
  try {
    aliases = mapAliasRows(
      await select<AppUserAliasRow>(APP_USER_ALIASES, { appUser: appUserParam(appUserId) }),
    );
  } catch {
    deps.log?.("meta4-app-user-detail", { society, code: "ALIASES_UNREAD" });
  }

  const defaultRole = await loadDefaultRole(authorized, deps.log);
  deps.log?.("meta4-app-user-detail", { society, code: "OK" });
  return mapAccount(identity, row, aliases, defaultRole);
};

/** Ficha de «Mantenimiento de usuarios». Solo `SELECT`; ninguna escritura. */
export const getUserMaintenanceRecord = async (
  authSession: ResolvedAuthSession,
  appUserId: string,
  deps: AppUsersDeps = {},
): Promise<UserMaintenanceRecord> => {
  const { identity, row, society, select } = await authorizeAccount(authSession, appUserId, deps);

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
  deps.log?.("meta4-user-maintenance", {
    society,
    code: "OK",
    profiles: String(profiles.length),
  });
  return mapMaintenance(identity, row, profiles);
};
