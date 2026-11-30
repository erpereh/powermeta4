import { META4_SOCIETY_LEGAL_NAMES, isMeta4Society } from "@/lib/meta4/societies";
import { buildFullName } from "@/lib/meta4/users/mapper";
import { sqlText, type PortalSqlValue } from "@/lib/portal/peoplenet/query";

import type {
  AppUserAccount,
  AppUserAlias,
  AppUserDateRange,
  AppUserIdentity,
  AppUserIndicator,
  AppUserProfile,
  AppUserProfileAccess,
  AppUserRoleRef,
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

export type AppUserProfileRow = {
  readonly ID_APP_ROLE: PortalSqlValue;
  readonly ID_ORGANIZATION_US: PortalSqlValue;
  readonly DT_START: PortalSqlValue;
  readonly DT_END: PortalSqlValue;
  readonly N_APP_ROLEESP: PortalSqlValue;
  readonly ID_CATEGORY: PortalSqlValue;
  readonly N_CATEGORYESP: PortalSqlValue;
};

/** Meta4 guarda los indicadores como varchar(1) o como numeric. */
const TRUE_VALUES: ReadonlySet<string> = new Set(["1", "Y", "S", "T", "TRUE"]);
const FALSE_VALUES: ReadonlySet<string> = new Set(["0", "N", "F", "FALSE"]);

export const indicator = (value: PortalSqlValue | undefined): AppUserIndicator => {
  const raw = sqlText(value ?? null);
  if (raw === null) return { active: null, raw: null };
  const upper = raw.toUpperCase();
  if (TRUE_VALUES.has(upper)) return { active: true, raw };
  if (FALSE_VALUES.has(upper)) return { active: false, raw };
  const numeric = Number(raw);
  if (Number.isFinite(numeric)) return { active: numeric !== 0, raw };
  return { active: null, raw };
};

/** Cierto cuando el indicador trae un enumerado en lugar de un 0 o un 1. */
export const isEnumeratedIndicator = ({ raw }: AppUserIndicator): boolean =>
  raw !== null && raw !== "0" && raw !== "1";

const dateRange = (
  start: PortalSqlValue | undefined,
  end: PortalSqlValue | undefined,
): AppUserDateRange => ({ start: sqlText(start ?? null), end: sqlText(end ?? null) });

const societyName = (society: string): string | null =>
  isMeta4Society(society) ? META4_SOCIETY_LEGAL_NAMES[society] : null;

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
    categoryId: string | null;
    categoryName: string | null;
    societies: AppUserProfileAccess[];
  };
  const byRole = new Map<string, Entry>();

  for (const row of rows) {
    const id = sqlText(row.ID_APP_ROLE);
    if (id === null) continue;
    const entry: Entry = byRole.get(id) ?? {
      name: sqlText(row.N_APP_ROLEESP),
      categoryId: sqlText(row.ID_CATEGORY),
      categoryName: sqlText(row.N_CATEGORYESP),
      societies: [],
    };
    const society = sqlText(row.ID_ORGANIZATION_US);
    if (society !== null) {
      entry.societies.push({
        society,
        societyName: societyName(society),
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

export const PENDING_USER_TYPE_NAME =
  "El nombre del tipo de usuario: el catálogo de ID_USER_TYPE no está resuelto en el diccionario.";
export const PENDING_ENUMERATED_INDICATORS =
  "Los indicadores que muestran su código: SSO Web, doble factor y acceso al portal son enumerados en Meta4 y su equivalencia no está confirmada.";
export const PENDING_ALIASES =
  "El alias de usuario: la lectura de M4RSC_USER_ALIAS no se ha podido completar.";
export const PENDING_PROFILE_COMMENT =
  "El comentario por perfil: M4RSC_APP_USR_ROLE no guarda comentario y su origen no está confirmado.";

export const mapAccount = (
  identity: AppUserIdentity,
  row: AppUserAccountRow,
  aliases: readonly AppUserAlias[] | null,
  defaultRole: AppUserRoleRef | null,
): AppUserAccount => {
  const twoFactor = indicator(row.ID_VERIFICATION_METHOD);
  const webSso = indicator(row.SSOWEB_TYPE);
  const portalPasswordForbidden = indicator(row.LOGON_TYPES_FORBIDDEN);
  const userType = sqlText(row.ID_USER_TYPE);

  const pending: string[] = [];
  if (aliases === null) pending.push(PENDING_ALIASES);
  if (userType !== null) pending.push(PENDING_USER_TYPE_NAME);
  if ([twoFactor, webSso, portalPasswordForbidden].some(isEnumeratedIndicator)) {
    pending.push(PENDING_ENUMERATED_INDICATORS);
  }

  return {
    ...identity,
    displayName: sqlText(row.N_APP_USER) ?? identity.displayName,
    dates: dateRange(row.DT_START, row.DT_END),
    userType,
    defaultRole,
    defaultSociety: sqlText(row.ID_ORGANIZATION_DEF),
    email: sqlText(row.USER_EMAIL),
    comment: sqlText(row.COMENT),
    authenticateByEmail: indicator(row.USE_EMAIL_AS_ID),
    aliases,
    password: {
      expires: indicator(row.PWD_EXPIRED),
      expiryDate: sqlText(row.DATE_PWD_EXP),
      periodDays: sqlText(row.EACH_DAYS_EXP),
      noticeDays: sqlText(row.DAYS_TO_EXP),
      twoFactor,
      canChange: indicator(row.USR_CAN_CHG_PW),
    },
    access: {
      blocked: indicator(row.IS_LOCK),
      webSso,
      portalPasswordForbidden,
      debuggerEnabled: indicator(row.DEBUGGER),
      attempts: sqlText(row.TRY_CONECT),
      activated: indicator(row.ACTIVATION_CONSENT),
    },
    pending,
  };
};

export const mapMaintenance = (
  identity: AppUserIdentity,
  row: AppUserAccountRow,
  profiles: readonly AppUserProfile[],
): UserMaintenanceRecord => ({
  ...identity,
  displayName: sqlText(row.N_APP_USER) ?? identity.displayName,
  blocked: indicator(row.IS_LOCK),
  dates: dateRange(row.DT_START, row.DT_END),
  defaultSociety: sqlText(row.ID_ORGANIZATION_DEF),
  defaultProfileId: sqlText(row.ID_APP_ROLE_DEF),
  comment: sqlText(row.COMENT),
  profiles,
  pending: profiles.length > 0 ? [PENDING_PROFILE_COMMENT] : [],
});
