/**
 * Lecturas de los usuarios de aplicación de Meta4. Solo `SELECT`
 * parametrizados: el servidor pone `@organization` desde el contexto operativo
 * y `@appUser` / `@appRole` desde la cuenta ya validada. Las columnas salen del
 * diccionario capturado en
 * `docs/portal/implementacion/evidencias-vm/contracts.json`.
 *
 * `N_PASSWORD` nunca se lee: Meta4 la guarda cifrada y la ficha solo muestra
 * indicadores y parámetros administrativos.
 */

/**
 * Cuentas cuya persona tiene ficha en la sociedad activa. Es el mismo criterio
 * de pertenencia que usa `/tools/users`: `ID_ORGANIZATION_DEF` de la cuenta es
 * un dato de la ficha, no el filtro.
 */
export const APP_USERS_BY_SOCIETY = `SELECT u.ID_APP_USER, u.N_APP_USER, u.ID_PERSON, e.NOMBRE, e.APELLIDO_1, e.APELLIDO_2
FROM M4RSC_APPUSER u
INNER JOIN M4ORO_EMPLEADOS e ON e.ID_EMPLEADO = u.ID_PERSON
WHERE e.ID_ORGANIZATION = @organization
ORDER BY e.APELLIDO_1, e.APELLIDO_2, e.NOMBRE, u.ID_APP_USER`;

export const APP_USER_ACCOUNT = `SELECT ID_APP_USER, N_APP_USER, ID_PERSON, DT_START, DT_END, ID_USER_TYPE, ID_APP_ROLE_DEF, ID_ORGANIZATION_DEF, USER_EMAIL, COMENT, USE_EMAIL_AS_ID, PWD_EXPIRED, DATE_PWD_EXP, EACH_DAYS_EXP, DAYS_TO_EXP, ID_VERIFICATION_METHOD, USR_CAN_CHG_PW, IS_LOCK, SSOWEB_TYPE, LOGON_TYPES_FORBIDDEN, DEBUGGER, TRY_CONECT, ACTIVATION_CONSENT
FROM M4RSC_APPUSER
WHERE ID_APP_USER = @appUser`;

export const APP_USER_ALIASES = `SELECT a.USER_ALIAS, a.ID_DOMAIN, d.N_DOMAINESP
FROM M4RSC_USER_ALIAS a
LEFT JOIN M4RSC_DOMAINS d ON d.ID_DOMAIN = a.ID_DOMAIN
WHERE a.ID_APPUSER = @appUser
ORDER BY a.USER_ALIAS`;

export const APP_ROLE_NAME = `SELECT ID_APP_ROLE, N_APP_ROLEESP
FROM M4RSC_APPROLE
WHERE ID_APP_ROLE = @appRole`;

/** Perfiles de la cuenta con un acceso por sociedad y sus fechas. */
export const APP_USER_PROFILES = `SELECT r.ID_APP_ROLE, r.ID_ORGANIZATION_US, r.DT_START, r.DT_END, p.N_APP_ROLEESP, p.ID_CATEGORY, c.N_CATEGORYESP
FROM M4RSC_APP_USR_ROLE r
LEFT JOIN M4RSC_APPROLE p ON p.ID_APP_ROLE = r.ID_APP_ROLE
LEFT JOIN M4RSC_ROLE_CATEGOR c ON c.ID_CATEGORY = p.ID_CATEGORY
WHERE r.ID_APP_USR = @appUser
ORDER BY c.N_CATEGORYESP, p.N_APP_ROLEESP, r.ID_APP_ROLE, r.ID_ORGANIZATION_US`;

export const APP_USERS_STATEMENTS = [
  APP_USERS_BY_SOCIETY,
  APP_USER_ACCOUNT,
  APP_USER_ALIASES,
  APP_ROLE_NAME,
  APP_USER_PROFILES,
] as const;
