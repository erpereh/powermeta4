/**
 * Campos editables de «Usuarios de aplicación», como los escribe PeopleNet.
 *
 * La pantalla de Meta4 (`M4RSMT_C_APPUSER`) no llama a ningún procedimiento:
 * cada campo del formulario apunta columna a columna a `M4RSC_APPUSER`
 * (`M4RCH_ITEMS.ID_WRITE_OBJECT` / `ID_WRITE_FIELD`) y el cliente graba la
 * fila. Este catálogo reproduce esos campos con el tipo, la longitud y la
 * precisión reales de la columna y el tipo extendido del diccionario
 * (`M4RDC_FIELDS.ID_TYPE` y `M4RDC_EXTENDED_TPS`), que es lo que decide si un
 * campo es texto, número, fecha o booleano.
 *
 * Obligatorios según Meta4: `ID_APP_USER`, `N_APP_USER`, `ID_USER_TYPE` y
 * `N_PASSWORD`. En la tabla, la única columna `NOT NULL` es `ID_APP_USER`.
 */

import { APP_USER_LOCK_FIELD } from "./lock";

export type AppUserFieldKind =
  | "text"
  | "number"
  | "date"
  | "datetime"
  /** `BOOL_STRING`: la columna es `varchar(1)` con `'0'` o `'1'`. */
  | "boolText"
  /** `CHK_F_BOOL` y `T_BOOL_0_1_NO_DEF`: la columna es `numeric(1)`. */
  | "boolNumber"
  | "catalog";

export type AppUserCatalogId = "userTypes" | "appRoles" | "societies";

export type AppUserFieldSection = "usuario" | "contrasena" | "acceso" | "conexiones" | "otros";

export type AppUserEditableField = {
  /** Columna real de `M4RSC_APPUSER`. */
  readonly column: string;
  readonly label: string;
  readonly kind: AppUserFieldKind;
  readonly section: AppUserFieldSection;
  /** Longitud de la columna para los campos de texto. */
  readonly maxLength?: number;
  /** Dígitos enteros que admite la columna numérica. */
  readonly digits?: number;
  readonly catalog?: AppUserCatalogId;
  readonly required?: boolean;
  /** Aclaración que la pantalla muestra junto al campo. */
  readonly hint?: string;
  /**
   * El campo no es una columna: es un valor derivado que una regla de Meta4
   * traduce a columnas al grabar. Nunca entra en una sentencia por su nombre.
   */
  readonly virtual?: true;
};

/** Campo que la ficha muestra pero no deja editar, con su motivo. */
export type AppUserLockedField = {
  readonly column: string;
  readonly label: string;
  readonly reason: string;
};

export const APP_USER_EDITABLE_FIELDS: readonly AppUserEditableField[] = [
  {
    column: "N_APP_USER",
    label: "Nombre de usuario de aplicación",
    kind: "text",
    section: "usuario",
    maxLength: 50,
    required: true,
  },
  { column: "ID_PERSON", label: "ID de persona", kind: "text", section: "usuario", maxLength: 30 },
  {
    column: "ID_USER_TYPE",
    label: "Tipo de usuario",
    kind: "catalog",
    section: "usuario",
    catalog: "userTypes",
    required: true,
  },
  {
    column: "ID_APP_ROLE_DEF",
    label: "Rol por defecto",
    kind: "catalog",
    section: "usuario",
    catalog: "appRoles",
  },
  {
    column: "ID_ORGANIZATION",
    label: "Sociedad",
    kind: "catalog",
    section: "usuario",
    catalog: "societies",
  },
  {
    column: "ID_ORGANIZATION_DEF",
    label: "Sociedad por defecto",
    kind: "catalog",
    section: "usuario",
    catalog: "societies",
  },
  { column: "DT_START", label: "Inicio de vigencia", kind: "date", section: "usuario" },
  { column: "DT_END", label: "Fin de vigencia", kind: "date", section: "usuario" },
  {
    column: "USER_EMAIL",
    label: "Correo",
    kind: "text",
    section: "usuario",
    maxLength: 254,
    hint: "La columna es de texto largo; el formulario admite 254 caracteres.",
  },
  {
    column: "USE_EMAIL_AS_ID",
    label: "Autenticar con el correo de la persona",
    kind: "boolNumber",
    section: "usuario",
  },
  { column: "COMENT", label: "Comentario", kind: "text", section: "usuario", maxLength: 254 },

  {
    column: "PWD_EXPIRED",
    label: "La contraseña expira",
    kind: "boolText",
    section: "contrasena",
  },
  {
    column: "DATE_PWD_EXP",
    label: "Fecha de expiración",
    kind: "date",
    section: "contrasena",
  },
  {
    column: "DATE_PWD_CHG",
    label: "Último cambio de contraseña",
    kind: "date",
    section: "contrasena",
  },
  {
    column: "EACH_DAYS_EXP",
    label: "Periodo de vencimiento (días)",
    kind: "number",
    section: "contrasena",
    digits: 3,
  },
  {
    column: "DAYS_TO_EXP",
    label: "Días de aviso",
    kind: "number",
    section: "contrasena",
    digits: 3,
  },
  {
    column: "USR_CAN_CHG_PW",
    label: "Permitir al usuario cambiar la contraseña",
    kind: "boolText",
    section: "contrasena",
  },
  {
    column: "ID_VERIFICATION_METHOD",
    label: "Método de verificación",
    kind: "number",
    section: "contrasena",
    digits: 2,
    hint: "Meta4 lo guarda como número, no como casilla.",
  },

  {
    column: "ACTIVATION_CONSENT",
    label: "Usuario activado",
    kind: "boolNumber",
    section: "acceso",
  },
  { column: "DEBUGGER", label: "Depurador", kind: "boolNumber", section: "acceso" },
  {
    column: APP_USER_LOCK_FIELD,
    label: "Usuario bloqueado",
    kind: "boolText",
    section: "acceso",
    virtual: true,
    hint:
      "Como en Meta4: sale bloqueado si lo bloqueó el administrador o si agotó los intentos de conexión. " +
      "Al desbloquear, la regla LOCK_UNLOCK_USER pone además el contador de intentos a cero y sella el reinicio por inactividad.",
  },
  {
    column: "TRY_CONECT",
    label: "Número de intentos de conexión",
    kind: "number",
    section: "acceso",
    digits: 2,
  },
  {
    column: "WTRY_CONNECT",
    label: "Intentos de conexión web",
    kind: "number",
    section: "acceso",
    digits: 2,
  },
  {
    column: "MAX_SESSIONS",
    label: "Sesiones simultáneas permitidas",
    kind: "number",
    section: "acceso",
    digits: 2,
  },
  {
    column: "INACTIVITY_RESET",
    label: "Reinicio por inactividad",
    kind: "date",
    section: "acceso",
  },
  {
    column: "SSOWEB_TYPE",
    label: "Tipo de Single Sign On Web",
    kind: "number",
    section: "acceso",
    digits: 2,
    hint: "Meta4 lo guarda como número, no como casilla.",
  },

  {
    column: "DATE_LAST_CON",
    label: "Fecha de la última conexión",
    kind: "datetime",
    section: "conexiones",
  },
  {
    column: "ID_RSM_LAST_CON",
    label: "Modelo de seguridad de la última conexión",
    kind: "text",
    section: "conexiones",
    maxLength: 30,
  },
  {
    column: "ID_APP_RLE_LST_CN",
    label: "Rol de la última conexión",
    kind: "text",
    section: "conexiones",
    maxLength: 30,
  },
  {
    column: "TRY_CONCT_LST_CN",
    label: "Intentos de la última conexión",
    kind: "number",
    section: "conexiones",
    digits: 2,
  },
  {
    column: "SUCCESS_LAST_CON",
    label: "Última conexión correcta",
    kind: "boolNumber",
    section: "conexiones",
  },
  {
    column: "DATE_CON",
    label: "Fecha de la conexión en curso",
    kind: "datetime",
    section: "conexiones",
  },
  {
    column: "ID_RSM_CON",
    label: "Modelo de seguridad de la conexión en curso",
    kind: "text",
    section: "conexiones",
    maxLength: 30,
  },
  {
    column: "ID_APP_ROLE_CON",
    label: "Rol de la conexión en curso",
    kind: "text",
    section: "conexiones",
    maxLength: 30,
  },
  {
    column: "TRY_CONNECT_CON",
    label: "Intentos de la conexión en curso",
    kind: "number",
    section: "conexiones",
    digits: 2,
  },
  {
    column: "SUCCESS_CON",
    label: "Conexión en curso correcta",
    kind: "boolNumber",
    section: "conexiones",
  },

  { column: "ID_ROL_TYPE", label: "Tipo de rol", kind: "number", section: "otros", digits: 4 },
  {
    column: "HR_INSIGHTS_AUTH_LEVEL",
    label: "Nivel de autorización HR Insights",
    kind: "text",
    section: "otros",
    maxLength: 40,
  },
  { column: "IS_GENERIC_USER", label: "Usuario genérico", kind: "boolNumber", section: "otros" },
  { column: "BUFFER1", label: "BUFFER1", kind: "text", section: "otros", maxLength: 254 },
  { column: "BUFFER2", label: "BUFFER2", kind: "text", section: "otros", maxLength: 50 },
  { column: "BUFFER3", label: "BUFFER3", kind: "text", section: "otros", maxLength: 50 },
];

export const APP_USER_LOCKED_FIELDS: readonly AppUserLockedField[] = [
  {
    column: "ID_APP_USER",
    label: "ID de usuario de aplicación",
    reason: "Es la clave de la fila: identifica la cuenta que se está editando.",
  },
  {
    column: "N_PASSWORD",
    label: "Contraseña",
    reason:
      "Meta4 la cifra con su propio algoritmo en las acciones SET_PASSWORD y CREATE_PASSWORD, que no se pueden reproducir desde aquí.",
  },
  {
    column: "LOGON_TYPES_FORBIDDEN",
    label: "Impedir el acceso al portal",
    reason:
      "En Meta4 la casilla no escribe esta columna: la acción SAVE_FORBID_PORTAL_LOGIN crea o borra una fila en M4RSC_LOGON_TYPE_FORBIDDEN, otra tabla, que powermeta4 solo lee.",
  },
  {
    column: "ID_SECUSER",
    label: "Usuario y rol de la última modificación",
    reason: "Los sella el servidor al grabar, como hace la LDB de Meta4.",
  },
];

/**
 * Columnas que escribe el nodo raíz de «Mantenimiento de usuarios»
 * (`SRTC_APPUSER_API`), sin las tres que esa pantalla tampoco deja editar
 * aquí: la clave, la contraseña y el bloqueo.
 */
export const USER_MAINTENANCE_COLUMNS: readonly string[] = [
  "N_APP_USER",
  "ID_PERSON",
  "ID_USER_TYPE",
  "ID_APP_ROLE_DEF",
  "ID_ORGANIZATION",
  "ID_ORGANIZATION_DEF",
  "DT_START",
  "DT_END",
  "COMENT",
  "MAX_SESSIONS",
  "INACTIVITY_RESET",
  "ID_ROL_TYPE",
  "PWD_EXPIRED",
  "DATE_PWD_EXP",
  "DATE_PWD_CHG",
  "EACH_DAYS_EXP",
  "DAYS_TO_EXP",
  "USR_CAN_CHG_PW",
  "TRY_CONECT",
  "WTRY_CONNECT",
];

/** Los campos de esas columnas, en el orden del catálogo. */
export const userMaintenanceFields = (): readonly AppUserEditableField[] =>
  APP_USER_EDITABLE_FIELDS.filter((field) => USER_MAINTENANCE_COLUMNS.includes(field.column));

/**
 * Columnas que el formulario no muestra pero una regla de Meta4 escribe. Hoy
 * solo `IS_LOCK`, que `LOCK_UNLOCK_USER` deriva del conmutador: la pantalla
 * nunca la enseña, así que no está en el catálogo de campos, pero la
 * grabación tiene que conocer su tipo.
 */
export const APP_USER_RULE_FIELDS: readonly AppUserEditableField[] = [
  { column: "IS_LOCK", label: "Usuario bloqueado", kind: "boolText", section: "acceso" },
];

const EDITABLE_BY_COLUMN: ReadonlyMap<string, AppUserEditableField> = new Map(
  [...APP_USER_EDITABLE_FIELDS, ...APP_USER_RULE_FIELDS].map((field) => [field.column, field]),
);

export const appUserEditableField = (column: string): AppUserEditableField | undefined =>
  EDITABLE_BY_COLUMN.get(column);

/** Lo que el formulario envía: una cadena por columna, vacía para borrarla. */
export type AppUserFormValues = Readonly<Record<string, string>>;

/** Lo que se graba: el valor normalizado o `null` para dejar la columna vacía. */
export type AppUserFieldValue = string | null;

export type AppUserValidationError = { readonly column: string; readonly message: string };

export type AppUserValidationResult = {
  readonly values: ReadonlyMap<string, AppUserFieldValue>;
  readonly errors: readonly AppUserValidationError[];
};

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const ISO_DATETIME = /^\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2})?)?$/;

const isCalendarDate = (value: string): boolean => {
  const [year, month, day] = value.slice(0, 10).split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
  );
};

const validateField = (
  field: AppUserEditableField,
  raw: string,
  catalogs: Readonly<Record<AppUserCatalogId, readonly string[]>> | undefined,
): { value: AppUserFieldValue; message?: string } => {
  const value = raw.trim();
  if (value === "") {
    return field.required === true
      ? { value: null, message: `${field.label} es obligatorio en Meta4.` }
      : { value: null };
  }

  switch (field.kind) {
    case "text":
      return field.maxLength !== undefined && value.length > field.maxLength
        ? { value, message: `${field.label} admite ${field.maxLength} caracteres.` }
        : { value };
    case "number": {
      const digits = field.digits ?? 9;
      return new RegExp(`^\\d{1,${digits}}$`).test(value)
        ? { value }
        : { value, message: `${field.label} admite un número entero de ${digits} dígitos.` };
    }
    case "date":
      return ISO_DATE.test(value) && isCalendarDate(value)
        ? { value }
        : { value, message: `${field.label} no es una fecha válida.` };
    case "datetime":
      return ISO_DATETIME.test(value) && isCalendarDate(value)
        ? { value }
        : { value, message: `${field.label} no es una fecha válida.` };
    case "boolText":
    case "boolNumber":
      return value === "0" || value === "1"
        ? { value }
        : { value, message: `${field.label} solo admite 0 o 1.` };
    case "catalog": {
      const allowed = field.catalog && catalogs ? catalogs[field.catalog] : undefined;
      if (!allowed) return { value };
      return allowed.includes(value)
        ? { value }
        : { value, message: `${field.label} no está en el catálogo de Meta4.` };
    }
  }
};

/**
 * Valida lo que llega del formulario contra el catálogo. Una columna que no
 * está en el catálogo se ignora: el navegador no decide qué se escribe.
 */
export const validateAppUserValues = (
  form: AppUserFormValues,
  catalogs?: Readonly<Record<AppUserCatalogId, readonly string[]>>,
): AppUserValidationResult => {
  const values = new Map<string, AppUserFieldValue>();
  const errors: AppUserValidationError[] = [];

  for (const field of APP_USER_EDITABLE_FIELDS) {
    const raw = form[field.column];
    if (raw === undefined) continue;
    const { value, message } = validateField(field, raw, catalogs);
    if (message !== undefined) errors.push({ column: field.column, message });
    else values.set(field.column, value);
  }

  const start = values.get("DT_START");
  const end = values.get("DT_END");
  if (typeof start === "string" && typeof end === "string" && end < start) {
    errors.push({
      column: "DT_END",
      message: "El fin de vigencia no puede ser anterior al inicio.",
    });
  }

  return { values, errors };
};

const APP_USER_ID = /^[A-Za-z0-9ÁÉÍÓÚÑÜáéíóúñü._@-]{1,30}$/;

export type AppUserUpdateInput = {
  readonly appUserId: string;
  readonly values: AppUserFormValues;
};

export type AppUserUpdateParseResult =
  | { readonly ok: true; readonly value: AppUserUpdateInput }
  | { readonly ok: false; readonly message: string };

/**
 * Valida lo que llega del navegador. La sociedad nunca viaja en la petición:
 * la pone el contexto operativo en el servidor, y las columnas que no están en
 * el catálogo editable se descartan aquí.
 */
export const parseAppUserUpdate = (input: unknown): AppUserUpdateParseResult => {
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return { ok: false, message: "Los datos del cambio no son válidos." };
  }
  const record: Record<string, unknown> = { ...input };
  const appUserId = typeof record.appUserId === "string" ? record.appUserId.trim() : "";
  if (!APP_USER_ID.test(appUserId)) {
    return { ok: false, message: "La cuenta indicada no es válida." };
  }
  const raw = record.values;
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    return { ok: false, message: "Los datos del cambio no son válidos." };
  }
  const submitted: Record<string, unknown> = { ...raw };
  const values: Record<string, string> = {};
  for (const field of APP_USER_EDITABLE_FIELDS) {
    const value = submitted[field.column];
    if (typeof value === "string") values[field.column] = value;
  }
  return { ok: true, value: { appUserId, values } };
};
