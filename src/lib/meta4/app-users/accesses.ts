/**
 * Perfiles y alias de «Mantenimiento de usuarios», como los escribe PeopleNet.
 *
 * El nodo «Perfiles con permisos» (`SRTC_APP_USR_ROLE_CONF`) escribe cinco
 * columnas de `M4RSC_APP_USR_ROLE`: la clave `ID_APP_USR` + `ID_APP_ROLE` +
 * `ID_ORGANIZATION_US` —las tres obligatorias— y la vigencia `DT_START` y
 * `DT_END`. La pantalla añade y borra filas (`ADD_ROLE`,
 * `_AFTER_ADDREGISTER`, `_AFTER_DELETEREGISTER`, `IS_DELETED`) y comprueba que
 * no se repita un perfil (`CHECK_DUPLICATE_ROLE`).
 *
 * El nodo de alias (`SRTC_INT_USER_ALIAS`) escribe `SSC_USER_ALIAS`
 * (`M4RSC_USER_ALIAS`): clave `ID_APPUSER` + `ID_DOMAIN` y el alias editable.
 */

export type AppUserAccessKey = {
  readonly appRole: string;
  readonly society: string;
};

export type AppUserAccessRow = AppUserAccessKey & {
  readonly start: string | null;
  readonly end: string | null;
};

export type AppUserAliasRowValue = {
  readonly domain: string;
  readonly alias: string | null;
};

export type AppUserAccessOperation =
  | { readonly kind: "insert"; readonly row: AppUserAccessRow }
  | { readonly kind: "update"; readonly row: AppUserAccessRow }
  | { readonly kind: "delete"; readonly key: AppUserAccessKey };

export type AppUserAliasOperation =
  | { readonly kind: "insert"; readonly row: AppUserAliasRowValue }
  | { readonly kind: "update"; readonly row: AppUserAliasRowValue }
  | { readonly kind: "delete"; readonly domain: string };

export type AppUserPlanError = { readonly message: string };

export type AppUserAccessPlan = {
  readonly operations: readonly AppUserAccessOperation[];
  readonly errors: readonly AppUserPlanError[];
};

export type AppUserAliasPlan = {
  readonly operations: readonly AppUserAliasOperation[];
  readonly errors: readonly AppUserPlanError[];
};

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const CODE = /^[A-Za-z0-9._-]{1,30}$/;
const SOCIETY = /^[A-Za-z0-9]{1,4}$/;
const ALIAS_MAX_LENGTH = 255;
const DOMAIN_MAX_LENGTH = 255;

const accessKey = ({ appRole, society }: AppUserAccessKey): string => `${appRole}\u0000${society}`;

const date = (value: string): string | null => {
  const trimmed = value.trim();
  return trimmed === "" ? null : trimmed;
};

const sameDates = (a: AppUserAccessRow, b: AppUserAccessRow): boolean =>
  a.start === b.start && a.end === b.end;

/**
 * Plan de los accesos por sociedad: inserta los nuevos, actualiza la vigencia
 * de los que cambian y borra los que el usuario quitó. Lo que no cambia no se
 * escribe.
 */
export const planAppUserAccesses = (
  current: readonly AppUserAccessRow[],
  submitted: readonly AppUserAccessRow[],
  catalogs?: { readonly appRoles: readonly string[]; readonly societies: readonly string[] },
): AppUserAccessPlan => {
  const errors: AppUserPlanError[] = [];
  const operations: AppUserAccessOperation[] = [];
  const seen = new Set<string>();
  const byKey = new Map(current.map((row) => [accessKey(row), row]));

  for (const row of submitted) {
    const appRole = row.appRole.trim();
    const society = row.society.trim();
    if (!CODE.test(appRole)) {
      errors.push({ message: "Cada perfil necesita un identificador de rol válido." });
      continue;
    }
    if (!SOCIETY.test(society)) {
      errors.push({ message: `El perfil ${appRole} necesita una sociedad válida.` });
      continue;
    }
    if (catalogs && !catalogs.appRoles.includes(appRole)) {
      errors.push({ message: `El perfil ${appRole} no está en el catálogo de Meta4.` });
      continue;
    }
    if (catalogs && !catalogs.societies.includes(society)) {
      errors.push({ message: `La sociedad ${society} no está en el catálogo de Meta4.` });
      continue;
    }
    const key = accessKey({ appRole, society });
    if (seen.has(key)) {
      // Es la comprobación `CHECK_DUPLICATE_ROLE` de Meta4: la clave es
      // usuario + rol + sociedad, así que no puede repetirse.
      errors.push({ message: `El perfil ${appRole} está repetido en ${society}.` });
      continue;
    }
    seen.add(key);

    const start = row.start === null ? null : date(row.start);
    const end = row.end === null ? null : date(row.end);
    for (const [value, label] of [
      [start, "inicio"],
      [end, "fin"],
    ] as const) {
      if (value !== null && !ISO_DATE.test(value)) {
        errors.push({ message: `El ${label} de vigencia de ${appRole} no es una fecha válida.` });
      }
    }
    if (start !== null && end !== null && end < start) {
      errors.push({
        message: `El fin de vigencia de ${appRole} en ${society} es anterior a su inicio.`,
      });
      continue;
    }

    const next: AppUserAccessRow = { appRole, society, start, end };
    const existing = byKey.get(key);
    if (!existing) {
      operations.push({ kind: "insert", row: next });
      continue;
    }
    if (!sameDates(existing, next)) operations.push({ kind: "update", row: next });
  }

  for (const row of current) {
    if (!seen.has(accessKey(row))) {
      operations.push({ kind: "delete", key: { appRole: row.appRole, society: row.society } });
    }
  }

  return { operations, errors: errors.length > 0 ? errors : [] };
};

/** Plan de los alias por dominio, con la misma lógica de alta, cambio y baja. */
export const planAppUserAliases = (
  current: readonly AppUserAliasRowValue[],
  submitted: readonly AppUserAliasRowValue[],
  catalogs?: { readonly domains: readonly string[] },
): AppUserAliasPlan => {
  const errors: AppUserPlanError[] = [];
  const operations: AppUserAliasOperation[] = [];
  const seen = new Set<string>();
  const byDomain = new Map(current.map((row) => [row.domain, row]));

  for (const row of submitted) {
    const domain = row.domain.trim();
    if (domain === "" || domain.length > DOMAIN_MAX_LENGTH) {
      errors.push({ message: "Cada alias necesita un dominio válido." });
      continue;
    }
    if (catalogs && !catalogs.domains.includes(domain)) {
      errors.push({ message: `El dominio ${domain} no está en el catálogo de Meta4.` });
      continue;
    }
    if (seen.has(domain)) {
      errors.push({ message: `El dominio ${domain} está repetido.` });
      continue;
    }
    seen.add(domain);

    const alias = row.alias === null ? null : row.alias.trim() || null;
    if (alias !== null && alias.length > ALIAS_MAX_LENGTH) {
      errors.push({ message: `El alias de ${domain} admite ${ALIAS_MAX_LENGTH} caracteres.` });
      continue;
    }

    const existing = byDomain.get(domain);
    if (!existing) {
      operations.push({ kind: "insert", row: { domain, alias } });
      continue;
    }
    if (existing.alias !== alias) operations.push({ kind: "update", row: { domain, alias } });
  }

  for (const row of current) {
    if (!seen.has(row.domain)) operations.push({ kind: "delete", domain: row.domain });
  }

  return { operations, errors };
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const textOf = (value: unknown): string => (typeof value === "string" ? value : "");

/** Accesos que llegan del navegador, con la forma ya comprobada. */
export const parseAppUserAccesses = (input: unknown): readonly AppUserAccessRow[] => {
  if (!Array.isArray(input)) return [];
  return input.flatMap((item) => {
    if (!isRecord(item)) return [];
    return [
      {
        appRole: textOf(item.appRole).trim(),
        society: textOf(item.society).trim(),
        start: date(textOf(item.start)),
        end: date(textOf(item.end)),
      },
    ];
  });
};

export const parseAppUserAliases = (input: unknown): readonly AppUserAliasRowValue[] => {
  if (!Array.isArray(input)) return [];
  return input.flatMap((item) => {
    if (!isRecord(item)) return [];
    const alias = textOf(item.alias).trim();
    return [{ domain: textOf(item.domain).trim(), alias: alias === "" ? null : alias }];
  });
};
