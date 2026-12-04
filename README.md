# powermeta4

Aplicación local híbrida para conversar con un asistente y organizar
herramientas operativas por workspace de empresa. SQLite local es la única
fuente persistente; Zustand conserva únicamente el snapshot temporal para
renderizar la interfaz. No se guardan datos funcionales en `localStorage`,
`sessionStorage` ni en servicios remotos.

La [especificación del portal](docs/portal/README.md) es la entrada para
implementar por funcionalidades el portal de empleado y responsable de
CYC, IBER y COLL bajo `/portal`, con integración, variantes, referencias
y pendientes del servidor. La entrega actual es documental.

La copia original se conserva en [clon_portal/portal](clon_portal/portal/) como
archivo de referencia completo. Sus fuentes y recursos se versionan sin
normalizar bytes ni formato y quedan fuera de TypeScript, lint y formateo;
no forman parte de las rutas de la aplicación.

En Windows, la copia contiene rutas largas: antes de recuperarla en otro
checkout, activar `git config --local core.longpaths true` o clonar con
`git -c core.longpaths=true clone <URL>`.

## Requisitos y puesta en marcha

La persistencia usa directamente `node:sqlite`, `DatabaseSync` y `backup()`.
El runtime admitido es Node.js `>=24.15 <25`; no se necesitan módulos SQLite
nativos externos, `node-gyp` ni Visual Studio Build Tools para esta persistencia.

```text
npm install
Copy-Item .env.example .env.local
npm run setup
npm run dev
```

`npm run setup` ejecuta la transición única segura, las migraciones SQL propias,
la validación y el bootstrap idempotente. En una instalación vacía crea solo
`Empresa local` y `activeCompanyId`: no crea conversaciones, mensajes,
favoritos, actividad, configuración de demostración ni sesiones.

La base se guarda bajo `POWERMETA4_DATA_DIR` (por defecto `./data`):

- `powermeta4.db`: base SQLite local.
- `uploads/`: archivos funcionales.
- `backups/`: ZIP exportados.
- `temp/`: imports pendientes y temporales controlados.

Las actualizaciones de la base activa se aplican con `npm run setup` o
`npm run db:migrate`. La restauración de un backup compatible de esquema 11
actualiza la copia preparada antes de sustituir la base activa.

## Persistencia y autenticación

Los repositorios server-only validan `companyId` en cada mutación y usan
consultas preparadas, foreign keys, WAL, `busy_timeout=5000`,
`synchronous=NORMAL`, defensive mode cuando está disponible y extensiones
desactivadas. Las migraciones quedan registradas en `schema_migrations` con
huella de contenido para impedir modificaciones, omisiones o duplicados.

Las conversaciones conservan ramas mediante `parentMessageId`,
`generationId`, `sequence`, estados terminales y `headMessageId`. Se mantiene
`ExternalStoreRuntime`, `Thread` y `BranchPickerPrimitive` oficiales de
assistant-ui. Los mensajes `running` abandonados se recuperan como
`incomplete` y no se reanudan automáticamente.

El chat usa `POST /api/chat/run` (SSE, Node.js) y un endpoint
OpenAI-compatible global configurado exclusivamente en el servidor mediante
`AI_BASE_URL`, `AI_API_KEY` y `AI_MODEL`. Las tres variables son obligatorias;
no se guardan en SQLite ni se exponen al navegador. La UI solo recibe el
estado seguro `{ configured, model }` y avisa cuando falta la configuración.

El transcript visible en SQLite conserva el texto real, ramas, edición,
regeneración y reload. Para cada ejecución el servidor sigue
`parentMessageId` desde el mensaje asistente en curso. Envía el texto de los
turnos conversacionales `user`/`assistant` y las reglas del asistente. Las
consultas que requieren el RAG reciben fragmentos de los manuales. El cliente
compatible normaliza la raíz de `AI_BASE_URL` a
`/chat/completions`, envía `{ model, messages, stream: true }`, procesa SSE y
persiste contenido incremental y estados `complete`, `cancelled` o `failed`.
El esquema actual es `DATABASE_SCHEMA_VERSION = 13`. La migración 009 elimina
la infraestructura exclusiva del agente y las configuraciones de proveedor.
La 012 conserva las referencias a manuales antiguos y retira el índice
anterior. Ambas conservan las conversaciones, los mensajes, los adjuntos y
las ramas presentes en la base que se migra.

El clip y el arrastre admiten PDF con texto, TXT, Markdown, CSV, XLSX, PNG,
JPEG y WebP. También puedes pegar capturas directamente en el campo del
mensaje. Puedes mezclar hasta tres adjuntos de 5 MiB cada uno y ver las
miniaturas encima del compositor y de los mensajes del historial. Pulsa una
imagen para ampliarla y recorre las del mismo mensaje con los botones o las
flechas del teclado. Puedes quitar una imagen con la X en el borrador o desde
«Editar mensaje». El panel «Fuentes» muestra los manuales y adjuntos usados
en cada respuesta.

Los adjuntos se guardan en local con la conversación. Al borrar el chat se
eliminan sus mensajes y los archivos de todas sus ramas. Las copias ZIP ya
exportadas conservan la instantánea de su fecha de creación.

El servidor envía el texto extraído de los documentos y una copia de las
imágenes pertinentes al proveedor de IA configurado. El modelo puede usar
ambos para orientar búsquedas en manuales y lecturas autorizadas de PeopleNet
en el mismo turno. Las imágenes anteriores se recuperan dentro de la rama
activa cuando la pregunta se refiere a ellas. Para usar visión, configura un
modelo global que admita imágenes, Function Calling y streaming. En OpenRouter
se ha comprobado `nvidia/nemotron-3.5-super-vl:free` con una imagen ficticia.
`npm run kb:ingest` prepara el índice de manuales y reanuda los embeddings
pendientes. Desde un checkout nuevo con Node.js 24, ejecuta `npm ci`,
`git lfs pull` y `npm run kb:portable -- install` para activar una copia
del índice publicado con la biblioteca pública y los PDF de PeopleNet.
Configuración y evaluación en la [guía del RAG](docs/knowledge-base-rag.md).

El chat puede consultar usuarios, recibos de nómina, quinquenal, resultados de
nómina, proyecciones, certificados de retenciones y Primavera. El modelo
configurado elige las lecturas con Function Calling y puede encadenarlas. El
servidor aplica el alcance de Inicio y la sociedad activa, y calcula recuentos,
sumas, medias, diferencias, variaciones y cruces. Las tarjetas muestran las
filas y los documentos disponibles. «Ver resultado» vuelve a leer con la
sesión vigente. Las recetas de consulta se cifran con DPAPI CurrentUser y las
filas e importes devueltos se mantienen en memoria.

Function Calling usa `AI_BASE_URL`, `AI_API_KEY` y `AI_MODEL`, igual que el
chat general. El servidor normaliza la URL a `/chat/completions`. El modelo
debe admitir herramientas y el endpoint debe usar HTTPS o loopback. Elegir
en el servidor un proveedor autorizado para recibir las métricas mínimas
y referencias opacas de PeopleNet. Los datos identificativos devueltos por
PeopleNet, los archivos y las tablas completas quedan en local. Las consultas
locales siguen disponibles cuando falta la configuración o el modelo rechaza
o ignora Function Calling. El alta de personas permanece en su formulario de
Inicio.

Para probar en DEBUG con datos ficticios, iniciar una sesión DEBUG en
`npm run dev` y configurar un endpoint de pruebas que admita Tools. Por
ejemplo, pedir «Busca a Ana López, revisa su nómina de octubre de 2026 y su
proyección del mismo ejercicio». En la VM, validar con DEBUG desactivado,
una sesión Meta4 y el proveedor configurado. Contrastar cada lectura con
Inicio, cambiar de sociedad durante una consulta y comprobar los enlaces
y la reapertura de tarjetas bajo la cuenta Windows del servicio.

SOAP Meta4, DPAPI CurrentUser y las cookies HttpOnly opacas permanecen
server-only. Tras un login Meta4 real se consulta el perfil de usuario
(`CSP_CONSULTA_ORO_INTRAN_NEW`, derivado de `META4_BASE_URL`) para
detectar todas las sociedades disponibles (`CYC` → `IBER` → `COLL`) y
persistir un perfil cifrado por sociedad. Un error de infraestructura
durante esa detección aborta el login para no mostrar una lista incompleta.
El listado de usuarios consulta `M4ORO_EMPLEADOS` en PeopleNet con la
sociedad activa resuelta en el servidor y no persiste resultados en SQLite.
El detalle consulta `M4ORO_EMPLEADOS` por matrícula y sociedad activa, y
`STD_EMAIL` por persona, mediante la misma conexión de solo lectura. El alta de
personas graba cada persona en las tablas de PeopleNet como lo hace la
categoría `SAVE_HIRE` de Meta4, en una transacción por persona y con el usuario
de escritura `PEOPLENET_DB_WRITE_*` (o el de lectura con
`PEOPLENET_DB_WRITE_USE_READ_USER=true`); la importación del Excel por SOAP se
retiró. El usuario de Meta4 necesita un rol que pueda insertar en esas tablas
(máscara `M4ADM`, p. ej. `M4_USER_RRHH`). `META4_HIRE_MODE=plan` hace lo mismo
con lecturas reales pero no graba y muestra las filas que insertaría. El modelo se genera con
`npm run hire:model` (solo `SELECT` del diccionario) y se explica en
[docs/alta-modelo-peoplenet.md](docs/alta-modelo-peoplenet.md).
No guarda datos personales en SQLite. Los catálogos de Seguridad Social, Nómina y
Datos de pago (documento, países, geografía, estado civil, Atradius, organización,
moneda,
cabecera TC1, modalidad variable,
convenio y banco empresa de la sociedad activa, tipos de pago, ajuste, salario,
IRPF, sindicato y clave de percepción) se leen en servidor de la
base PeopleNet (SQL Server, `PEOPLENET_DB_*`, solo `SELECT`); la moneda de la
cuenta bancaria reutiliza el catálogo de monedas. Las poblaciones se buscan con
`GET /api/hire/places` (requiere sesión). El formulario
muestra ID y nombre y envía el ID. Las pruebas SOAP son simuladas y no llaman
a Meta4 real. Los endpoints CSP restantes y la necesidad de SOAPAction quedan
pendientes de confirmación WSDL en la VM corporativa.

Para desarrollar sin una VM, credenciales o conectividad Meta4 puede activarse
el acceso local de depuración únicamente en `npm run dev`:

```text
POWERMETA4_DEBUG_AUTH=true
POWERMETA4_DEBUG_USERNAME=DEBUG
```

El modo requiere que `NODE_ENV` sea exactamente `development`; con `npm run build`
y `npm run start` queda deshabilitado incluso si la variable permanece en `true`.
Una sesión debug solo crea una sesión local SQLite y permite trabajar con
empresas, chats, ajustes y copias locales. No crea, restaura ni reutiliza una
sesión Meta4, ni expone tokens. Si se desactiva el flag, la cookie debug se
revoca y se exige un login Meta4 explícito.

El informe de proyecciones de Aplicaciones Internas incorpora una muestra
visual en `/portal/empleado/aplicaciones/proyecciones` únicamente con sesión
debug válida, `NODE_ENV=development` y el flag anterior. Su selector permite
ver datos ficticios completos, parciales, vacíos o con 20 pagas. Las tablas
siguen la agrupación del original y caben sin scroll desde 1280 px; en tablet
y móvil el desplazamiento queda dentro de cada tabla. No consulta Meta4 ni
PeopleNet, no guarda cifras y no está disponible en producción. La sesión
Meta4 usa las lecturas propias del servidor y conserva los PDF originales.
Contrato y verificación: [Informe de proyecciones](docs/portal/implementacion/proyecciones-visual.md).

El calendario de festivos de «Mi tiempo de trabajo» muestra los doce meses del
año actual y una muestra ficticia únicamente con sesión debug de desarrollo.
La lectura real usa las asignaciones de rol, centro y país confirmadas en el
diccionario de la VM, con SELECT parametrizadas por sociedad y matrícula propia
del servidor. Los solapes con calendarios incompatibles se bloquean porque la
prioridad nativa de Meta4 no está documentada. `npm run portal:verify -- festivos
CYC <matrícula>` comprueba el lector y emite solo recuentos; falta contrastarlo
con el portal real. El extractor `portal:holidays-discover` conserva metadatos
y columnas, sin valores de empleados ni escrituras en PeopleNet.
Uso y cierre de la integración: [Calendario de festivos](docs/portal/implementacion/calendario-festivos.md).

El informe de proyecciones del portal y «Consultar proyecciones» de Inicio
comparten la descarga mediante `POST /api/portal/projections/export`. El PDF
conserva sus secciones en A4 apaisado, distribuye los bloques pequeños en dos
columnas y divide las matrices en bloques de hasta ocho pagas con el total
anual del servidor. El Excel abre con «Resumen» (indicadores, distribución y
comparativa) y conserva todos los conceptos y pagas en «Desglose».

El certificado de retenciones («Certificado de Retenciones» en Datos
económicos, «Certificado de Haberes» en Aplicaciones Internas y «Consultar
certificado de retenciones» en Inicio) se previsualiza y descarga con
`GET /api/portal/certificates/pdf`, que pinta los datos sobre la plantilla del
original (`src/lib/portal/certificates/assets`). Con sesión debug muestra un
certificado ficticio de los tres últimos ejercicios. Con sesión Meta4, las
casillas quedan pendientes hasta resolver `SSP_RP_C_HABERES` en la VM
(`CERTIFICATE_DATA_SQL`); los PDF guardados en PeopleNet se ven directamente.

Si tras actualizar aparece `Module not found: Can't resolve 'pdf-lib'`, detener
el servidor e instalar las dependencias en la misma carpeta y equipo donde se
ejecuta la aplicación con `npm ci`; después reiniciar `npm run dev` o ejecutar
`npm run build` y `npm run start`. `pdf-lib` y `exceljs` son dependencias de
producción incluidas en `package-lock.json`; copiar solo el código no instala
esas librerías.

## Modo DEBUG sin conexión a PeopleNet

Entrar en `/login` con «modo desarrollo» (usuario `DEBUG`, solo con
`NODE_ENV=development` y `POWERMETA4_DEBUG_AUTH=true`) hace que todas las
lecturas y escrituras de PeopleNet las responda un espejo local en SQLite
(`data/peoplenet-offline.sqlite`, fuera de git) con las mismas tablas y una
población inventada. Así se puede usar powermeta4 completo fuera de la máquina.
No hay variables de entorno nuevas; un login Meta4 real sigue hablando con la
base de verdad.

```text
npm run peoplenet:offline-schema   # regenera el esquema del espejo
npm run peoplenet:offline-check    # construye el espejo y comprueba las lecturas
```

Detalle y límites en
[docs/modo-debug-espejo-peoplenet.md](docs/modo-debug-espejo-peoplenet.md).

## Cuadre de nómina

La herramienta de la sidebar `/tools/cuadre-nomina` guarda expedientes locales
reanudables: permite elegir informes y ejecuciones de Resultados de nómina,
comparar con anterior, añadir Excel externos por entregas, revisar diferencias
y exportar el libro de cuadres. Las instantáneas solo se actualizan cuando se
solicita expresamente. No escribe en PeopleNet ni envía datos al chat.

Tras actualizar, ejecutar `npm run setup` con el servidor detenido para aplicar
las migraciones pendientes. Los expedientes se incluyen en backups y se
conservan hasta borrado explícito; no se conservan los originales subidos.
Las copias de esquemas anteriores requieren una instalación compatible.
Si `setup` responde «migración desconocida o modificada», revisar
`schema_migrations`: una base migrada con trabajo sin rama necesita reparación
manual con copia previa (ver la guía). Arrancar siempre con `npm run dev` o
`npm run start`: Meta4 requiere `--use-system-ca`. La base PeopleNet usada es
la de `.env.local` (prioridad sobre `.env`) y el Excel/Datos indican cuál fue.
Uso, pruebas, reglas pendientes y comandos `cuadre:discover`, `cuadre:verify`
y `cuadre:verify-local`: [Guía de Cuadre de nómina](docs/automatizacion-reunion/IMPLEMENTATION.md).

## Desglose Retributivo

En **Herramientas → Desglose Retributivo** (`/tools/desglose-retributivo`),
arrastra o selecciona los cinco Excel de PeopleNet del mismo periodo. La herramienta admite
cualquier sesión válida, incluido DEBUG en desarrollo. Cada libro contiene
**Empleados** y una hoja agrupada por categoría personal, categoría, familia
de puesto, puesto o valoración del puesto. El formato compatible se validó
con los libros de IBER 2025.

Pulsa **Analizar** para consultar el periodo, los recuentos y las cinco
agrupaciones. En **Agrupaciones** puedes elegir un concepto salarial y
buscar por código o nombre para ver sus medias, medianas y diferencias
porcentuales. **Exportar Excel** ofrece el libro completo de seis hojas,
cada Excel individual y el ZIP con los cinco individuales.

**Historial** permite reabrir, volver a exportar y eliminar análisis del workspace
activo. **Nuevo análisis** conserva el anterior en el historial. Tras actualizar,
ejecuta `npm run setup` con el servidor detenido para aplicar la migración 013.

El servidor procesa los originales en memoria. La base SQLite local y sus copias
incluyen las métricas guardadas y los cinco Excel generados, con la hoja
**Empleados**. Los cinco originales privados de IBER 2025 quedan en
`fuentes/desglose-retributivo-iber-2025/`, una carpeta local ignorada por Git.

## Copias locales

El ZIP contiene exclusivamente:

```text
manifest.json
database/powermeta4.db
uploads/
```

El manifest tiene exactamente estas cinco propiedades:

```json
{
  "backupVersion": 1,
  "databaseSchemaVersion": 13,
  "appVersion": "...",
  "createdAt": "...",
  "databasePath": "database/powermeta4.db"
}
```

La instantánea activa el lock de escrituras solo durante `backup()`. El
saneamiento de la copia, la lectura de uploads y la compresión se realizan sin
ese lock. Sesiones, imports pendientes, recibos de idempotencia y el perfil Meta4
cifrado se eliminan de la copia temporal. La exportación trabaja sobre una
instantánea.

La restauración admite `backupVersion` 1 con los esquemas 11, 12 y 13.
Valida seguridad del ZIP, integridad SQLite, claves foráneas,
historial de migraciones y tablas requeridas. Actualiza las copias de
esquemas 11 y 12 en preparación, sustituye base y uploads con rollback conjunto
e invalida la sesión para exigir un nuevo login.

## Verificación

```text
npm install
npm run setup
npm run lint
npm run typecheck
npm test
npm run build
git diff --check
git status --short
```

La aceptación de dependencias se limita a la persistencia nueva: no depende de
Prisma, `better-sqlite3`, `@prisma/adapter-better-sqlite3`, `node-gyp` ni
compiladores externos. No se afirma que otras dependencias no relacionadas
del proyecto jamás puedan compilar código nativo.

## Rutas principales

- `/login`: autenticación Meta4 local y, solo en desarrollo habilitado, modo debug local.
- `/`, `/home`, `/chat/new` y `/chat/[chatId]`: chat y launchpad.
- `/settings`: datos de la persona y datos/copias;
  el menú de usuario también abre el mismo contenido en un diálogo.
- `/tools`, `/tools/registro-retributivo`, `/tools/users`, `/tools/users/list`,
  `/tools/companies`, `/tools/payroll`, `/tools/reports` y `/tools/processes`:
  catálogo local de herramientas; `/tools/registro-retributivo` analiza el
  Registro Retributivo y los recibos en local, subiendo los ficheros o
  leyéndolos de PeopleNet por periodo (`POST /api/registro-retributivo/analyze-peoplenet`,
  solo `SELECT`; `npm run retributivo:verify -- <excel> <sociedad> <desde> <hasta> [matrícula…]`
  lo contrasta con un Excel de PeopleNet imprimiendo solo recuentos); `/tools/users/list` consulta
  usuarios Meta4 por sociedad.
- `/tools/reports/quinquenal`: «Consultar quinquenal» reproduce en solo
  lectura el Meta4Object `CYC_CONSULTA_QUINQUENAL` de PeopleNet (todos los
  empleados computables o una matrícula): datos del puesto y coeficiente de
  jornada, retribución, retribución con reducción y variable de los últimos
  cinco años. `POST /api/reports/quinquenal/export` descarga el mismo Excel
  que PeopleNet. `npm run quinquenal:verify -- <excel> [sociedad] [matrícula]`
  lo compara con un Excel exportado de PeopleNet e imprime solo recuentos.
- `/tools/reports/resultados-nomina`: «Resultados de nómina» lista las
  ejecuciones guardadas de los informes de nómina de PeopleNet (CYC, IBER o
  COLL según la sesión) y muestra la hoja «Datos» y el «informe» por centro y
  empleado. `POST /api/reports/payroll-results/export` descarga el Excel como
  el de PeopleNet.
- `/tools/reports/primavera`: «Primavera» comprueba en solo lectura la nómina
  de Portugal cargada desde Primavera (entidad portuguesa de la sociedad activa):
  por empleado y mes, devengos frente a la suma de conceptos R, retenidos frente
  a la de D y líquido, con resumen por mes en verde/rojo. Es la misma consulta
  que la herramienta `Cuadres Portugal.cmd`; `POST /api/reports/primavera/export`
  descarga su mismo Excel (Resumen y una hoja por mes) para la sociedad activa.

- `/portal/...`: portal del empleado y del responsable de CYC, IBER y COLL
  (inicio, tareas, organización, mis datos, retribución, tiempo, talento,
  conocimiento y equipo). Las pantallas sin contrato real muestran su
  dependencia; los envíos del portal están bloqueados con su método Meta4.
  Estado y dependencias: `docs/portal/implementacion/estado.md` y
  `dependencias-servidor.md`.
  Aplicaciones Internas abre Organigrama; cada persona del árbol abre su
  jerarquía en la misma ruta con `?persona=`, conservando filtro y expansión.
  El lienzo permite arrastrar, hacer zoom, desplegar equipos sucesivos y abrir
  fichas públicas en un panel lateral. La ventana ampliada conserva el estado;
  `equipos` restaura las ramas de personas mediante recarga e historial.
  Las fotos se leen mediante `/api/portal/photos/[employeeId]`, autenticado y
  limitado a la sociedad activa, con fallback a iniciales y sin caché.
  Contrato y comprobación pendiente en la VM:
  [Organigrama visual](docs/portal/implementacion/organigrama-visual.md).

Scripts del portal: `npm run portal:docs` (regenera estado y dependencias),
`npm run portal:soap-catalog` (contratos SOAP desde `clon_portal`) y, en la VM
con acceso a PeopleNet/Meta4, `npm run portal:discover` (diccionario Meta4 a
`data/portal-discovery/`) y `npm run portal:verify -- [todo|sql|soap]`
(columnas, recuentos y WSDL, sin valores personales).

El diagnóstico de solo lectura conserva la orden `npm run portal:readonly-audit`,
sin parámetros interactivos, con dos consultas SQL simultáneas, progreso cada
cinco segundos y un presupuesto de 30 minutos. Publica seis archivos de metadatos
saneados, con hashes y generaciones, en `docs/portal/implementacion/evidencias-vm/`.
El diario local ignorado permite reutilizar metadatos compatibles; no persiste
personas ni parámetros. Solo SELECT revisadas y GET WSDL, sin operaciones SOAP,
LN4 ni escrituras PeopleNet.

El cierre local del 2026-11-11 usa la captura `539b018e-7e10-4ac3-9549-84299856cf09`
sin solicitar ni ejecutar otra auditoría VM. El diccionario LFS completo ocupa
**283.170.405 bytes**, con tamaño y SHA-256 coincidentes. Los cinco hashes y la
generación son coherentes. El estado guardado `running` representa una captura
parcial de la ejecución interrumpida: 1.990 contratos de tablas, nueve WSDL,
8.537 referencias pendientes y **cero sondeos actuales**. Los seis archivos
originales se conservan intactos.

La [revisión de evidencias](docs/portal/implementacion/revision-evidencias-vm.md)
contrasta las 97 sentencias distintas con el esquema y registra referencias
ambiguas o no verificables. Se incorporan por separado los sondeos históricos
conservados en Git, con generación, revisión, sociedad y huella de sentencia más
alcance. Solo respaldan contratos coincidentes; nunca se presentan como sondeos
actuales. Las [matriz y guía DEBUG](docs/portal/implementacion/matriz-solo-lectura.md)
y la [continuidad](docs/portal/implementacion/continuidad-solo-lectura.md) separan
implementación, compatibilidad estática, DEBUG, historia y validación VM.

La población del certificado usa la correspondencia confirmada
`SSP_LG_ENT_ADDRESS → M4SSP_LG_ENT_ADD`, `STD_N_GEO_PLACESP` y el orden por
`SSP_FEC_FIN`, conservando alias y filtro de sociedad. Se mantienen las correcciones
de contratos, preferencias y objetivos, sin cambios de identidad, equipo o permisos.
Experiencia, criterios, GAP, presupuesto y cálculos virtuales sin contrato completo
mantienen una dependencia visible. No se reconstruyen literales eliminados ni
se inventan fórmulas, escalas o autorizaciones.

El diagnóstico comparte un saneamiento léxico idempotente y símbolos autocontenidos
entre publicación, diario y recuperación. Las TI compartidas conservan su inventario
sin expandir métodos ajenos; los despachadores ambiguos quedan pendientes.
El guardado asíncrono y único serializa por fragmentos, agrupa solicitudes y calcula
hashes incrementales; comprueba espacio para la generación, su sustitución y 64 MiB
de reserva. Los fallos usan códigos técnicos, conservan la última generación válida
y evitan un nuevo intento inmediato de escribir todo el diccionario.

DEBUG usa exclusivamente personas ficticias del conjunto vigente y conserva los
generadores reales PDF/Excel. La edición de revisiones de Cuadre mantiene su borrador
sin reconstruir las tablas con cada carácter. Sus tablas se montan al visitarlas
y las pestañas conservan filtros y borradores al ocultarse. El editor y los fixtures Excel comparten
un presupuesto de 180 segundos por caso y el cierre de la instancia identificada por
su ventana, PID e instante de creación; las pruebas generales, de interfaz y nativas se ejecutan en grupos consecutivos;
la interfaz y Excel van en serie, manteniendo 5 s por prueba de interfaz.
La validación local termina con 215 archivos y 1.339 pruebas correctas, las dos
omisiones preexistentes y ningún fallo; incluye los diez casos nativos Excel.
Typecheck, build (44 páginas) y generación documental correctos. Lint mantiene
siete avisos y formato pendiente en 619 archivos anteriores, sin reformateo general.
Los nueve fallos originales se han resuelto; el inventario completo de 37 archivos
y los límites reales de esta captura están en la guía de continuidad.

Los [detalles del diagnóstico](docs/portal/implementacion/evidencias-vm/README.md)
describen su operación, sin convertirla en un paso obligatorio de este cierre.

Inicio indica qué acciones ERP están disponibles. Las consultas implementadas
leen PeopleNet en servidor con la sesión operativa y la sociedad activa.
El alta de personas se ejecuta desde su formulario de Inicio.
