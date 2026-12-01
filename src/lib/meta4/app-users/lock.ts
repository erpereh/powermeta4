/**
 * El bloqueo de la cuenta, como lo resuelve Meta4.
 *
 * La pantalla no muestra la columna `IS_LOCK`: muestra un valor derivado
 * (`IS_LOCK_USER`) que la regla `FILL_IS_LOCK_USER` de `SRTC_APPUSER_PRG`
 * calcula así:
 *
 * - bloqueado por el administrador cuando `IS_LOCK = '1'`;
 * - bloqueado por intentos cuando `WTRY_CONNECT >= TRY_CONECT`, y nunca si
 *   falta cualquiera de los dos contadores.
 *
 * Al guardar, la acción `LOCK_UNLOCK_USER` traduce ese valor derivado a
 * columnas: bloquear escribe `IS_LOCK = '1'` y nada más; desbloquear escribe
 * `IS_LOCK = '0'`, pone el contador de intentos a cero y sella
 * `INACTIVITY_RESET` con la hora GMT, que es lo que levanta el bloqueo por
 * intentos. La etiqueta `IS_LOCK_USER_BY_ATTEMPTS` que la regla también pone a
 * `"0"` es del cliente de Meta4 y no tiene columna.
 *
 * La regla solo corre cuando el conmutador se toca en pantalla, así que aquí
 * solo se traduce si el estado pedido es distinto del que tiene la fila.
 */

/**
 * Columna virtual del formulario: es el valor derivado, no una columna de
 * `M4RSC_APPUSER`. Nunca llega a una sentencia.
 */
export const APP_USER_LOCK_FIELD = "IS_LOCK_USER";

export type AppUserLockState = {
  /** Lo que la pantalla de Meta4 muestra como «Usuario bloqueado». */
  readonly locked: boolean;
  readonly byAdministrator: boolean;
  readonly byAttempts: boolean;
};

const number = (value: unknown): number | null => {
  if (value === null || value === undefined || value === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

/** `FILL_IS_LOCK_USER`: el estado que la ficha enseña. */
export const appUserLockState = (row: Readonly<Record<string, unknown>>): AppUserLockState => {
  const attempts = number(row.WTRY_CONNECT);
  const allowed = number(row.TRY_CONECT);
  const byAttempts = attempts !== null && allowed !== null && attempts >= allowed;
  const byAdministrator = String(row.IS_LOCK ?? "").trim() === "1";
  return { locked: byAdministrator || byAttempts, byAdministrator, byAttempts };
};

/** Hora GMT con la que la regla sella `INACTIVITY_RESET`. */
const nowGmt = (now: Date): string => now.toISOString().slice(0, 19);

/**
 * `LOCK_UNLOCK_USER`: columnas que hay que escribir para dejar la cuenta en el
 * estado pedido. Vacío si el conmutador no se ha tocado.
 */
export const appUserLockWrites = (
  row: Readonly<Record<string, unknown>>,
  requested: boolean,
  now: Date = new Date(),
): ReadonlyMap<string, string> => {
  const writes = new Map<string, string>();
  if (appUserLockState(row).locked === requested) return writes;
  if (requested) {
    writes.set("IS_LOCK", "1");
    return writes;
  }
  writes.set("IS_LOCK", "0");
  writes.set("WTRY_CONNECT", "0");
  writes.set("INACTIVITY_RESET", nowGmt(now));
  return writes;
};

/**
 * Constantes del nodo `SRTC_LOGON_TYPES_FORBIDDEN` con las que
 * `CREATE_INTERACTIVE_PORTAL_REG` crea la fila del acceso interactivo al
 * portal (`M4RCH_ITEMS.DEFAULT_VALUE`): `C_LOGON_TYPE_USR_PWD` y
 * `C_CLIENT_TYPE_GRP_PORTAL`, las dos con valor `1`. La segunda cuadra con el
 * catálogo `M4RSC_CLIENT_TYPE_GROUP`, que en esta base tiene una sola fila,
 * «Portal». La primera no cuadra con su nombre —el `1` de
 * `M4RSC_LOGON_TYPES` es LDAP y el repositorio Meta4 es el `0`—, pero es el
 * valor que escribe Meta4.
 */
export const PORTAL_LOGON_TYPE = "1";
export const PORTAL_CLIENT_TYPE_GROUP = "1";
