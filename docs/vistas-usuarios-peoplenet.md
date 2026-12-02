# Las tres vistas de usuarios, como las lee PeopleNet

Las pantallas de **Acciones → Vistas** (`/tools/views/impersonarse`,
`/tools/views/mantenimiento-usuarios` y `/tools/views/usuarios-de-aplicacion`)
reproducen tres Meta4Objects de la seguridad de PeopleNet. Este documento deja
por escrito de dónde sale cada dato: el objeto, su nodo, la sentencia del
diccionario y la tabla real.

Todo lo que hay aquí se resolvió con `SELECT` sobre el diccionario Meta4 de la
base de PeopleNet:

- `M4RCH_T3S` y `M4RCH_NODES`: objetos y nodos de cada pantalla.
- `M4RCH_TIS` y `M4RCH_SENTENCES3`: la sentencia (`APISQL`) que lee cada nodo.
- `M4RCH_ITEMS`: los campos del nodo y la columna que lee cada uno.
- `M4RDC_LOGIC_OBJECT` y `M4RDC_FIELDS`: el nombre real de cada objeto lógico y
  de cada campo.
- `M4RDC_EXTENDED_TPS`: el tipo extendido de cada columna, que es lo que dice
  si un campo es booleano, numérico o enumerado.

Las lecturas de powermeta4 viven en `src/lib/meta4/app-users/sql.ts` y son solo
`SELECT` parametrizados. `N_PASSWORD` no se lee nunca, aunque las sentencias de
Meta4 la pidan: está cifrada y la ficha solo muestra indicadores y parámetros
administrativos.

## Objetos lógicos y tablas reales

| Objeto lógico Meta4 | Tabla real |
| --- | --- |
| `M4RSC_APPUSER` | `M4RSC_APPUSER` |
| `M4RSC_APP_USR_ROLE` | `M4RSC_APP_USR_ROLE` |
| `M4RSC_APPROLE` | `M4RSC_APPROLE` |
| `M4RSC_ROLE_CATEGORY` | `M4RSC_ROLE_CATEGOR` |
| `M4RSC_USR_TYPES` | `M4RSC_USR_TYPES` |
| `SSC_USER_ALIAS` | `M4RSC_USER_ALIAS` |
| `M4RSC_LOGON_TYPE_FORBIDDEN` | `M4RSC_LOGON_TYPE_FORBIDDEN` |
| `SSC_USERS_TO_IMPERSONATE` | `M4RSC_USERS_TO_IMPERSONATE` |
| `SSC_DEBUG_USERS` | `M4RSC_DEBUG_USERS` |
| `SSC_USER_IMPERSONATION` | `M4RSC_USER_IMPERS` |
| `SCH_ORGANIZATION` | `M4VCH_ORGANIZATION` (vista) |
| `SCH_ORGANIZATION_LEVEL` | `M4RCH_ORGANIZATION` |
| `SCH_ORG_LEVELS` | `M4RCH_ORG_LEVELS` |

Los nombres multiidioma son columnas por idioma: `N_APP_ROLEESP`,
`N_CATEGORYESP`, `NM_ORGANIZATIONESP`, `N_USR_TYPEESP`. Se leen en castellano
con el inglés como respaldo, porque el catálogo de tipos de usuario solo tiene
poblado el inglés.

Dos nombres lógicos no coinciden con su columna y conviene no confundirlos:
`START_DATE`/`END_DATE` son `DT_START`/`DT_END`, y
`ID_APP_ROLE_LAST_CON`/`TRY_CONNECT_LAST_CON` son
`ID_APP_RLE_LST_CN`/`TRY_CONCT_LST_CN`.

## Usuarios de aplicación

Objeto `SSC_APPUSER_PRG` («Usuarios de aplicación»), sentencia
`SRTC_APPUSER_PRG`. Es la lectura más completa de la cuenta: une
`M4RSC_USR_TYPES` para el nombre del tipo de usuario, `M4RSC_APPROLE` para el
rol por defecto y su perfil de seguridad, y `SCH_ORGANIZATION` para el nombre
de la sociedad.

Su población es la que reproduce `APP_USERS_BY_SOCIETY`:

```sql
A.ID_PERSON IS NOT NULL And A.ID_USER_TYPE = 'Person'  -- ORDER BY A.ID_APP_USER
```

El tipo de usuario no es una clave ajena a un catálogo de códigos: los valores
son `Person`, `System` y `Extern Entity`, y `M4RSC_USR_TYPES` les pone nombre.

Los alias salen de `SSC_USER_ALIAS`. La sentencia de Meta4 los trae con un
outer join (una fila por alias); powermeta4 los lee aparte para poder añadir el
nombre del dominio (`M4RSC_DOMAINS`) y para distinguir «sin alias» —cero
filas— de una lectura que falla, que se muestra como pendiente.

### Tipo de cada indicador

El tipo extendido de la columna es lo que decide cómo se presenta. No todo lo
que parece una casilla lo es:

| Columna | Tipo extendido | Presentación |
| --- | --- | --- |
| `IS_LOCK`, `PWD_EXPIRED`, `USR_CAN_CHG_PW` | `BOOL_STRING` (`'0'`/`'1'`) | Sí / No |
| `USE_EMAIL_AS_ID`, `DEBUGGER` | `CHK_F_BOOL` | Sí / No |
| `ACTIVATION_CONSENT`, `IS_GENERIC_USER` | `T_BOOL_0_1_NO_DEF` | Sí / No, pendiente si viene vacío |
| `ID_VERIFICATION_METHOD`, `SSOWEB_TYPE`, `ID_ROL_TYPE` | `NUMBER_2`, `NUMBER_4` | su código |
| `LOGON_TYPES_FORBIDDEN` | `LOGON_TYPES` (`0|1|2`) | su código |
| `INACTIVITY_RESET` | `DATE` | fecha |
| `MAX_SESSIONS` | `NUMBER_2_3` | número |
| `HR_INSIGHTS_AUTH_LEVEL` | `VARCHAR40` | texto |

Por eso la ficha no traduce `SSOWEB_TYPE` ni `ID_VERIFICATION_METHOD` a un sí o
un no: muestra el número, que es lo que guarda Meta4.

«Impedir el acceso al portal con usuario y contraseña» tiene dos orígenes
distintos en Meta4: la columna enumerada `LOGON_TYPES_FORBIDDEN` y la tabla de
detalle `M4RSC_LOGON_TYPE_FORBIDDEN`, que el nodo
`SRTC_LOGON_TYPES_FORBIDDEN` filtra por tipo de conexión de usuario y
contraseña en el grupo de cliente del portal. La ficha muestra el código de la
columna y, debajo, las filas de la tabla con su grupo de cliente y su tipo de
conexión, sin traducir códigos que el diccionario no nombra.

## Cómo graba «Usuarios de aplicación»

La pantalla de Meta4 (`M4RSMT_C_APPUSER`) no llama a ningún procedimiento: sus
38 items apuntan columna a columna a `M4RSC_APPUSER`
(`M4RCH_ITEMS.ID_WRITE_OBJECT` y `ID_WRITE_FIELD`) y el cliente graba la fila.
Obligatorios en el formulario: `ID_APP_USER`, `N_APP_USER`, `ID_USER_TYPE` y
`N_PASSWORD`. En la tabla, la única columna `NOT NULL` es `ID_APP_USER`.

powermeta4 reproduce ese guardado en `src/lib/meta4/app-users/write.ts`:

- El catálogo de `editable.ts` fija qué columna es editable y con qué tipo,
  longitud y precisión, tomados de la columna real y del tipo extendido del
  diccionario. El navegador no decide qué se escribe: lo que no está en el
  catálogo se descarta en el servidor.
- Solo se escriben las columnas que cambian de verdad respecto a la fila que
  acaba de leer el servidor, más el sello de la LDB (`ID_SECUSER`,
  `ID_APPROLE`, `DT_LAST_UPDATE`).
- Antes de grabar se comprueba que la máscara del rol permite modificar el
  objeto (`M4RDC_SEC_LOBJ.MASK_UPD`), igual que el alta comprueba `MASK_INS`.
- El `UPDATE` va en una transacción única y tiene que afectar a una sola fila.
  En modo `ensayo` —el de por defecto— acaba siempre en `ROLLBACK`; con
  `META4_APP_USER_MODE=directo` se confirma, y aun así la pantalla pide
  confirmación expresa.

Dos campos quedan fuera de la edición, y la pantalla dice por qué:

| Campo | Por qué |
| --- | --- |
| `N_PASSWORD` | Meta4 la cifra en las acciones `SET_PASSWORD` y `CREATE_PASSWORD`, que no se pueden reproducir. |
| `LOGON_TYPES_FORBIDDEN` | La casilla del portal no escribe esta columna: `SAVE_FORBID_PORTAL_LOGIN` crea o borra una fila en `M4RSC_LOGON_TYPE_FORBIDDEN`, otra tabla, que powermeta4 solo lee. |

### El bloqueo de la cuenta

La pantalla **no muestra `IS_LOCK`**: muestra un valor derivado,
`IS_LOCK_USER`, que la regla `FILL_IS_LOCK_USER` de `SRTC_APPUSER_PRG` calcula
como «bloqueado por el administrador» (`IS_LOCK = '1'`) **o** «bloqueado por
intentos» (`WTRY_CONNECT >= TRY_CONECT`, y nunca si falta uno de los dos
contadores). La ficha dice cuál de los dos motivos es, como el original.

Al guardar, la acción `LOCK_UNLOCK_USER` traduce ese conmutador a columnas:

| Conmutador | Columnas que escribe |
| --- | --- |
| Bloquear | `IS_LOCK = '1'` |
| Desbloquear | `IS_LOCK = '0'`, `WTRY_CONNECT = 0` y `INACTIVITY_RESET` con la hora GMT |

La regla solo corre cuando la casilla se toca, así que powermeta4 solo traduce
si el estado pedido es distinto del que tiene la fila. `IS_LOCK` no está en el
catálogo del formulario: el navegador solo puede mover el conmutador derivado,
y la columna se escribe desde la regla. Está en
`src/lib/meta4/app-users/lock.ts`.

### La casilla del portal

`FILL_FORBID_PORTAL_LOGIN` la marca cuando la tabla de detalle guarda la fila
del acceso interactivo al portal, y `SAVE_FORBID_PORTAL_LOGIN` la crea o la
borra con las constantes del nodo `SRTC_LOGON_TYPES_FORBIDDEN`
(`M4RCH_ITEMS.DEFAULT_VALUE`): `C_LOGON_TYPE_USR_PWD` y
`C_CLIENT_TYPE_GRP_PORTAL`, las dos con valor `1`. La segunda cuadra con
`M4RSC_CLIENT_TYPE_GROUP`, que en esta base tiene una sola fila, «Portal». La
primera **no cuadra con su nombre**: el `1` de `M4RSC_LOGON_TYPES` es LDAP y el
repositorio Meta4 es el `0`. La ficha lee la casilla de esa tabla y la muestra,
pero no la escribe: eso serían un `INSERT` y un `DELETE` en una cuarta tabla,
fuera de las escrituras aprobadas.

`M4RSC_APPUSER` **no tiene tabla de auditoría** en esta base: se buscaron
tablas `AUC_*` para el objeto y no hay ninguna. Del cambio solo quedan el
usuario, el rol y la fecha de la última modificación en la propia fila.

## Mantenimiento de usuarios

Objeto `SRTC_MT_INTERNAL_APPUSERS` («Mantenimiento de usuarios»), que hereda de
`SRTC_APPUSER_API`. Sus nodos:

| Nodo | Lee |
| --- | --- |
| `SRTC_APPUSER_API` (raíz) | la cuenta, con el nombre del rol por defecto |
| `SRTC_APP_USR_ROLE_CONF` («Perfiles con permisos») | perfiles con su categoría, filtrados por `ID_ORGANIZATION_US = $ID_ORGANIZATION` |
| `SRTC_APP_USR_ROLE_API` («Roles-Sociedad») | el mismo acceso con el nombre de la sociedad |
| `SRTC_INT_USER_ALIAS` / `SRTC_INT_USER_ALL_ALIAS` | los alias del dominio de autenticación / todos |
| `SRTC_LOGON_TYPES_FORBIDDEN` | los tipos de conexión prohibidos |
| `SRTC_INT_APPUSER_DEBUG` | el usuario de depuración de la cuenta |
| `SRTC_MT_INTERNAL_APPUSERS_ORG` («Sociedades») | las organizaciones del nivel de login |

`M4RSC_APP_USR_ROLE` guarda una fila por perfil y sociedad y **no tiene
vigencia propia ni columna de comentario**. La vigencia del perfil se deriva del
mínimo `DT_START` y el máximo `DT_END` de sus accesos, y un acceso sin fin deja
el perfil abierto. El comentario por perfil se muestra como pendiente: no hay
columna de la que leerlo.

La agrupación por categoría sale de `M4RSC_ROLE_CATEGOR`, no de una lista fija:
powermeta4 no cablea qué rol es SSE o SSM.

## Cómo graba «Mantenimiento de usuarios»

La pantalla guarda tres cosas y Meta4 las confirma en una sola transacción, así
que `maintenance-write.ts` hace lo mismo:

1. **La cuenta**: las 20 columnas que escribe el nodo raíz `SRTC_APPUSER_API`,
   sin la clave, la contraseña ni el bloqueo.
2. **Los accesos por sociedad** (`M4RSC_APP_USR_ROLE`): el nodo «Perfiles con
   permisos» escribe cinco columnas, con la clave usuario + rol + sociedad —las
   tres obligatorias— y la vigencia. La pantalla añade y borra filas
   (`ADD_ROLE`, `_AFTER_ADDREGISTER`, `_AFTER_DELETEREGISTER`, `IS_DELETED`) y
   comprueba que no se repita un perfil (`CHECK_DUPLICATE_ROLE`), que es la
   misma comprobación que hace `planAppUserAccesses`.
3. **Los alias** (`M4RSC_USER_ALIAS`): clave usuario + dominio y el alias
   editable, con el catálogo de `M4RSC_DOMAINS`.

Cada sentencia tiene que afectar a una sola fila; si alguna no lo hace, la
transacción entera se deshace. Lo que no cambia no se escribe: el plan compara
lo enviado con lo que acaba de leer el servidor y solo genera el alta, el
cambio o la baja que corresponde.

## Impersonarse

Lo que PeopleNet guarda sobre la suplantación son tres tablas:

| Objeto | Tabla | Contenido |
| --- | --- | --- |
| `SSC_USERS_TO_IMPERSONATE` | `M4RSC_USERS_TO_IMPERSONATE` | `ID_USER` → `ID_IMPERSONATE_USER`: a quién puede suplantar cada usuario |
| `SSC_DEBUG_USERS` | `M4RSC_DEBUG_USERS` | `ID_USER` → `ID_DEBUG_USER` |
| `SSC_USER_IMPERSONATION` | `M4RSC_USER_IMPERS` | `ID_DEBUG_USER`, `ID_IMPERS_USER` y `REASON`: la identidad en curso y su motivo |

La pantalla las lee acotadas al usuario de la sesión
(`SRTC_MT_USERS_TO_IMPERSONATE` y `SSC_CURRENT_USER_IMPERSONATION` filtran por
el usuario conectado) y, cuando no hay filas, lo dice: PeopleNet no autoriza
ninguna suplantación. En la base de pruebas estas tres tablas están casi
vacías, así que el panel se ve con su mensaje honesto.

### Cómo graba

Las tres tablas se escriben en una sola transacción, con el mismo reparto de
ensayo y grabación que las otras dos vistas:

| Tabla | Clave | Operaciones |
| --- | --- | --- |
| `M4RSC_USERS_TO_IMPERSONATE` | las dos columnas | solo alta y baja: no hay nada que actualizar |
| `M4RSC_DEBUG_USERS` | `ID_USER` | alta, cambio y baja: un usuario de depuración por usuario |
| `M4RSC_USER_IMPERS` | `ID_DEBUG_USER` | alta, cambio y baja, con `REASON` opcional |

Reglas que reproduce `planImpersonation`:

- solo se tocan las filas del usuario de la sesión;
- las filas solo pueden apuntar a cuentas de la sociedad activa;
- una identidad en curso exige que la cuenta suplantada esté entre los
  usuarios autorizados, como exige Meta4;
- antes de escribir se comprueba en `M4RDC_SEC_LOBJ` que la máscara del rol
  permite insertar, modificar o borrar en cada objeto lógico
  (`SSC_USERS_TO_IMPERSONATE`, `SSC_DEBUG_USERS`, `SSC_USER_IMPERSONATION`).

Una fila en `M4RSC_USERS_TO_IMPERSONATE` es un **permiso de seguridad**:
autoriza a un usuario a actuar como otro. La pantalla lo dice en el aviso del
modo y en la confirmación.

Además de eso, powermeta4 mantiene su propia simulación sobre personas de la
sociedad activa, que no cambia la sesión ni los permisos del operador y que
revalida la matrícula en el servidor al activarla. Es un añadido de
powermeta4, no una lectura de PeopleNet, y por eso vive en otra sección de la
pantalla.

## Lo que sigue abierto

- El comentario por perfil de «Mantenimiento de usuarios»: no hay columna.
- El significado de los códigos de `SSOWEB_TYPE`, `ID_VERIFICATION_METHOD`,
  `LOGON_TYPES_FORBIDDEN` y de los tipos de conexión de
  `M4RSC_LOGON_TYPE_FORBIDDEN`. El diccionario da su tipo y su rango, no el
  nombre de cada valor, así que la ficha muestra el código.
- Las constantes `C_LOGON_TYPE_USR_PWD` y `C_CLIENT_TYPE_GRP_PORTAL` del nodo
  `SRTC_LOGON_TYPES_FORBIDDEN` son constantes del LN4 y no están en las tablas
  del diccionario.
