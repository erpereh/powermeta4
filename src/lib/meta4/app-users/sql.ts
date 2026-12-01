/**
 * Lecturas de los usuarios de aplicación de Meta4. Solo `SELECT`
 * parametrizados: el servidor pone `@organization` desde el contexto operativo
 * y `@appUser` desde la cuenta ya validada.
 *
 * Cada sentencia reproduce la del Meta4Object correspondiente, leída del
 * diccionario (`M4RCH_SENTENCES3`) y resuelta a tablas y columnas reales con
 * `M4RDC_LOGIC_OBJECT` y `M4RDC_FIELDS`:
 *
 * - `SRTC_APPUSER_PRG` (objeto `SSC_APPUSER_PRG`, «Usuarios de aplicación»):
 *   la ficha de la cuenta, con el tipo de usuario de `M4RSC_USR_TYPES`, el rol
 *   por defecto de `M4RSC_APPROLE` y la sociedad de `SCH_ORGANIZATION`
 *   (`M4VCH_ORGANIZATION`). Su población es `ID_USER_TYPE = 'Person'` con
 *   persona asociada, ordenada por `ID_APP_USER`.
 * - `SRTC_APP_USR_ROLE_CONF` y `SRTC_APP_USR_ROLE_API` («Perfiles con
 *   permisos» y «Roles-Sociedad»): los perfiles con su categoría
 *   (`M4RSC_ROLE_CATEGOR`) y el nombre de cada sociedad
 *   (`SCH_ORGANIZATION_LEVEL` → `M4RCH_ORGANIZATION`).
 * - `SRTC_INT_USER_ALL_ALIAS`: los alias de `SSC_USER_ALIAS`
 *   (`M4RSC_USER_ALIAS`), aquí con el nombre del dominio.
 * - `SRTC_LOGON_TYPES_FORBIDDEN`: los tipos de conexión prohibidos de
 *   `M4RSC_LOGON_TYPE_FORBIDDEN`.
 * - `SRTC_MT_USERS_TO_IMPERSONATE`, `SSC_DEBUG_USERS` y
 *   `SSC_CURRENT_USER_IMPERSONATION`: la suplantación de usuarios.
 *
 * `N_PASSWORD` nunca se lee, aunque las sentencias de Meta4 la pidan: está
 * cifrada y la ficha solo muestra indicadores y parámetros administrativos.
 *
 * Las columnas multiidioma se leen en castellano (`…ESP`) con el inglés como
 * respaldo, que es lo que Meta4 resuelve al abrir la sesión en español.
 */

/** Tipo de usuario que PeopleNet lista en esta pantalla. */
export const APP_USER_TYPE_PERSON = "Person";

/**
 * Cuentas cuya persona tiene ficha en la sociedad activa. La población es la
 * de `SRTC_APPUSER_PRG` (`ID_USER_TYPE = 'Person'` y persona asociada) y la
 * pertenencia se comprueba igual que en `/tools/users`: `ID_ORGANIZATION_DEF`
 * de la cuenta es un dato de la ficha, no el filtro.
 */
export const APP_USERS_BY_SOCIETY = `SELECT u.ID_APP_USER, u.N_APP_USER, u.ID_PERSON, e.NOMBRE, e.APELLIDO_1, e.APELLIDO_2
FROM M4RSC_APPUSER u
INNER JOIN M4ORO_EMPLEADOS e ON e.ID_EMPLEADO = u.ID_PERSON
WHERE e.ID_ORGANIZATION = @organization
AND u.ID_PERSON IS NOT NULL
AND u.ID_USER_TYPE = '${APP_USER_TYPE_PERSON}'
ORDER BY u.ID_APP_USER`;

/**
 * La ficha de la cuenta, campo a campo como `SRTC_APPUSER_PRG`. `START_DATE` y
 * `END_DATE` son los nombres lógicos de `DT_START` y `DT_END`, y
 * `ID_APP_ROLE_LAST_CON` y `TRY_CONNECT_LAST_CON` los de `ID_APP_RLE_LST_CN` y
 * `TRY_CONCT_LST_CN`.
 */
export const APP_USER_ACCOUNT = `SELECT u.ID_APP_USER, u.N_APP_USER, u.ID_PERSON, u.DT_START, u.DT_END,
u.ID_USER_TYPE, t.N_USR_TYPEESP, t.N_USR_TYPEENG,
u.ID_APP_ROLE_DEF, r.N_APP_ROLEESP, r.N_APP_ROLEENG, r.ID_PROFILE,
u.ID_ORGANIZATION, o.NM_ORGANIZATIONESP, o.NM_ORGANIZATIONENG,
u.ID_ORGANIZATION_DEF, d.NM_ORGANIZATIONESP AS NM_ORGANIZATION_DEFESP, d.NM_ORGANIZATIONENG AS NM_ORGANIZATION_DEFENG,
u.USER_EMAIL, u.COMENT, u.USE_EMAIL_AS_ID, u.IS_GENERIC_USER, u.ID_ROL_TYPE, u.HR_INSIGHTS_AUTH_LEVEL,
u.PWD_EXPIRED, u.DATE_PWD_EXP, u.DATE_PWD_CHG, u.EACH_DAYS_EXP, u.DAYS_TO_EXP, u.USR_CAN_CHG_PW,
u.ID_VERIFICATION_METHOD, u.SSOWEB_TYPE, u.LOGON_TYPES_FORBIDDEN, u.ACTIVATION_CONSENT,
u.IS_LOCK, u.DEBUGGER, u.TRY_CONECT, u.WTRY_CONNECT, u.MAX_SESSIONS, u.INACTIVITY_RESET,
u.DATE_LAST_CON, u.ID_RSM_LAST_CON, u.ID_APP_RLE_LST_CN, u.TRY_CONCT_LST_CN, u.SUCCESS_LAST_CON,
u.DATE_CON, u.ID_RSM_CON, u.ID_APP_ROLE_CON, u.TRY_CONNECT_CON, u.SUCCESS_CON
FROM M4RSC_APPUSER u
LEFT JOIN M4RSC_USR_TYPES t ON t.ID_USR_TYPE = u.ID_USER_TYPE
LEFT JOIN M4RSC_APPROLE r ON r.ID_APP_ROLE = u.ID_APP_ROLE_DEF
LEFT JOIN M4VCH_ORGANIZATION o ON o.ID_ORGANIZATION = u.ID_ORGANIZATION
LEFT JOIN M4VCH_ORGANIZATION d ON d.ID_ORGANIZATION = u.ID_ORGANIZATION_DEF
WHERE u.ID_APP_USER = @appUser`;

export const APP_USER_ALIASES = `SELECT a.USER_ALIAS, a.ID_DOMAIN, d.N_DOMAINESP
FROM M4RSC_USER_ALIAS a
LEFT JOIN M4RSC_DOMAINS d ON d.ID_DOMAIN = a.ID_DOMAIN
WHERE a.ID_APPUSER = @appUser
ORDER BY a.USER_ALIAS`;

/**
 * Perfiles de la cuenta con un acceso por sociedad y sus fechas, con el nombre
 * de la sociedad como en `SRTC_APP_USR_ROLE_API`.
 */
export const APP_USER_PROFILES = `SELECT r.ID_APP_ROLE, r.ID_ORGANIZATION_US, r.DT_START, r.DT_END,
p.N_APP_ROLEESP, p.N_APP_ROLEENG, p.ID_CATEGORY, p.ID_PROFILE,
c.N_CATEGORYESP, c.N_CATEGORYENG,
o.NM_ORGANIZATIONESP, o.NM_ORGANIZATIONENG
FROM M4RSC_APP_USR_ROLE r
LEFT JOIN M4RSC_APPROLE p ON p.ID_APP_ROLE = r.ID_APP_ROLE
LEFT JOIN M4RSC_ROLE_CATEGOR c ON c.ID_CATEGORY = p.ID_CATEGORY
LEFT JOIN M4RCH_ORGANIZATION o ON o.ID_ORGANIZATION = r.ID_ORGANIZATION_US
WHERE r.ID_APP_USR = @appUser
ORDER BY c.N_CATEGORYESP, p.N_APP_ROLEESP, r.ID_APP_ROLE, r.ID_ORGANIZATION_US`;

/**
 * Tipos de conexión prohibidos a la cuenta. El nodo
 * `SRTC_LOGON_TYPES_FORBIDDEN` los filtra por usuario y contraseña en el grupo
 * de cliente del portal; aquí se leen todos y la ficha nombra cada código.
 */
export const APP_USER_LOGON_FORBIDDEN = `SELECT l.ID_LOGON_TYPE, l.ID_CLIENT_TYPE_GROUP
FROM M4RSC_LOGON_TYPE_FORBIDDEN l
WHERE l.ID_APPUSER = @appUser
ORDER BY l.ID_CLIENT_TYPE_GROUP, l.ID_LOGON_TYPE`;

/**
 * Usuarios que la cuenta conectada puede suplantar, con su persona asociada.
 * Es la lectura de `SRTC_MT_USERS_TO_IMPERSONATE` acotada al usuario de la
 * sesión; sin filas, PeopleNet no autoriza ninguna suplantación.
 */
export const IMPERSONATION_TARGETS = `SELECT i.ID_IMPERSONATE_USER, u.N_APP_USER, u.ID_PERSON, u.ID_ORGANIZATION_DEF,
e.NOMBRE, e.APELLIDO_1, e.APELLIDO_2, e.ID_ORGANIZATION
FROM M4RSC_USERS_TO_IMPERSONATE i
LEFT JOIN M4RSC_APPUSER u ON u.ID_APP_USER = i.ID_IMPERSONATE_USER
LEFT JOIN M4ORO_EMPLEADOS e ON e.ID_EMPLEADO = u.ID_PERSON
WHERE i.ID_USER = @appUser
ORDER BY i.ID_IMPERSONATE_USER`;

/** Usuarios de depuración de la cuenta conectada (`SSC_DEBUG_USERS`). */
export const IMPERSONATION_DEBUG_USERS = `SELECT b.ID_DEBUG_USER
FROM M4RSC_DEBUG_USERS b
WHERE b.ID_USER = @appUser
ORDER BY b.ID_DEBUG_USER`;

/**
 * Identidad suplantada en curso y su motivo
 * (`SSC_CURRENT_USER_IMPERSONATION`), resuelta desde el usuario de depuración
 * de la cuenta conectada.
 */
export const IMPERSONATION_CURRENT = `SELECT a.ID_DEBUG_USER, a.ID_IMPERS_USER, a.REASON
FROM M4RSC_USER_IMPERS a
INNER JOIN M4RSC_DEBUG_USERS b ON b.ID_DEBUG_USER = a.ID_DEBUG_USER
WHERE b.ID_USER = @appUser
ORDER BY a.ID_IMPERS_USER`;

/** Catálogo de tipos de usuario (`M4RSC_USR_TYPES`), el del campo obligatorio. */
export const APP_USER_TYPES = `SELECT t.ID_USR_TYPE, t.N_USR_TYPEESP, t.N_USR_TYPEENG
FROM M4RSC_USR_TYPES t
ORDER BY t.ID_USR_TYPE`;

/** Roles de aplicación para el rol por defecto de la cuenta. */
export const APP_USER_ROLES = `SELECT r.ID_APP_ROLE, r.N_APP_ROLEESP, r.N_APP_ROLEENG
FROM M4RSC_APPROLE r
ORDER BY r.ID_APP_ROLE`;

/** Sociedades: las organizaciones del nivel 1 (`SCH_ORG_LEVELS` «Sociedad»). */
export const APP_USER_SOCIETIES = `SELECT o.ID_ORGANIZATION, o.NM_ORGANIZATIONESP, o.NM_ORGANIZATIONENG
FROM M4RCH_ORGANIZATION o
WHERE o.ID_LEVEL = 1
ORDER BY o.ID_ORGANIZATION`;

/** Catálogo de dominios de autenticación para los alias. */
export const APP_USER_DOMAINS = `SELECT d.ID_DOMAIN, d.N_DOMAINESP, d.N_DOMAINENG
FROM M4RSC_DOMAINS d
ORDER BY d.ID_DOMAIN`;

/** Rol de conexión del usuario que graba, como lo resuelve la LDB. */
export const APP_USER_WRITER_ROLE = `SELECT TOP 1 u.ID_APP_USER, u.ID_APP_ROLE_CON, u.ID_APP_ROLE_DEF
FROM M4RSC_APPUSER u
WHERE u.ID_APP_USER = @appUser`;

/** Máscara de seguridad de un rol (`M4RSC_APPROLE.ID_RSM`). */
export const APP_USER_ROLE_MASK = `SELECT TOP 1 r.ID_RSM
FROM M4RSC_APPROLE r
WHERE r.ID_APP_ROLE = @appRole`;

/**
 * Permiso de modificación de la máscara sobre el objeto de los usuarios de
 * aplicación (`M4RDC_SEC_LOBJ.MASK_UPD`, como comprueba el alta con `MASK_INS`).
 */
export const APP_USER_MASK_UPDATE = `SELECT TOP 1 l.ID_OBJECT
FROM M4RDC_SEC_LOBJ l
WHERE l.ID_RSM = @mask AND l.MASK_UPD = 1 AND l.ID_OBJECT = 'M4RSC_APPUSER'`;

/**
 * Permiso de la máscara sobre un objeto lógico concreto, una sentencia por
 * operación porque el nombre de la columna no se puede parametrizar.
 */
export const MASK_ALLOWS_INSERT = `SELECT TOP 1 l.ID_OBJECT
FROM M4RDC_SEC_LOBJ l
WHERE l.ID_RSM = @mask AND l.ID_OBJECT = @object AND l.MASK_INS = 1`;

export const MASK_ALLOWS_UPDATE = `SELECT TOP 1 l.ID_OBJECT
FROM M4RDC_SEC_LOBJ l
WHERE l.ID_RSM = @mask AND l.ID_OBJECT = @object AND l.MASK_UPD = 1`;

export const MASK_ALLOWS_DELETE = `SELECT TOP 1 l.ID_OBJECT
FROM M4RDC_SEC_LOBJ l
WHERE l.ID_RSM = @mask AND l.ID_OBJECT = @object AND l.MASK_DEL = 1`;

export const APP_USERS_STATEMENTS = [
  APP_USERS_BY_SOCIETY,
  APP_USER_ACCOUNT,
  APP_USER_ALIASES,
  APP_USER_PROFILES,
  APP_USER_LOGON_FORBIDDEN,
  IMPERSONATION_TARGETS,
  IMPERSONATION_DEBUG_USERS,
  IMPERSONATION_CURRENT,
  APP_USER_TYPES,
  APP_USER_ROLES,
  APP_USER_SOCIETIES,
  APP_USER_DOMAINS,
  APP_USER_WRITER_ROLE,
  APP_USER_ROLE_MASK,
  APP_USER_MASK_UPDATE,
  MASK_ALLOWS_INSERT,
  MASK_ALLOWS_UPDATE,
  MASK_ALLOWS_DELETE,
] as const;
