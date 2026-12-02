import { buildFullName } from "@/lib/meta4/users/mapper";
import { sqlText, type PortalSqlValue } from "@/lib/portal/peoplenet/query";

import { appUserLockState, PORTAL_CLIENT_TYPE_GROUP, PORTAL_LOGON_TYPE } from "./lock";

import type {
  AppUserAccount,
  AppUserAlias,
  AppUserConnection,
  AppUserDateRange,
  AppUserIdentity,
  AppUserIndicator,
  AppUserLogonForbidden,
  AppUserProfile,
  AppUserProfileAccess,
  AppUserRoleRef,
  AppUserRows,
  AppUserSocietyRef,
  ImpersonationTarget,
  UserMaintenanceRecord,
} from "./types";

export type AppUserIdentityRow = {
  readonly ID_APP_USER: PortalSqlValue;
  readonly N_APP_USER: PortalSqlValue;
  readonly ID_PERSON: PortalSqlValue;
  readonly NOMBRE: PortalSqlValue;
  readonly APELLIDO_1: PortalSqlValue;
  readonly APELLIDO_2: PortalSqlValue;
};

export type AppUserAccountRow = Readonly<Record<string, PortalSqlValue>>;

export type AppUserAliasRow = {
  readonly USER_ALIAS: PortalSqlValue;
  readonly ID_DOMAIN: PortalSqlValue;
  readonly N_DOMAINESP: PortalSqlValue;
};

export type AppUserLogonForbiddenRow = {
  readonly ID_LOGON_TYPE: PortalSqlValue;
  readonly ID_CLIENT_TYPE_GROUP: PortalSqlValue;
};

export type AppUserProfileRow = Readonly<Record<string, PortalSqlValue>>;

export type ImpersonationTargetRow = AppUserIdentityRow & {
  readonly ID_IMPERSONATE_USER: PortalSqlValue;
  readonly ID_ORGANIZATION: PortalSqlValue;
};

/**
 * Columnas booleanas de Meta4: `BOOL_STRING` guarda `'0'` o `'1'`,
 * `CHK_F_BOOL` y `T_BOOL_0_1_NO_DEF` guardan 0 o 1 numéricos.
 */
const TRUE_VALUES: ReadonlySet<string> = new Set(["1", "Y", "S", "T", "TRUE"]);
const FALSE_VALUES: ReadonlySet<string> = new Set(["0", "N", "F", "FALSE"]);

export const indicator = (value: PortalSqlValue | undefined): AppUserIndicator => {
  const raw = sqlText(value ?? null);
  if (raw === null) return { active: null, raw: null };
  const upper = raw.toUpperCase();
  if (TRUE_VALUES.has(upper)) return { active: true, raw };
  if (FALSE_VALUES.has(upper)) return { active: false, raw };
  return { active: null, raw };
};

/**
 * El bloqueo que muestra la pantalla, derivado como `FILL_IS_LOCK_USER`: lo
 * marca el administrador con `IS_LOCK` o los intentos agotados.
 */
const lockIndicators = (
  row: Readonly<Record<string, PortalSqlValue | undefined>>,
): { readonly blocked: AppUserIndicator; readonly blockedByAttempts: AppUserIndicator } => {
  const state = appUserLockState(row);
  const raw = sqlText(row.IS_LOCK ?? null);
  return {
    blocked: { active: state.locked, raw },
    blockedByAttempts: { active: state.byAttempts, raw: sqlText(row.WTRY_CONNECT ?? null) },
  };
};

/**
 * La casilla «Impedir el acceso al portal», derivada como
 * `FILL_FORBID_PORTAL_LOGIN`: está marcada cuando la tabla de detalle guarda
 * la fila del acceso interactivo al portal. Sin lectura, pendiente.
 */
const portalLoginForbidden = (
  logonForbidden: AppUserRows<AppUserLogonForbidden>,
): AppUserIndicator => {
  if (logonForbidden === null) return { active: null, raw: null };
  const row = logonForbidden.find(
    (entry) =>
      entry.logonType === PORTAL_LOGON_TYPE && entry.clientTypeGroup === PORTAL_CLIENT_TYPE_GROUP,
  );
  return { active: row !== undefined, raw: row === undefined ? null : PORTAL_CLIENT_TYPE_GROUP };
};

/** Columna que Meta4 tipa como número o enumerado: viaja tal cual. */
export const code = (value: PortalSqlValue | undefined): string | null => sqlText(value ?? null);

/** Marca de tiempo completa: `sqlText` recorta las fechas al día. */
export const timestamp = (value: PortalSqlValue | undefined): string | null => {
  if (value === null || value === undefined) return null;
  if (value instanceof Date) return value.toISOString();
  return sqlText(value);
};

/** Columna multiidioma: castellano y, si está vacío, inglés. */
const localized = (
  esp: PortalSqlValue | undefined,
  eng: PortalSqlValue | undefined,
): string | null => sqlText(esp ?? null) ?? sqlText(eng ?? null);

const dateRange = (
  start: PortalSqlValue | undefined,
  end: PortalSqlValue | undefined,
): AppUserDateRange => ({ start: sqlText(start ?? null), end: sqlText(end ?? null) });

const societyRef = (
  id: PortalSqlValue | undefined,
  esp: PortalSqlValue | undefined,
  eng: PortalSqlValue | undefined,
): AppUserSocietyRef | null => {
  const value = sqlText(id ?? null);
  return value === null ? null : { id: value, name: localized(esp, eng) };
};

export const mapIdentityRows = (
  rows: readonly AppUserIdentityRow[],
): readonly AppUserIdentity[] => {
  const identities: AppUserIdentity[] = [];
  const seen = new Set<string>();
  for (const row of rows) {
    const appUserId = sqlText(row.ID_APP_USER);
    const personId = sqlText(row.ID_PERSON);
    if (appUserId === null || personId === null || seen.has(appUserId)) continue;
    const personName = buildFullName(
      sqlText(row.NOMBRE) ?? "",
      sqlText(row.APELLIDO_1) ?? "",
      sqlText(row.APELLIDO_2) ?? "",
    );
    if (personName === null) continue;
    seen.add(appUserId);
    identities.push({ appUserId, displayName: sqlText(row.N_APP_USER), personId, personName });
  }
  return identities;
};

export const mapAliasRows = (rows: readonly AppUserAliasRow[]): readonly AppUserAlias[] =>
  rows.flatMap((row) => {
    const name = sqlText(row.USER_ALIAS);
    if (name === null) return [];
    return [{ name, domainId: sqlText(row.ID_DOMAIN), domainName: sqlText(row.N_DOMAINESP) }];
  });

export const mapLogonForbiddenRows = (
  rows: readonly AppUserLogonForbiddenRow[],
): readonly AppUserLogonForbidden[] =>
  rows.map((row) => ({
    logonType: code(row.ID_LOGON_TYPE),
    clientTypeGroup: code(row.ID_CLIENT_TYPE_GROUP),
  }));

/** Usuarios autorizados a suplantar, con la persona de cada cuenta. */
export const mapImpersonationTargets = (
  rows: readonly ImpersonationTargetRow[],
  society: string,
): readonly ImpersonationTarget[] => {
  const targets: ImpersonationTarget[] = [];
  const seen = new Set<string>();
  for (const row of rows) {
    const appUserId = sqlText(row.ID_IMPERSONATE_USER);
    if (appUserId === null || seen.has(appUserId)) continue;
    seen.add(appUserId);
    targets.push({
      appUserId,
      displayName: sqlText(row.N_APP_USER),
      personId: sqlText(row.ID_PERSON),
      personName: buildFullName(
        sqlText(row.NOMBRE) ?? "",
        sqlText(row.APELLIDO_1) ?? "",
        sqlText(row.APELLIDO_2) ?? "",
      ),
      inActiveSociety: sqlText(row.ID_ORGANIZATION) === society,
    });
  }
  return targets;
};

/**
 * Perfiles de la cuenta. Hay una fila por perfil y sociedad: la vigencia del
 * perfil es el mínimo inicio y el máximo fin de sus accesos, y un fin vacío
 * deja el perfil abierto.
 */
export const mapProfileRows = (
  rows: readonly AppUserProfileRow[],
  defaultProfileId: string | null,
): readonly AppUserProfile[] => {
  type Entry = {
    name: string | null;
    profileId: string | null;
    categoryId: string | null;
    categoryName: string | null;
    societies: AppUserProfileAccess[];
  };
  const byRole = new Map<string, Entry>();

  for (const row of rows) {
    const id = sqlText(row.ID_APP_ROLE);
    if (id === null) continue;
    const entry: Entry = byRole.get(id) ?? {
      name: localized(row.N_APP_ROLEESP, row.N_APP_ROLEENG),
      profileId: sqlText(row.ID_PROFILE),
      categoryId: sqlText(row.ID_CATEGORY),
      categoryName: localized(row.N_CATEGORYESP, row.N_CATEGORYENG),
      societies: [],
    };
    const society = sqlText(row.ID_ORGANIZATION_US);
    if (society !== null) {
      entry.societies.push({
        society,
        societyName: localized(row.NM_ORGANIZATIONESP, row.NM_ORGANIZATIONENG),
        dates: dateRange(row.DT_START, row.DT_END),
      });
    }
    byRole.set(id, entry);
  }

  return [...byRole].map(([id, entry]) => {
    const starts = entry.societies.flatMap(({ dates }) => dates.start ?? []);
    const ends = entry.societies.map(({ dates }) => dates.end);
    const openEnded = entry.societies.length === 0 || ends.some((end) => end === null);
    return {
      id,
      name: entry.name,
      profileId: entry.profileId,
      categoryId: entry.categoryId,
      categoryName: entry.categoryName,
      dates: {
        start: starts.length > 0 ? starts.reduce((a, b) => (a < b ? a : b)) : null,
        end: openEnded
          ? null
          : ends.reduce<string | null>((a, b) => (a !== null && b !== null && a > b ? a : b), null),
      },
      societies: entry.societies,
      isDefault: id === defaultProfileId,
    };
  });
};

export const PENDING_ALIASES =
  "El alias de usuario: la lectura de M4RSC_USER_ALIAS no se ha podido completar.";
export const PENDING_LOGON_FORBIDDEN =
  "Los tipos de conexión prohibidos: la lectura de M4RSC_LOGON_TYPE_FORBIDDEN no se ha podido completar.";
export const PENDING_PROFILE_COMMENT =
  "El comentario por perfil: M4RSC_APP_USR_ROLE no guarda comentario y su origen no está confirmado.";

const defaultRoleRef = (row: AppUserAccountRow): AppUserRoleRef | null => {
  const id = sqlText(row.ID_APP_ROLE_DEF);
  if (id === null) return null;
  return {
    id,
    name: localized(row.N_APP_ROLEESP, row.N_APP_ROLEENG),
    profileId: sqlText(row.ID_PROFILE),
  };
};

const connection = (
  row: AppUserAccountRow,
  keys: {
    at: string;
    rsm: string;
    role: string;
    attempts: string;
    success: string;
  },
): AppUserConnection => ({
  at: timestamp(row[keys.at]),
  rsm: sqlText(row[keys.rsm]),
  roleId: sqlText(row[keys.role]),
  attempts: code(row[keys.attempts]),
  success: indicator(row[keys.success]),
});

export const mapAccount = (
  identity: AppUserIdentity,
  row: AppUserAccountRow,
  aliases: AppUserRows<AppUserAlias>,
  logonForbidden: AppUserRows<AppUserLogonForbidden>,
): AppUserAccount => {
  const pending: string[] = [];
  if (aliases === null) pending.push(PENDING_ALIASES);
  if (logonForbidden === null) pending.push(PENDING_LOGON_FORBIDDEN);

  return {
    ...identity,
    displayName: sqlText(row.N_APP_USER) ?? identity.displayName,
    dates: dateRange(row.DT_START, row.DT_END),
    userType: sqlText(row.ID_USER_TYPE),
    userTypeName: localized(row.N_USR_TYPEESP, row.N_USR_TYPEENG),
    defaultRole: defaultRoleRef(row),
    society: societyRef(row.ID_ORGANIZATION, row.NM_ORGANIZATIONESP, row.NM_ORGANIZATIONENG),
    defaultSociety: societyRef(
      row.ID_ORGANIZATION_DEF,
      row.NM_ORGANIZATION_DEFESP,
      row.NM_ORGANIZATION_DEFENG,
    ),
    email: sqlText(row.USER_EMAIL),
    comment: sqlText(row.COMENT),
    authenticateByEmail: indicator(row.USE_EMAIL_AS_ID),
    genericUser: indicator(row.IS_GENERIC_USER),
    roleTypeCode: code(row.ID_ROL_TYPE),
    hrInsightsLevel: sqlText(row.HR_INSIGHTS_AUTH_LEVEL),
    aliases,
    password: {
      expires: indicator(row.PWD_EXPIRED),
      expiryDate: sqlText(row.DATE_PWD_EXP),
      changedAt: sqlText(row.DATE_PWD_CHG),
      periodDays: code(row.EACH_DAYS_EXP),
      noticeDays: code(row.DAYS_TO_EXP),
      canChange: indicator(row.USR_CAN_CHG_PW),
      verificationMethodCode: code(row.ID_VERIFICATION_METHOD),
    },
    access: {
      ...lockIndicators(row),
      portalLoginForbidden: portalLoginForbidden(logonForbidden),
      activated: indicator(row.ACTIVATION_CONSENT),
      debuggerEnabled: indicator(row.DEBUGGER),
      attempts: code(row.TRY_CONECT),
      webAttempts: code(row.WTRY_CONNECT),
      maxSessions: code(row.MAX_SESSIONS),
      inactivityReset: sqlText(row.INACTIVITY_RESET),
      webSsoTypeCode: code(row.SSOWEB_TYPE),
      logonTypesForbiddenCode: code(row.LOGON_TYPES_FORBIDDEN),
      logonForbidden,
    },
    connections: {
      last: connection(row, {
        at: "DATE_LAST_CON",
        rsm: "ID_RSM_LAST_CON",
        role: "ID_APP_RLE_LST_CN",
        attempts: "TRY_CONCT_LST_CN",
        success: "SUCCESS_LAST_CON",
      }),
      current: connection(row, {
        at: "DATE_CON",
        rsm: "ID_RSM_CON",
        role: "ID_APP_ROLE_CON",
        attempts: "TRY_CONNECT_CON",
        success: "SUCCESS_CON",
      }),
    },
    pending,
  };
};

export const mapMaintenance = (
  identity: AppUserIdentity,
  row: AppUserAccountRow,
  profiles: readonly AppUserProfile[],
  aliases: AppUserRows<AppUserAlias>,
  logonForbidden: AppUserRows<AppUserLogonForbidden>,
): UserMaintenanceRecord => {
  const pending: string[] = [];
  if (aliases === null) pending.push(PENDING_ALIASES);
  if (logonForbidden === null) pending.push(PENDING_LOGON_FORBIDDEN);
  if (profiles.length > 0) pending.push(PENDING_PROFILE_COMMENT);

  return {
    ...identity,
    displayName: sqlText(row.N_APP_USER) ?? identity.displayName,
    ...lockIndicators(row),
    dates: dateRange(row.DT_START, row.DT_END),
    userType: sqlText(row.ID_USER_TYPE),
    userTypeName: localized(row.N_USR_TYPEESP, row.N_USR_TYPEENG),
    society: societyRef(row.ID_ORGANIZATION, row.NM_ORGANIZATIONESP, row.NM_ORGANIZATIONENG),
    defaultSociety: societyRef(
      row.ID_ORGANIZATION_DEF,
      row.NM_ORGANIZATION_DEFESP,
      row.NM_ORGANIZATION_DEFENG,
    ),
    defaultRole: defaultRoleRef(row),
    comment: sqlText(row.COMENT),
    maxSessions: code(row.MAX_SESSIONS),
    inactivityReset: sqlText(row.INACTIVITY_RESET),
    roleTypeCode: code(row.ID_ROL_TYPE),
    profiles,
    aliases,
    logonForbidden,
    pending,
  };
};
