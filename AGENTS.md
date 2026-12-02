# AGENTS.md — powermeta4

## Propósito

`powermeta4` es una aplicación local híbrida para conversar con un asistente y
organizar herramientas operativas por workspace de empresa. La autenticación y
los datos de producto viven en SQLite local. El chat usa una única configuración
OpenAI-compatible global y server-side mediante `AI_BASE_URL`, `AI_API_KEY` y
`AI_MODEL`; no hay configuración por empresa ni picker interactivo. El modelo
recibe texto de la rama seleccionada, referencias de manuales y texto
extraído de los archivos que adjunta el usuario en los turnos documentales y
las imágenes pertinentes de la rama en los turnos con visión.
Las consultas operativas del chat se ejecutan con los lectores de Inicio. El
modelo global configurado en el servidor puede seleccionar y encadenar esas lecturas.

## Fuentes de verdad y orden de lectura

Antes de modificar cualquier archivo, leer completamente y en este orden:

1. `AGENTS.md`
2. `DESIGN.md`
3. `spec/todo.md`
4. `spec/changelog.md`
5. `README.md`
6. `package.json`
7. `components.json`
8. Los archivos relacionados con la tarea

Para assistant-ui, comprobar primero la documentación oficial y las APIs
instaladas. Mantener `ExternalStoreRuntime` y la composición oficial del
Thread salvo petición expresa.

## Reglas de trabajo

- Conservar la rama actual, los cambios existentes y la eliminación pendiente
  de `PROMPT_INICIAL.md`.
- No crear ni cambiar ramas, no recrear el proyecto y no ejecutar `shadcn init`,
  `assistant-ui init` ni comandos con `--overwrite`.
- Usar `apply_patch` para editar archivos. Usar npm como único gestor y
  conservar `package-lock.json` como único lockfile.
- Mantener TypeScript estricto, evitar `any`, casts innecesarios y errores
  silenciados.
- Preferir componentes de servidor; usar `use client` solo para estado,
  interacción o APIs del navegador.
- Revisar el diff antes de aceptar cambios amplios y no sobrescribir cambios
  del usuario.
- Ejecutar al terminar `npm run lint`, `npm run typecheck`, `npm test`,
  `npm run build`, `git diff --check` y `git status --short`.
- Actualizar `spec/todo.md` y `spec/changelog.md` con el estado real y solo
  comprobaciones realmente ejecutadas.
- No escribir datos reales de PeopleNet en commits, `spec`, documentación ni
  scripts: ni importes, ni fechas de recibos concretos, ni nombres, ni NIF.
  Una comprobación contra datos reales se describe por su forma («una persona
  con varios recibos en el rango»), nunca por sus cifras. Las matrículas de
  ejemplo que ya figuran en la documentación son la única excepción.

## Estado, sesión y workspaces

- `workspaceStore` es la única fuente global del snapshot temporal de chats,
  mensajes, favoritos, empresas y actividad. La
  fuente de verdad es SQLite mediante el servidor; tras una hidratación
  correcta solo se retiran las claves funcionales legacy
  `powermeta4-workspace-store` y `powermeta4-chat-store`. `next-themes`
  conserva su almacenamiento de tema.
- Todo dato de producto debe resolverse mediante `activeCompanyId`. El runtime
  recibe un `companyId` capturado y sus escrituras deben conservarlo durante
  streaming, edición y cancelación. La configuración del chat nunca procede
  del cliente ni del workspace: se lee exclusivamente del entorno del servidor.
- Los favoritos se derivan de `Chat.favorite`; no crear arrays paralelos.
- Una empresa autenticada es un workspace local de powermeta4, no una entidad
  ERP sincronizada. Crear o eliminarla no debe presentarse como una operación
  externa.
- Las cuentas ERP se consultan y editan en PeopleNet. Las cuentas autenticadas
  de powermeta4 y su sesión local se gestionan por separado.
- Los estados de mensaje persistidos son `complete`, `incomplete`, `cancelled` o
  `failed`; una cancelación o un fallo no se presenta como completado ni se
  reinicia al recargar.
- La autenticación se valida en servidor con SOAP Meta4 y una cookie opaca
  HttpOnly. JSESSIONID y refreshSessionId se cifran con DPAPI CurrentUser.
  Secretos, tokens y API keys nunca se guardan en Zustand, localStorage o
  sessionStorage. `/services/Login` es el único servicio SOAP de Meta4 que usa
  la aplicación: comprueba la contraseña (`M4RSC_APPUSER.N_PASSWORD` está
  cifrada por Meta4 y no se valida con `SELECT`). El perfil y las sociedades
  del usuario los lee PeopleNet en servidor
  (`lookupMeta4SocietyProfilesFromDatabase`, solo `SELECT`), en lugar del
  retirado `CSP_CONSULTA_ORO_INTRAN_NEW`: la matrícula sale de
  `M4RSC_APPUSER.ID_APP_USER` (o de `CLAVE_SELF` si no hay usuario de
  aplicación), las fichas de `M4ORO_EMPLEADOS` con los campos que devolvía el
  servicio y el centro de coste de `M4SSP_H_HR_CTO_COS` con su nombre en
  `M4SSP_CENTR_COSTO`. Una sociedad con más de una ficha se descarta y el
  login exige la conexión de lectura a PeopleNet.

## Modo DEBUG con espejo local de PeopleNet

Entrar con el usuario `DEBUG` (solo `NODE_ENV=development` y
`POWERMETA4_DEBUG_AUTH=true`) hace que PeopleNet lo responda un espejo local en
SQLite: `data/peoplenet-offline.sqlite`, fuera de git, creado y sembrado solo
la primera vez. Así powermeta4 funciona completo fuera de la máquina y sin la
base real. No hay ninguna variable de entorno nueva: lo decide la sesión
(`src/lib/peoplenet/offline/mode.ts`), y un login Meta4 borra la de `DEBUG`, de
modo que una sesión real sigue hablando con la base de verdad.

`debugLogin` resuelve el perfil y las sociedades con la misma lectura que un
login real, así que la sesión de DEBUG tiene workspace, sociedad e identidad de
portal y el resto de la aplicación la trata como una sesión Meta4
(`authContext.offline` lo marca y la interfaz muestra «Datos locales de
pruebas»; el origen se presenta como `ESPEJO LOCAL (DEBUG)`). Con el espejo
activo la pantalla ya no usa las muestras `debug.fixture` del portal ni las del
chat: lee del espejo.

El esquema (`src/lib/peoplenet/offline/schema.generated.json`,
`npm run peoplenet:offline-schema`) se genera solo con metadatos ya
versionados —`docs/portal/implementacion/evidencias-vm/contracts.json` y el
modelo del alta— y con las tablas que citan las sentencias del código. Los
datos son inventados (`src/lib/peoplenet/offline/seed*`): 12 fichas de CYC y 4
de IBER, 24 periodos de nómina, catálogos, plantilla `RECIBO`, acumulados y
seguridad. Las claves se generan por nombre de columna para que los `JOIN` del
original encuentren fila. Nunca se siembra un dato real de PeopleNet.

`src/lib/peoplenet/offline/tsql.ts` traduce las sentencias T-SQL del
repositorio al dialecto de SQLite (`TOP`, `CONVERT`, `ISNULL`, `APPLY`,
`DATEPART`, `INFORMATION_SCHEMA`, secuencias, pistas de bloqueo…); lo que no
sabe reproducir falla con un mensaje explícito en lugar de inventar datos, y
una tabla o columna que falte se crea vacía avisando por consola. Las tres
escrituras aprobadas usan el espejo con la misma fachada
(`src/lib/peoplenet/sql-surface.ts`, `createPeopleNetTransaction`,
`transaction.request()`): el ensayo deshace y la grabación confirma, contra el
espejo. `npm run peoplenet:offline-check` lo comprueba e imprime solo
recuentos. Detalle en
[docs/modo-debug-espejo-peoplenet.md](docs/modo-debug-espejo-peoplenet.md).

## Chat global y herramientas SOAP

El transcript visible en SQLite es la fuente real del chat: mensajes del
usuario, respuestas locales, ramas, edición, regeneración y reload. No se borra
ni se reescribe para enviarlo al modelo. Las tablas exclusivas del runtime
anterior se eliminan mediante la migración `009_remove_agent_and_provider_configs`;
las migraciones 006/007 se conservan únicamente como historia de esquema.

`POST /api/chat/run` valida sesión, empresa, conversación y mensaje asistente,
reconstruye la rama exacta con `parentMessageId`. Quien decide el turno es el
modelo, en una primera pasada de Function Calling: puede leer PeopleNet,
consultar los manuales con `consultar_manual`, combinar ambos o devolver
GENERAL. El lenguaje de consulta local (`detectPeopleNetTurn`) deja de ser una
puerta previa: solo resuelve el turno cuando no hay herramientas con las que
preguntar al modelo, y sus aclaraciones no contradicen a un planificador que
ya decidió conversar. Cuando el modelo pide los manuales y no obtiene ningún
pasaje, el turno se abstiene en lugar de completar el hueco con conocimiento
propio. Una segunda pasada en streaming redacta la respuesta visible con los
datos que el servidor ya entregó al planificador; si falla, se entrega el
texto compuesto en servidor y las tarjetas se conservan. Envía los ancestros
`user`/`assistant` con texto no vacío, la pregunta en curso y las
instrucciones del sistema del servidor. Los manuales y adjuntos pertinentes
van en bloques delimitados como datos. Excluye el placeholder actual, las
partes internas de la UI y los turnos operativos anteriores del historial
general y del RAG.

Los adjuntos del chat se guardan localmente por conversación y mensaje, se
resuelven solo en la rama activa y se eliminan en disco al borrar la conversación.
El texto extraído y las imágenes quedan fuera del índice de manuales y del
proveedor de embeddings. El proveedor de chat recibe una copia de las imágenes
pertinentes sin metadatos como partes `image_url` en planificación y redacción.
Los documentos conservan su tratamiento como texto extraído. Las fuentes
persistidas por turno las genera el servidor a partir de los datos enviados al
modelo. Los endpoints de adjuntos y fuentes requieren sesión y resuelven rutas
gestionadas en servidor.

El cliente server-only normaliza `AI_BASE_URL` a `/chat/completions`, envía
`model`, `messages` y `stream: true`, y procesa solo deltas textuales SSE.
`AI_API_KEY` nunca sale del servidor. La UI solo recibe `{ configured, model }`;
si falta una variable muestra `IA no configurada`. Las consultas de PeopleNet
funcionan con la configuración y sesión propias de Meta4.

El registro server-only de Function Calling contiene las siete lecturas de
Inicio, enlazadas por su ID de acción, más `consultar_manual`, que busca
pasajes en el índice publicado de manuales y puede combinarse con las
lecturas en el mismo turno. El alta queda fuera. Usa el endpoint
y el modelo configurados mediante `AI_BASE_URL`, `AI_API_KEY` y `AI_MODEL`.
La elección del proveedor en el servidor fija el destino de las métricas
minimizadas. Las consultas locales siguen disponibles cuando falta la
configuración o el modelo rechaza o ignora las Tools. Antes de cada lectura
se valida sesión, conversación y sociedad activa.
El proveedor configurado recibe métricas mínimas, estados y referencias opacas.
Identidades, tablas completas, archivos y enlaces obtenidos de PeopleNet
permanecen en servidor. Los importes de las métricas pedidas en una lectura de
una sola persona y el valor de un análisis sí llegan al modelo, que puede
escribirlos en su respuesta; decisión del usuario del 2026-11-27, para que el
chat interprete las cifras en lugar de remitir siempre a la tarjeta. Sin
espejo local, DEBUG usa solo muestras ficticias; con el espejo activo las
lecturas son las reales sobre datos locales inventados.

`POST /api/chat/peoplenet/result` vuelve a autorizar la lectura al abrir cada
tarjeta. Los turnos de Function Calling guardan referencias públicas y una
receta cifrada con DPAPI CurrentUser en SQLite. Las filas y los importes
devueltos solo se mantienen en memoria. Las referencias usadas por el modelo
se resuelven dentro de los ancestros de la rama seleccionada.

## Herramientas y recomendaciones

- `src/lib/tools/registry.ts` es el registro único y tipado de módulos,
  acciones, prompts, iconos, rutas y permisos. Acciones ERP
  (`TOOL_MODULES` / `TOOL_REGISTRY`) se muestran en Inicio. Herramientas
  standalone (`STANDALONE_TOOLS`) se muestran en la sidebar. Búsqueda de
  Inicio, workspaces, actividad y recomendaciones consumen las Acciones ERP.
- Acciones: operaciones ERP/Meta4 mostradas desde Inicio. Herramientas:
  utilidades independientes de powermeta4 mostradas desde la sidebar.
- `PowermetaLogo` es la única API de branding. El isotipo oficial está en
  `public/brand/powermeta4-mark.webp`.
- Las recomendaciones son acciones no ejecutables: solo preparan texto
  editable en el composer y dejan el envío bajo control explícito del usuario.
- Los workspaces futuros muestran estados honestos de disponibilidad; no
  simular conexiones, resultados ni operaciones de ERP.

## Portal del empleado y del responsable

- `src/lib/portal/registry` es la fuente única de pantallas, rutas, fichas de
  `docs/portal`, contratos de lectura, escrituras del original, variantes y
  búsqueda. `npm run portal:docs` genera
  `docs/portal/implementacion/{estado,dependencias-servidor}.md`.
- La sociedad, la variante (carpeta `m4custom` homónima; BASE en otro caso) y
  la identidad se resuelven en servidor (`getPortalContext`). La identidad
  exige un único registro del perfil con `clave_Self` y matrícula —se prefiere
  el que coincide con el usuario de la sesión, y cuando ninguno coincide vale
  la única ficha que devuelve el perfil, porque el usuario de aplicación puede
  no ser la `clave_Self` del autoservicio (`SOFIA.ELICES` / `selicesm`)— y, si
  PeopleNet está configurado, una única ficha de `M4ORO_EMPLEADOS` con esa
  misma matrícula y `clave_Self`; sin coherencia no se muestran datos
  personales. Ninguna acción recibe sociedad ni matrícula propia del navegador.
- Lecturas reales: servicios SOAP publicados en `/services/*` con su contrato
  generado desde las fuentes Java de `clon_portal` (`npm run
portal:soap-catalog`) y `SELECT` parametrizadas en PeopleNet guardadas por
  `assertReadOnlySql`. Los apartados `sql` (`sqlConsult` en
  `src/lib/portal/registry/sql/*`) reproducen la sentencia original de cada
  nodo Meta4, resuelta del diccionario con `scripts/portal/resolver-tablas.ts`
  (`docs/portal/implementacion/lecturas-sql.md`); sus parámetros los pone solo
  el servidor (`@organization`, `@today`, `@employeeId` o el equipo).
  `npm run portal:verify -- consultas <sociedad> <matrícula>` las ejecuta y
  solo imprime recuentos. Lo demás muestra su dependencia (P01–P09) y nunca
  datos inventados.
- `GET /api/portal/documents/[kind]` (Node.js, requiere sesión) descarga en
  solo lectura los PDF que PeopleNet guarda (recibos, certificados,
  proyecciones): la matrícula y la sociedad salen del servidor y la clave de
  la URL solo elige entre los documentos de esa persona.
- Todas las escrituras del portal (`generico_actualizar`, `CR_*`, GTA,
  delegaciones…) se presentan como formulario completo y validado con el
  envío deshabilitado, el método Meta4 y su pendiente. Las escrituras ERP
  habilitadas fuera del portal se detallan en «Rutas y límites actuales».
- Los datos de otra persona solo se leen para el equipo del responsable: su
  jerarquía en ORO (`ID_RESPONSABLE`, hasta 10 niveles, `COMPUTA = '1'`),
  calculada en la base desde su matrícula (`src/lib/portal/data/team-scope.ts`).
  Decisión del usuario del 2026-10-05, porque `SNTC_AD_POPULATION` llega
  vacío por SOAP; `MANAGER_SCOPE_VERIFIED` es `true`. El chat no recibe datos
  del portal.
- El informe de proyecciones agrupa los conceptos de cada persona por
  `CSP_ID_GRUPO`/`CSP_ID_SUBGR` como `CSP_RP_PROYECCIONES.CSP_CARGA` y compone
  sus gráficas como `printGrafDoughnut` (la de retribución flexible solo con
  RI/RFA, etiquetas y Ayuda Consumo de 100 € del original). La comparativa de
  cinco años es `printGrafBar`: RQ/RA de cada proyección desde 2018, sin la
  lectura quinquenal. Las tablas por paga pintan valores absolutos y 0 como el
  original, y el nombre sale de la cabecera de la proyección. La acción «Consultar proyecciones» de Inicio
  (`/tools/reports/proyecciones`) y el inicio del portal abren la proyección
  de una matrícula (`?employee=`, equivalente a `CARGA_2`). Excepción a la
  regla del equipo, decisión del usuario del 2026-10-19: con
  `PROJECTION_LOOKUP.scope = "society"` vale cualquier matrícula de la sociedad
  activa (las SELECT filtran `@organization`) y nunca se listan sus PDF. La
  regla anterior (`"team"`: solo su jerarquía ORO con `PROJECTION_TEAM_SQL` y
  `withTeamScope`) se conserva en el código y basta cambiar ese valor.
  `POST /api/portal/projections/export` (Node.js, requiere sesión) descarga el
  informe en PDF (`pdf-lib`) o Excel (`exceljs`) desde Inicio y desde el
  portal: recibe solo formato, ejercicio y matrícula, vuelve a leer con
  `loadProjectionPage` (mismas reglas que la pantalla) y no guarda ficheros.
- El certificado de retenciones (`sse_g2_cert_hab_cyc.jsp`, «Certificado de
  Retenciones» en Datos económicos y «Certificado de Haberes» en Aplicaciones
  internas: misma feature `empleado.retribucion.certificados`) ofrece los
  ejercicios de `STD_HR_PERIOD` desde 2015 hasta el último cerrado más los PDF
  guardados en `CSP_CERT_DOC`, que se prefieren al generado del mismo año.
  `src/lib/portal/certificates` reproduce `CYC_RP_CERT_HAB_<año>` con las
  plantillas en blanco del original (`assets/cert-hab-p*.jpg`, iguales para
  todos los ejercicios) y las posiciones medidas de cada casilla.
  `GET /api/portal/certificates/pdf` (Node.js, requiere sesión) devuelve los
  mismos bytes para la vista previa (`inline`) y la descarga (`download=1`);
  recibe solo ejercicio y matrícula y no guarda ficheros. Las casillas salen,
  como en `CYC_RP_CERT_HAB_2024+` (`SRSP_RP_CERT_RET`), de los registros tipo 2
  del modelo 190 del perceptor (`M4SSP_REGTIP2_190`, por NIF a 9 posiciones) de
  la ejecución de certificado de `M4SSP_TMP_190` (o, antes de 2024, del último
  190 enviado y su complementaria); `certificates/compute.ts` traduce
  `SSP_CALC_EMPLEADOS` y el pagador, firmante y población salen de `STD_LEG_ENT`.
  La firma escaneada es una imagen fija del diseño (`assets/cert-hab-firma.jpg`).
  Si una lectura falla se muestra pendiente y nunca importes inventados.
  `npm run portal:certificate-discover -- <sociedad>` vuelca en la VM el
  diccionario del informe a `docs/portal/implementacion/certificado-descubrimiento.{md,json}`
  (solo metadatos y recuentos). La
  acción «Consultar certificado de retenciones» de Inicio
  (`/tools/reports/certificado-retenciones?employee=`) sigue la misma regla de
  sociedad que proyecciones (`CERTIFICATE_LOOKUP`).
- `npm run portal:discover` y `npm run portal:verify` se ejecutan en la VM:
  solo diccionario Meta4, recuentos, presencia de columnas y WSDL; nunca
  valores de empleados.

## Componentes, diseño y accesibilidad

- Usar shadcn/ui y assistant-ui existentes antes de crear alternativas. La
  sidebar conserva `collapsible="icon"`, Sheet móvil y un único
  `SidebarTrigger` principal; no renderizar `SidebarRail` ni controles
  visuales duplicados.
- Mantener una familia tipográfica coherente: Inter mediante `--font-inter`,
  conectada a `font-sans`, `font-heading` y `font-mono`.
- Respetar tokens semánticos del preset `b1temovYm`; no introducir colores
  hexadecimales arbitrarios. Las excepciones controladas deben vivir en mapas
  tipados y estáticos.
- La iconografía debe comunicar una acción o entidad. Evitar adornos,
  estrellas y sparkles.
- Separar siempre un control de navegación de uno de expansión o estado. No
  anidar botones, enlaces u otros elementos interactivos.
- Todo control interactivo debe tener foco visible, nombre accesible, estado
  correcto y navegación por teclado. La interfaz debe funcionar en escritorio,
  tablet y móvil sin overflow horizontal.

## Rutas y límites actuales

Las rutas privadas están bajo el grupo `(app)` y conservan sus URLs públicas:
`/`, `/home`, `/chat/new`, `/chat/[chatId]`, `/settings`, `/tools`,
`/tools/registro-retributivo`, `/tools/users`, `/tools/users/list`,
`/tools/users/new`, `/tools/users/cambio-puesto`, `/tools/companies`,
`/tools/payroll`,
`/tools/payroll/receipt`, `/tools/reports`, `/tools/reports/quinquenal`,
`/tools/reports/resultados-nomina`, `/tools/reports/proyecciones`,
`/tools/reports/certificado-retenciones`, `/tools/reports/primavera`,
`/tools/processes` y el portal del empleado y del responsable bajo `/portal`
(`/portal`, `/portal/tareas`, `/portal/organizacion/...`,
`/portal/empleado/...` y `/portal/responsable/...`, resueltas desde el
registro tipado `src/lib/portal/registry`).
Los Route Handlers locales de workspace
y backups usan runtime Node.js y validan la sesión, la empresa y la
conversación en servidor. `POST /api/chat/run` es el runtime de chat
(SSE, Node.js): valida sesión, empresa y conversación, reconstruye la rama
por `parentMessageId` y llama al endpoint OpenAI-compatible global.
`POST /api/users/export` (Node.js, requiere sesión) descarga en Excel el
listado de usuarios filtrado y, en la hoja «Detalle», la ficha de cada persona:
recibe solo el texto de búsqueda y vuelve a leer en servidor, sin guardar ficheros.
`/tools/users/new` es el alta de personas en PeopleNet (alta directa).
`/tools/users/cambio-puesto` reproduce el tipo de modificación del empleado
`02` «Cambio de puesto/posición» de Meta4 (`M4SCO_PM_TYPE`), que ejecuta
`SRSP_PA_MODIFICATION` reutilizando el asistente del alta y grabando con
`SAVE_HIRE`: lee la situación actual del rol con `SELECT`, deja preparar el
cambio de puesto, categoría, unidad organizativa, ubicación, estructura y
Atradius y muestra el plan de grabación (rol nuevo si la fecha de corte no es
el inicio del rol, actualización si lo es; el periodo nunca se crea, regla
`SRCO_PM_VAL_NEW_ROLE_JOB_POS`). Los datos que comparten tabla son un solo
tramo: una fila con todas sus columnas, porque la clave es sociedad, matrícula,
rol y fecha de inicio. Del bloqueo de nómina (`SRCO_VAL_PAYROLL_LOCK`) se lee
su parámetro de aplicación
(`CONFIGURATION / SCO_PAYROLL / SCO_MNG_LOCKED_PAYS` en `M4RAV_APP_VALUE`, que
sin fila vale `0` y deja el control inactivo) y solo se avisa cuando está
activado, porque entonces powermeta4 no reproduce las lecturas de pagas
cerradas y bloqueadas. `write.ts` ejecuta los `INSERT` y `UPDATE` del plan en una
transacción única, clonando la fila de origen de PeopleNet y sellando
`ID_SECUSER`/`ID_APPROLE` como la LDB. «Ensayar en PeopleNet (sin guardar)»
**siempre acaba en `ROLLBACK`** y comprueba claves, tipos, obligatorios y
restricciones sin dejar nada escrito. «Grabar en PeopleNet» confirma la
transacción y solo está disponible con `META4_JOB_CHANGE_MODE=directo`
(`ensayo` es el valor por defecto); un fallo en cualquier paso deshace el
cambio entero. Un tramo que empieza justo en la fecha de corte y cuya clave
cambia no se cierra —dejaría el fin antes del inicio—: se borra y se vuelve a
insertar, como los registros `D` de la auditoría. Antes de escribir se comprueba la máscara del rol
(`M4RDC_SEC_LOBJ`, `MASK_INS`) como en el alta. La
auditoría solo se escribe en las tablas que Meta4 usa en esta base
(`AUC_H_HR_JOB`, `AUC_H_HR_WUNIT`, `AUC_H_HR_WLOCATION`; `AUC_HR_ROLE` y
`AUC_H_CENT_COS` están vacías), con un `ID_EXECUTION` de `M4RDC_SEQUENCE` por
ensayo, `ID_ORDER` 1..n por tabla e `ID_TYPE` `I`/`U`/`D`. Segunda excepción al «solo
`SELECT`», aprobada por el usuario el 2026-11-30: primero el ensayo y después
la grabación, para poder probar el cambio con datos que se mantengan.
Contrastado en PRE: el rol anterior queda cerrado el día antes, el rol nuevo
abierto con el puesto y la categoría nuevos, y la auditoría con una ejecución
`I`/`U` igual que las que escribe Meta4.
Todo está en `src/lib/meta4/job-change` y en
[docs/cambio-puesto-categoria-peoplenet.md](docs/cambio-puesto-categoria-peoplenet.md).
Las rutas antiguas `/tools/users/search` y `/tools/users/[userId]` solo
redirigen a `/tools/users`. `/login` es pública y `/inbox` se eliminó sin
redirección.

No añadir APIs ficticias, invitaciones ni persistencia remota. Los cambios de
acceso se limitan a las operaciones ERP aprobadas que se detallan aquí.
Las escrituras ERP aprobadas son tres: el alta de personas, el cambio de
puesto o categoría (`src/lib/meta4/job-change/write.ts`, aprobado el
2026-11-30, con `META4_JOB_CHANGE_MODE=directo`; en `ensayo` deshace siempre
la transacción) y la edición de las tres vistas de usuarios
(`src/lib/meta4/app-users/write.ts`, `maintenance-write.ts` e
`impersonation-write.ts`, aprobada el 2026-12-01, con `META4_APP_USER_MODE=directo`; `ensayo` es el valor por
defecto y deshace siempre la transacción). Esta última reproduce el guardado
de `M4RSMT_C_APPUSER` y de `SRTC_MT_INTERNAL_APPUSERS`, que escriben columna a
columna y sin procedimiento en `M4RSC_APPUSER` y, en «Mantenimiento de
usuarios», también las altas, cambios y bajas de `M4RSC_APP_USR_ROLE` (clave
usuario + rol + sociedad, con la comprobación de duplicados
`CHECK_DUPLICATE_ROLE`) y de `M4RSC_USER_ALIAS` (clave usuario + dominio), todo
en una sola transacción como la pantalla de Meta4; «Impersonarse» escribe las tres tablas de la
suplantación del usuario conectado (`M4RSC_USERS_TO_IMPERSONATE`,
`M4RSC_DEBUG_USERS` y `M4RSC_USER_IMPERS`), solo con cuentas de la sociedad
activa y comprobando en `M4RDC_SEC_LOBJ` que la máscara del rol permite cada
operación sobre cada objeto; una fila en `M4RSC_USERS_TO_IMPERSONATE`
**autoriza a un usuario a actuar como otro**, así que la pantalla lo avisa.
Ninguna de esas tablas tiene auditoría en esta base, así que del cambio solo
quedan `ID_SECUSER`, `ID_APPROLE` y `DT_LAST_UPDATE` de cada fila. «Usuario
bloqueado» es editable con su regla LN4 traducida
(`src/lib/meta4/app-users/lock.ts`, decisión del usuario del 2026-12-01). La
pantalla muestra el valor que deriva `FILL_IS_LOCK_USER` del bloqueo del
administrador y los intentos agotados. El navegador solo envía el estado del
conmutador. `LOCK_UNLOCK_USER` lo traduce al grabar y, al desbloquear, pone
`WTRY_CONNECT` a cero y sella `INACTIVITY_RESET`. La contraseña
(`N_PASSWORD`, cifrada por Meta4) y la casilla de impedir el acceso al portal
siguen siendo de solo lectura. `SAVE_FORBID_PORTAL_LOGIN` crea o borra una fila en
`M4RSC_LOGON_TYPE_FORBIDDEN` con `C_LOGON_TYPE_USR_PWD` y
`C_CLIENT_TYPE_GRP_PORTAL` (las dos valen `1` en `M4RCH_ITEMS`), una cuarta
tabla que powermeta4 solo lee. Las demás operaciones de PeopleNet solo
ejecutan `SELECT`. El alta directa (`src/lib/meta4/hire/direct`), aprobada
el 2026-11-24, sustituyó la importación del Excel por SOAP
(`SRTC_LAUNCH_IMPORT`, retirada). Graba cada persona como la categoría
`SAVE_HIRE` de Meta4, en una transacción SQL Server: vuelve a comprobar con
bloqueo que el ID y el documento están libres, hace `INSERT` solo en las tablas
del modelo generado (`npm run hire:model`, solo `SELECT` del diccionario y de
la plantilla `Hire_1_PERSONA.xls`), numera la auditoría `AUC_*` con
`M4RDC_SEQUENCE` y sube `M4CSP_BLOCK_SEQ` con un `UPDATE` que solo aumenta.
El ID es el primero libre desde `M4CSP_BLOCK_SEQ` + 1 y se comprueba después en
`STD_PERSON`. `ID_SECUSER`/`ID_APPROLE` son el usuario de `M4RSC_APPUSER` y el
rol de su conexión, y el alta se rechaza si la máscara del rol no puede
insertar (`M4RDC_SEC_LOBJ`), como Meta4. Usa una conexión aparte
(`PEOPLENET_DB_WRITE_*`); la de `PEOPLENET_DB_*` sigue siendo de lectura.
`META4_HIRE_MODE=plan` simula con lecturas reales sin grabar. El plan
(`plan.ts`) es puro y explica cada regla traducida del LN4 en
[docs/alta-modelo-peoplenet.md](docs/alta-modelo-peoplenet.md). No persiste
datos personales en SQLite. La entidad legal (CH/CI) se elige del catálogo
`STD_LEG_ENT` de la sociedad activa.
Los catálogos del alta se leen de la base PeopleNet (SQL Server) solo en
servidor, con `PEOPLENET_DB_*` y únicamente consultas `SELECT` parametrizadas;
los que dependen de sociedad filtran `ID_ORGANIZATION` por la sociedad del
contexto operativo, nunca por un valor del navegador. `GET /api/hire/places`
(Node.js, requiere sesión) busca poblaciones en PeopleNet porque
`STD_GEO_PLACE` es demasiado grande para enviarse entera al formulario.
Antes de lanzar, el alta comprueba con
`SELECT` en `STD_PERSON` que ningún documento exista ni se repita en el lote:
Meta4 modifica la persona existente con el mismo documento en vez de crearla.
«Consultar una nómina» lee los recibos de PeopleNet con la plantilla `RECIBO`
de Meta4 y la sociedad del contexto operativo. `POST /api/payroll/receipts/export`
(Node.js, requiere sesión) descarga en PDF (`pdf-lib`) o Excel (`exceljs`) las
nóminas pedidas: recibe solo los parámetros de la consulta y los ids, vuelve a
leer los recibos en servidor y no guarda ficheros ni datos personales.
«Consultar quinquenal» (`/tools/reports/quinquenal`) reproduce con `SELECT`
agrupadas el Meta4Object `CYC_CONSULTA_QUINQUENAL` con la sociedad del
contexto operativo; las fórmulas viven en `src/lib/quinquenal/calc.ts`.
`POST /api/reports/quinquenal/export` (Node.js, requiere sesión) recibe solo
la matrícula opcional, vuelve a leer en servidor y devuelve el Excel con el
formato de PeopleNet, sin guardar ficheros ni datos personales.
«Primavera» (`/tools/reports/primavera`) reproduce en pantalla la consulta de
`Desktop/Primavera/herramienta/cuadres-portugal.mjs` (nómina de Portugal) solo
para la sociedad del contexto operativo y su entidad portuguesa (CYC `ACYC_PT`,
IBER `IBER PORT`, COLL `COLL`): por empleado y mes de pago, devengos = suma de
las columnas R y retenidos = suma de las D de `M4CSP_CODIGOS_PRIMAVERA` (con sus
renombres y saltando las que no existen en `M4CSP_AC_HR_PERIOD`), y devengos −
retenidos = líquido. `POST /api/reports/primavera/export` (Node.js, requiere
sesión) recibe solo año y meses, vuelve a leer en servidor y devuelve el Excel
del script (hoja «Resumen» y una hoja por mes, verde/rojo, fila TOTAL), sin
guardar ficheros. Solo `SELECT`; no se mezcla con «Cuadre de nómina» (España).
«Resultados de nómina» (`/tools/reports/resultados-nomina`) lista con `SELECT`
las ejecuciones de `M4CSP_INF_RESULT` de la sociedad del contexto operativo y
muestra su resultado (`M4CSP_INF_RESULT1.CSP_RESULTADO`: `~BLOBD\0\0` y texto
con tabuladores). `POST /api/reports/payroll-results/export` (Node.js, requiere
sesión) recibe solo la clave de la ejecución, vuelve a leerla y devuelve el
Excel con las hojas «Datos» e «informe» (tabla de `plantilla_infconnom.xls`
ya calculada), sin guardar ficheros ni datos personales.
El Registro Retributivo (`/tools/registro-retributivo`) admite, además de subir
recibos PDF y el Excel, el origen «Desde PeopleNet»:
`POST /api/registro-retributivo/analyze-peoplenet` (Node.js, requiere sesión)
recibe solo meses completos (del día 1 al último, máx. 12), matrículas
opcionales y ajustes; la sociedad sale del contexto operativo. PeopleNet no
guarda el registro (`CYC_IR_CALC_RETRIB` escribe `M4SSP_IR_AC_RETRIB` y
`CYC_IR_GEN_REG_RET` lo borra, `fuentes/registro retrib`), así que se
recalcula con `SELECT` (`src/features/registro-retributivo/peoplenet`)
reproduciendo el LN4 de `SSP_PROCESS_ACUM` (versión CYC/IBER, leído de
`M4RCH_RULES3`): población de `SRSP_IR_HR_PERIODS_TO_PROCESS`, registro a
registro de alta, rol y SS con sus horas, reglas de `M4SSP_IR_ITEM_MAP_ACUM`
(organización `0000`, secuencia por casilla), normas de
`M4SSP_IR_X_TIPO_NORMA` traducidas en `normas.ts` (se avisa si su LN4
cambia), última paga mensual ordinaria, `COEF_A` por meses de
`CYC_APORTACION_DEFINIDA` y columnas de concepto por casilla con los
desplazamientos de CYC/IBER. Contraste con `reg.xlsx` (CYC, 2025, 1023):
18/18 bloques y 84/84 conceptos. «Última situación» y Agrupaciones (hojas de
análisis) no se reproducen. Los recibos son los de la plantilla `RECIBO` con
los mismos meses imputados y sus líneas se enlazan con el Registro por
columna física antes que el mapa del usuario. El resultado se compacta y por
encima de 9 MiB se pide acotar (el proxy admite 10 MB por petición).
`npm run retributivo:verify` lo contrasta con un Excel de PeopleNet y solo
imprime recuentos y códigos.
El endpoint OpenAI-compatible global
se configura mediante `AI_BASE_URL`, `AI_API_KEY` y `AI_MODEL` en el entorno
server-side; nunca se documentan credenciales ni se exponen claves al cliente.
Los Route Handlers y Server Actions locales de SQLite, autenticación y backups
forman parte de la implementación aprobada. No ejecutar Prisma, DPAPI ni SOAP
desde proxy/middleware.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
