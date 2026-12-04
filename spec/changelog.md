# Changelog

## 2026-12-04 - Cierre de la revisión de reutilización del RAG

- El registro de revisión resuelve los 31 originales por hash. Hay 26 altas, cuatro exclusiones y una representación equivalente. El índice activo cuenta 1.927 archivos indexados, 381 equivalentes, 87 excluidos y cero pendientes. Git LFS distribuye 2.309 originales. Los tres retirados se conservan localmente con el motivo en el manifiesto.
- Los calendarios del PAG tienen edición anual y citas por territorio. Los textos históricos requieren una fecha o una referencia histórica. Se confirmaron 18/18 casos públicos en modo léxico y 18/18 en híbrido, con cuatro abstenciones en cada modo. El proveedor de embeddings filtró un pasaje ya registrado y el candidato guarda 115.799 pasajes públicos vectorizados.
- Los 439 PDF, pasajes y vectores de PeopleNet se conservaron. Las 20 preguntas mantuvieron la misma evidencia y citas. OpenRouter limitó 19 llamadas de redacción. El acta registra 14 respuestas fundamentadas y cinco abstenciones de la base anterior, más la respuesta local de la tabla comprobada en la generación nueva.
- Se verificó la recuperación en la generación nueva y se restauró la anterior en un ensayo aislado. La producción activa `sealed-ecd9496603d4f0edfd3c7603572e0f6f29c2b42456fcd648f79f1e679f8ee777`. La reversión queda disponible mediante `sealed-341062afed3841cdbc3d7934b7a2f9c32a0b46d13fa3728d7de9900f61be778e`.
- El paquete portátil conserva el mismo SHA-256 del índice activo tras instalarlo en una raíz vacía. Se distribuye en 22 partes de Git LFS. Pasaron el tipado, la compilación, la comprobación de espacios y el lint de los archivos de código modificados. Los dos casos de alta que agotaron el tiempo en la suite general pasaron en una ejecución dirigida.

## 2026-12-04 - Ajustes de recuperación e instalación portátil del RAG

- `consultar_manual` conserva tablas y texto procedentes de una misma página. Las consultas explícitas de identificadores se resuelven desde la fila correspondiente cuando la tabla aporta una coincidencia inequívoca. El caso de la muestra de PeopleNet da 6 para Brasileño y 8 para Genérico y cita la página 11.
- La búsqueda vectorial carga solamente la colección solicitada. La copia reinstalada conserva la revisión del índice sellado y supera los 12 casos públicos en modo léxico y los 12 en híbrido, con cuatro abstenciones en cada uno.
- Las preguntas públicas aceptan fechas numéricas en orden día, mes y año y fechas escritas en español. El seguimiento da prioridad a la fecha y al territorio nuevos. La búsqueda prioriza la coincidencia del artículo en el anclaje. La evaluación histórica comprueba que la versión aplicable aparece en primer lugar a partir de una pregunta sin identificador ni filtro de fecha separados.
- `kb:portable -- install` reconstruye el paquete desde tres objetos Git LFS, comprueba los SHA-256 antes de activar e instala los 439 PDF de PeopleNet y el índice publicado con sus vectores. La instalación se probó en una raíz independiente vacía.

## 2026-12-04 - Publicación del índice de documentación jurídico-laboral

- Verificados por tamaño y SHA-256 los 2.312 originales publicados. El inventario contabiliza 2.395 archivos y 1.919 documentos y ediciones. El candidato incluye 1.901 originales indexados de 1.837 documentos y 380 representaciones equivalentes. Incluye 23 originales de consulta solo local. Registra 83 exclusiones del manifiesto y 31 archivos pendientes de verificar sus condiciones.
- La ingesta conservó los lotes confirmados. Al agotarse el límite propio de la clave 1, se comprobó la cuota independiente de la clave 2 y se reanudó con ella. El índice contiene 114.937 pasajes públicos vectorizados con Nemotron de 4.096 dimensiones, un pasaje filtrado por el proveedor y cero pasajes elegibles pendientes.
- Pasaron los 12 casos léxicos y los 12 híbridos en la copia sellada, con cuatro abstenciones en cada modo. Se verificaron vigencia histórica, derogación, edición fiscal, territorio y las citas autenticadas a BOE, boletín provincial y PeopleNet.
- Se conservaron los 439 PDF de PeopleNet. La muestra sellada acertó 19/20 casos, incluidas las cinco abstenciones. El único fallo fue el código de configuración regional de Brasil. La prueba adicional del chat por HTTP alcanzó el límite diario de la credencial de chat.
- La reversión del candidato real restauró la recuperación de PeopleNet en una raíz separada. Se activó `sealed-341062afed3841cdbc3d7934b7a2f9c32a0b46d13fa3728d7de9900f61be778e` y se verificó la recuperación de ambos orígenes en la raíz activa. `sealed-57de8f019d194db7617697531886437fe9dee2f1c41974bf4c211f567835c046` queda disponible para revertir.
- Pasaron el tipado, la compilación, el control de espacios del diff y 2.014 pruebas con los tiempos de espera ampliados. Dos pruebas se omitieron. El lint de los archivos TypeScript modificados pasó. El lint global señala errores de formato preexistentes.

## 2026-12-04 - Biblioteca disponible desde GitHub

- Añadidos el inventario y el informe completos y 2.312 archivos originales
  mediante Git LFS. El registro de publicación recoge 83 archivos cuyo
  contenido se conserva localmente por condiciones de redistribución.
- `corpus:oficial -- verificar --publicados` comprueba la selección de GitHub
  por ruta, tamaño y SHA-256 sin depender del estado del recolector.
- Verificados los 2.395 originales locales y los 2.312 de la selección de
  GitHub. Pasaron el tipado, el lint dirigido y las cuatro pruebas del
  recolector. Una copia temporal sin estado verificó la selección y detectó
  las ausencias al solicitar la biblioteca completa.
- El prompt del RAG permite continuar desde cualquiera de las tres ramas y
  conserva las condiciones de uso y la configuración local de las claves.

## 2026-12-04 - Integración de ramas y biblioteca

- Integrados los cambios documentales de `salvadev` y la validación del chat
  sobre el espejo DEBUG de `davidev`, con el historial de `main` como ancestro.
- Verificada una copia local de 95.220 archivos del worktree de `davidev`,
  incluidas las dos bases SQLite, que pasaron su comprobación de integridad.
- Correctos la generación de tipos de rutas, el tipado, la compilación y las
  56 pruebas dirigidas de autenticación, chat, espejo, workspace y corpus. El
  comprobador DEBUG validó el inicio de sesión, las lecturas y el portal con
  datos ficticios. El lint global conserva los nueve avisos y las mismas 225
  rutas con formato pendiente que `davidev`.
- La suite completa con datos aislados aprobó 1.971 pruebas y omitió 38.
  La aplicación compilada respondió en `/login` y redirigió el chat sin sesión.
- Verificados los 2.395 archivos del corpus. La importación temporal del
  paquete RAG versionado validó el índice y sus 439 PDF sin generar embeddings.
- El prompt de continuidad detalla la gestión de las cinco credenciales y la
  reanudación ante límites de cuota de la cuenta o del proveedor.

## 2026-12-04 - Cierre de la recopilación documental para el RAG

- Resueltas las 32 incidencias de descarga que quedaban. El SEPE aporta 22 capturas HTML con las dos guías vigentes de noviembre de 2026, sus capítulos y las fichas relacionadas de contratación y ERTE/RED.
- Incorporados el PDF de la NTP 1231, el directorio del CGPJ, guías preventivas del INSST y Osalan, la ficha de asignaciones RED y cinco PDF oficiales preservados por Internet Archive. El catálogo identifica como históricas las cuatro guías de la ITSS y la edición editable del FR.104 recuperada del archivo.
- El corpus público queda en 1.919 documentos y ediciones, 2.395 archivos únicos y 2.267.773.226 bytes. El informe conserva las referencias cubiertas por formularios y ediciones alternativas. Preparado `manuales/PROMPT-INTEGRACION-RAG.md` para continuar la implementación.
- Verificados las rutas, los tamaños y el SHA-256 de los 2.395 archivos, además del lint, el formato y el tipado del recolector y `git diff --check`. La comprobación de importación rechazó tres URL de archivo que no correspondían a la publicación oficial.

## 2026-12-03 - Prestaciones, Certific@2 y Mecanismo RED

- Incorporados 34 documentos y ediciones. Se recuperaron los seis pendientes de Certific@2, impresos de prestaciones y la plantilla colectiva del Mecanismo RED. Se conservaron también cinco fichas o ediciones históricas del catálogo oficial de publicaciones.
- Cerradas 42 de las 74 incidencias, ocho por una edición alternativa del mismo impreso. La biblioteca queda en 1.887 documentos, 2.363 archivos únicos y 2.255.847.465 bytes.
- Quedan 32 incidencias. Las guías vigentes del SEPE se abrieron en el navegador. «Crear PDF» quedó sin diálogo de guardado y la copia web quedó sin guardar al detenerse el control del navegador.
- Verificados las rutas, los tamaños y el SHA-256 de los 2.363 archivos únicos. Comprobados el formato del cambio en la lista de fuentes y `git diff --check`.

## 2026-12-03 - Recuperación de impresos del SEPE

- Incorporados 64 PDF adicionales desde los controles de descarga del SEPE en el navegador integrado. La selección incluye las variantes lingüísticas de los modelos ordinarios, anexos, prórrogas y los 20 impresos de contratación del Plan de Recuperación.
- La biblioteca alcanza 1.853 documentos y ediciones, 2.330 archivos únicos y 2.231.536.455 bytes. Quedan 74 incidencias documentadas, 67 del SEPE, cinco del INSST y dos de la TGSS.
- La segunda prueba de «Crear PDF» llegó al control de impresión del navegador integrado. El guardado quedó pendiente por el bloqueo del diálogo. Edge no estaba disponible para control directo.
- Verificados las rutas, los tamaños y el SHA-256 de los 2.330 originales catalogados.

## 2026-12-03 - Ampliación de la biblioteca jurídico-laboral

- Incorporados 301 documentos netos y 304 archivos únicos. El inventario público reúne 1.789 documentos, 2.266 archivos y 2.202.990.438 bytes.
- La selección incluye 187 publicaciones de convenios y 85 publicaciones judiciales. REGCON permitió localizar la publicación de hostelería de Cuenca. El BOE y los boletines territoriales aportaron sentencias, fallos y decretos procesales. La selección europea procede de publicaciones oficiales del TJUE.
- Resueltas 47 incidencias iniciales, entre ellas dos modelos del SEPE guardados mediante Brave y publicaciones alternativas de la ITSS, la Unión Europea y el TJUE. Quedan 126 incidencias iniciales y 12 páginas de la guía de incentivos registradas en esta revisión.
- Verificados formatos en la descarga y tamaños, rutas y SHA-256 de los 2.266 archivos únicos. Comprobados el formato, el lint y el tipado del recolector.
- Contrastados los 439 PDF de PeopleNet y su README con la copia de la fase anterior. La huella del paquete RAG coincide con la verificada en esa fase.

## 2026-12-03 - Biblioteca documental pública

- Incorporada la primera recopilación de originales oficiales en `manuales/`. Son 1.488 documentos y ediciones, 1.962 archivos únicos, 2.019.242.567 bytes y 142 copias idénticas evitadas. El inventario recoge formatos, procedencia, vigencia cuando consta y SHA-256.
- `npm run corpus:oficial` descubre fuentes, reanuda descargas y verifica el inventario de forma independiente de la ingesta. Conserva los originales de Noticias RED y las notas del INSST en HTML cuando la URL del PDF devuelve la edición web íntegra.
- La sede del SEPE aporta documentación pública de prestaciones y Certific@2. El informe de cobertura conserva los enlaces de consulta manual del portal y las limitaciones de convenios y jurisprudencia.
- Se conservan los manuales PeopleNet, el paquete RAG y la configuración del chat. Las verificaciones de esta fase no ejecutan la ingesta ni generan embeddings.
- Verificados el tamaño y SHA-256 de los 1.962 originales y la huella conjunta de los 439 PDF de PeopleNet y su README. La copia local `data/entrada-peoplenet/` contiene los mismos 440 archivos y huellas.
- `npm run typecheck`, `npm run build` y las cuatro pruebas del recolector correctos. El lint de los archivos nuevos es correcto. El lint global informó diferencias de formato en el repositorio. La suite general registró fallos en módulos ajenos a la recopilación y se interrumpió tras más de 40 minutos.

## 2026-12-03 - Pruebas del chat sobre el espejo DEBUG

- El espejo incluye recibos ordinarios y revisiones, datos del quinquenal,
  ejecuciones de nómina con detalle, proyecciones, un certificado generado
  con el modelo 190 y el cuadre de la entidad portuguesa. El esquema y la
  población de muestra se preparan en una transacción.
- El chat admite encadenar la suma de una persona con otra métrica de la
  misma persona. La tarjeta conserva el cero y vuelve a ejecutar los
  operandos al abrirse. Las lecturas de acciones distintas conservan su
  tarjeta aunque una quede sin datos.
- El planificador conserva el contexto de la persona en seguimientos que
  solo cambian el periodo. La consulta de un certificado con ejercicio
  comprueba ese documento. La redacción puede contestar en un mismo turno
  con datos de PeopleNet, texto de adjuntos, imágenes y manuales.
- Al hidratar el workspace se descartan respuestas obsoletas de la carga
  inicial. La recuperación de mensajes interrumpidos se ejecuta una vez
  por conexión a SQLite.

## 2026-12-02 - Modo DEBUG con espejo local de PeopleNet

- powermeta4 se puede usar completo fuera de la máquina y sin la base real:
  entrar con el usuario `DEBUG` hace que las lecturas y las escrituras de
  PeopleNet las responda un espejo local en SQLite
  (`data/peoplenet-offline.sqlite`, fuera de git, creado y sembrado la primera
  vez que algo lo consulta). Sin variables de entorno nuevas: lo decide la
  sesión, y un login Meta4 borra la de `DEBUG`, así que una sesión real sigue
  hablando con la base de verdad.
- Esquema del espejo generado solo con metadatos ya versionados —las columnas
  reales de `docs/portal/implementacion/evidencias-vm/contracts.json` y el
  modelo del alta— y con las tablas que citan las sentencias del código:
  330 tablas y 8.513 columnas (`npm run peoplenet:offline-schema`).
- Datos inventados, ni uno real: 12 fichas de CYC y 4 de IBER con sus NIF,
  centros de coste, puestos y categorías, 24 periodos de nómina, catálogos,
  plantilla `RECIBO`, calendario de pagas, acumulados, seguridad del rol,
  usuarios de aplicación y contador del alta. Las claves se generan por nombre
  de columna, de modo que los `JOIN` de las sentencias originales encuentran
  fila.
- `src/lib/peoplenet/offline/tsql.ts` traduce las sentencias T-SQL del
  repositorio a SQLite: `TOP`, `CONVERT`, `CAST`, `ISNULL`, `OUTER`/`CROSS
  APPLY`, `DATEPART`, `EOMONTH`, `DATEFROMPARTS`, `INFORMATION_SCHEMA.COLUMNS`,
  `NEXT VALUE FOR`, pistas de bloqueo, literales ODBC, concatenación con `+` y
  CTE recursivos, más las funciones de SQL Server que SQLite no trae. Lo que no
  sabe reproducir falla con un mensaje explícito en lugar de inventar datos.
- Las fechas viajan en UTC como en el controlador de SQL Server y los enteros
  como enteros, para que las comparaciones con columnas de texto encajen.
- `debugLogin` resuelve el perfil y las sociedades con la misma lectura que un
  login real, así que la sesión de DEBUG tiene workspace, sociedad e identidad
  de portal. `authContext.offline` lo marca y la interfaz avisa con «Datos
  locales de pruebas»; el origen se muestra como `ESPEJO LOCAL (DEBUG)`.
- Las tres escrituras aprobadas usan el espejo con la misma fachada
  (`src/lib/peoplenet/sql-surface.ts`): `createPeopleNetTransaction(pool)` y
  `transaction.request()` en lugar de construir `sql.Transaction` y
  `sql.Request`. El ensayo deshace y la grabación confirma, contra el espejo.
- `npm run peoplenet:offline-check` construye el espejo y ejecuta las lecturas
  reales, las pantallas con sesión DEBUG y las 145 sentencias del registro del
  portal; solo imprime recuentos. Todas responden.
- Límites documentados en `docs/modo-debug-espejo-peoplenet.md`: los servicios
  SOAP del portal no tienen espejo, los PDF guardados en PeopleNet no están, el
  Registro Retributivo responde con conceptos de muestra y el chat sigue
  necesitando internet para el modelo.

## 2026-12-02 - Integración de `davidev` y `salvadev`

- El merge reúne los avisos globales y la edición del bloqueo de cuentas,
  conserva las entradas de ambos historiales y excluye los volcados privados.
- Pasaron typecheck, build, la revisión del diff y 1.978 pruebas de la suite
  completa, con dos omitidas. Las diez pruebas dirigidas de bloqueo y
  desbloqueo pasan con datos ficticios. El lint global conserva los avisos
  de oxlint y el formato pendiente en el checkout local. El cotejo en LF
  de los archivos integrados solo detecta incidencias previas.
- El primer run de GitHub Actions falló al comprobar tipos porque el checkout
  recién creado carecía del `RouteContext` generado. El workflow ejecuta
  `next typegen` antes de TypeScript. La secuencia pasó en local.

## 2026-12-01 - Cambio de puesto en tres pasos y avisos globales

- «Cambiar puesto o categoría» mantiene un solo panel con Persona, Cambio
  y Revisión. La situación actual y los campos secundarios quedan plegados.
  La revisión compara los cambios y el guardado pide confirmación.
- Los avisos de operaciones se muestran con beUI abajo a la derecha.
  Los errores y advertencias permanecen hasta cerrar el aviso o resolver
  la situación. Los campos conservan sus indicaciones.
- Revisión en Chromium con datos ficticios y ambos temas a 1440, 1024,
  768 y 390 px. Pasan el chequeo de tipos, la compilación, la revisión del
  diff y la suite en cuatro lotes (1.967 aprobadas y dos omitidas). El
  lint conserva nueve avisos y formato previo en 826 archivos.

## 2026-12-01 - Integración de `salvadev` en `davidev`

- Incorpora el cambio de puesto y las tres vistas de usuarios de PeopleNet
  junto con las imágenes, la galería, la evaluación del chat y los informes
  DEBUG de `davidev`. Se conservaron las entradas de ambos historiales.
- Pasaron el chequeo de tipos, la compilación, la revisión del diff y 1.964
  pruebas (dos omitidas). El lint global sigue fallando por formato heredado
  de ambas ramas. Los 39 archivos señalados que no figuraban en el lint de
  `davidev` coinciden con sus versiones en `salvadev`.

## 2026-12-01 - Evaluación del chat con IA

- DEBUG puede iniciar y resolver sesiones locales sin configurar Meta4.
  La inicialización del cliente SOAP se pospone hasta que una operación
  Meta4 la requiere.
- El planificador recibe la pregunta anterior de la misma rama si pertenece
  al historial conversacional. La redacción acota los ejemplos LN4 a la
  evidencia recuperada, indica el resultado de un cálculo incluso si es
  cero y dirige las solicitudes de alta al formulario de Inicio.
- La consulta local de nómina pide identificar a la persona si falta el
  filtro. Los mensajes fallidos conservan el código de saturación temporal
  del proveedor.
- `chat:evaluate` comprueba errores y respuestas vacías en todos los turnos,
  devuelve un código de salida distinto de cero cuando falla un caso y
  limpia las conversaciones de prueba incluso tras un error.
- Las respuestas observadas con el modelo real y los pasos manuales para
  PeopleNet están en [Pruebas del chat](../docs/pruebas-chat-ia.md). La cuota
  diaria de OpenRouter se agotó durante la repetición. La recarga, las ramas,
  la cancelación y la recuperación de errores se comprobaron con un
  proveedor controlado.
- Pasaron typecheck, build y 1.883 pruebas en 252 archivos, con dos
  omitidas. El lint global conserva el formato pendiente en 741 archivos.

## 2026-12-01 - El bloqueo de la cuenta se edita, con su regla LN4

- Traducidas del LN4 las dos reglas que dejaban conmutadores en gris
  (`M4RCH_RULES3`, objeto `SRTC_APPUSER_PRG`), documentadas en
  `docs/vistas-usuarios-peoplenet.md`.
- «Usuario bloqueado» ya se edita, en `src/lib/meta4/app-users/lock.ts`. La
  pantalla no muestra `IS_LOCK`: muestra el valor que deriva
  `FILL_IS_LOCK_USER` —bloqueo del administrador o intentos agotados— y dice
  cuál de los dos es. Al grabar, `LOCK_UNLOCK_USER` lo traduce: bloquear
  escribe una columna y desbloquear escribe además el contador de intentos a
  cero y el sello del reinicio por inactividad. La regla solo se aplica si el
  conmutador se ha tocado, como en Meta4.
- `IS_LOCK` no entra en el catálogo del formulario, así que el navegador solo
  puede mover el conmutador derivado y la columna se escribe desde la regla, en
  servidor.
- La casilla de impedir el acceso al portal resultó no escribir la columna que
  parecía: crea o borra una fila en `M4RSC_LOGON_TYPE_FORBIDDEN`. Sigue sin
  editarse, porque sería una cuarta tabla fuera de lo aprobado, pero ahora se
  lee de esa tabla, la ficha muestra su estado real y el motivo es el correcto.
- Resueltas las dos constantes del nodo que quedaban pendientes: están en
  `M4RCH_ITEMS` y las dos valen `1`.
- Comprobado contra la base que la derivación del bloqueo no da falsos
  positivos, y ensayado el bloqueo con la sesión del usuario: el cambio llega
  al `UPDATE` como una columna y la transacción acaba en `ROLLBACK`. El camino
  del desbloqueo no se ha podido ensayar contra la base, porque no hay ninguna
  cuenta de persona bloqueada en la sociedad activa.

## 2026-12-01 - Primera grabación real de «Mantenimiento de usuarios»

- Probada la grabación de las tres operaciones de filas en una sola transacción
  con `META4_APP_USER_MODE=directo` pasado solo a esa ejecución: el `UPDATE` de
  la cuenta, el cambio de vigencia de un acceso y el alta de un acceso nuevo.
  Una relectura devolvió un acceso más, la vigencia cambiada y el comentario
  nuevo.
- La vuelta atrás se grabó igual, con la baja de la fila añadida: una lectura
  posterior de `M4RSC_APP_USR_ROLE` no encontró ningún resto y la ficha quedó
  como estaba.
- Cada fila tocada quedó sellada con el usuario, el rol y la fecha, que es lo
  único que registra el cambio: ninguna de las tablas de la pantalla tiene
  auditoría.
- Se hizo sobre la cuenta de aplicación del propio usuario de la sesión, y el
  acceso añadido llevaba una vigencia ya caducada, así que no otorgó permiso
  efectivo en ningún momento. El servidor de desarrollo sigue en modo ensayo.

## 2026-12-01 - Primera grabación real de «Usuarios de aplicación»

- Probado el camino completo de escritura con `META4_APP_USER_MODE=directo`
  pasado solo a esa ejecución: el `UPDATE` afectó a una fila, se confirmó y una
  relectura devolvió el valor nuevo. Un segundo cambio devolvió la ficha a su
  estado anterior.
- La fila quedó sellada con el usuario, el rol y la fecha de la modificación,
  que es lo único que registra el cambio: `M4RSC_APPUSER` no tiene auditoría.
- Se hizo sobre la cuenta de aplicación del propio usuario de la sesión y solo
  sobre su comentario. El servidor de desarrollo sigue en modo ensayo: el flag
  no se tocó en `.env.local`.

## 2026-12-01 - «Impersonarse» se puede editar

- El panel de PeopleNet pasa de consulta a formulario: los usuarios suplantados
  autorizados (`M4RSC_USERS_TO_IMPERSONATE`), el usuario de depuración
  (`M4RSC_DEBUG_USERS`) y la identidad en curso con su motivo
  (`M4RSC_USER_IMPERS`).
- Cada tabla con sus operaciones reales: los autorizados solo se dan de alta y
  de baja —la clave son las dos columnas—, y el usuario de depuración y la
  identidad admiten alta, cambio y baja.
- Reglas de Meta4 reproducidas: solo las filas del usuario de la sesión, solo
  cuentas de la sociedad activa, y una identidad en curso exige que la cuenta
  suplantada esté entre los autorizados.
- Antes de escribir se comprueba en `M4RDC_SEC_LOBJ` que la máscara del rol
  permite insertar, modificar o borrar en cada objeto lógico, no solo en
  `M4RSC_APPUSER`.
- Las tres tablas van en una sola transacción, con el mismo
  `META4_APP_USER_MODE`: «Ensayar» acaba siempre en `ROLLBACK` y «Grabar» pide
  confirmación avisando de que autorizar una suplantación permite a un usuario
  actuar como otro y que ninguna de las tablas tiene auditoría.
- La simulación propia de powermeta4 sobre personas de la sociedad activa sigue
  intacta, igual que la maqueta de la sesión DEBUG.

## 2026-12-01 - «Mantenimiento de usuarios» se puede editar

- La ficha real pasa de consulta a formulario con las 20 columnas que escribe
  el nodo raíz de Meta4 (`SRTC_APPUSER_API`), los **accesos por sociedad** con
  alta, cambio de vigencia y baja, y los **alias** por dominio.
- Los accesos son `M4RSC_APP_USR_ROLE` con su clave real —usuario, rol y
  sociedad— y la comprobación de duplicados de Meta4
  (`CHECK_DUPLICATE_ROLE`). Los alias son `M4RSC_USER_ALIAS` con clave usuario
  y dominio, y el catálogo de `M4RSC_DOMAINS`.
- La grabación va en **una sola transacción**, como la pantalla de Meta4: el
  `UPDATE` de la cuenta y las altas, cambios y bajas de perfiles y alias. Cada
  sentencia tiene que afectar a una sola fila o se deshace todo.
- Mismo reparto que en «Usuarios de aplicación»: «Ensayar» acaba siempre en
  `ROLLBACK` y «Grabar» solo está disponible con `META4_APP_USER_MODE=directo`,
  con confirmación expresa.
- Lo que no cambia no se escribe: el plan compara lo enviado con lo que acaba
  de leer el servidor.
- El bloqueo, la contraseña y los tipos de conexión prohibidos siguen fuera,
  nombrados con su motivo.
- El lector de solo lectura de la ficha y su acción se retiran: ahora hay un
  solo camino, el editable, y es el que prueban los tests.
- La maqueta editable con datos de ejemplo sigue intacta en la sesión DEBUG.

## 2026-12-01 - «Usuarios de aplicación» se puede editar

- La ficha de la cuenta real pasa de consulta a formulario: 41 campos
  editables, uno por cada columna que la pantalla de Meta4
  (`M4RSMT_C_APPUSER`) apunta a `M4RSC_APPUSER`, con el tipo, la longitud y la
  precisión de la columna y los catálogos de tipos de usuario, roles y
  sociedades leídos de PeopleNet.
- Nueva escritura ERP, la tercera, aprobada por el usuario el 2026-12-01.
  `src/lib/meta4/app-users/write.ts` reproduce el guardado de Meta4: un
  `UPDATE` de las columnas que cambian de verdad, más el sello de la LDB
  (`ID_SECUSER`, `ID_APPROLE`, `DT_LAST_UPDATE`), en una transacción única que
  tiene que afectar a una sola fila.
- «Ensayar en PeopleNet (sin guardar)» **siempre acaba en `ROLLBACK`**.
  «Grabar en PeopleNet» solo está disponible con `META4_APP_USER_MODE=directo`
  —`ensayo` es el valor por defecto— y pide confirmación expresa avisando de
  que `M4RSC_APPUSER` no tiene tabla de auditoría.
- Antes de escribir se comprueba que la máscara del rol permite modificar el
  objeto (`M4RDC_SEC_LOBJ.MASK_UPD`), como el alta comprueba `MASK_INS`.
- La contraseña y los dos conmutadores que en Meta4 son acciones LN4
  (`IS_LOCK` y `LOGON_TYPES_FORBIDDEN`) quedan fuera de la edición, nombrados
  con su motivo: Meta4 cifra la contraseña y esas dos reglas no están
  traducidas.
- El navegador no decide qué se escribe: la columna que no está en el catálogo
  editable se descarta en el servidor, y la validación de obligatorios,
  longitudes, dígitos, fechas y catálogos se repite allí.
- La maqueta editable con datos de ejemplo sigue intacta en la sesión DEBUG.

## 2026-12-01 - Las tres vistas leen lo que lee PeopleNet

- Las lecturas de `src/lib/meta4/app-users/sql.ts` reproducen ahora las
  sentencias de los Meta4Objects, resueltas del diccionario
  (`M4RCH_SENTENCES3`, `M4RCH_ITEMS`, `M4RDC_LOGIC_OBJECT`, `M4RDC_FIELDS` y
  `M4RDC_EXTENDED_TPS`). El mapa completo queda en
  [docs/vistas-usuarios-peoplenet.md](../docs/vistas-usuarios-peoplenet.md).
- El listado usa la población de `SRTC_APPUSER_PRG`: cuentas de tipo `Person`
  con persona asociada, ordenadas por `ID_APP_USER`.
- La ficha de «Usuarios de aplicación» añade lo que leía PeopleNet y faltaba:
  nombre del tipo de usuario (`M4RSC_USR_TYPES`), perfil de seguridad del rol
  (`M4RSC_APPROLE.ID_PROFILE`), sociedad de la cuenta y nombre de las dos
  sociedades (`SCH_ORGANIZATION`), usuario genérico, tipo de rol, nivel de HR
  Insights, último cambio de contraseña, intentos web, sesiones simultáneas,
  reinicio por inactividad y las dos conexiones registradas (última y en
  curso) con su modelo de seguridad, rol, intentos y resultado.
- Los indicadores se presentan según su tipo extendido en Meta4: las columnas
  booleanas como Sí/No y las numéricas o enumeradas (`SSOWEB_TYPE`,
  `ID_VERIFICATION_METHOD`, `LOGON_TYPES_FORBIDDEN`, `ID_ROL_TYPE`) con su
  código. Ya no se declaran pendientes por «equivalencia sin confirmar»: el
  diccionario dice que son números, no casillas.
- `ID_USER_TYPE` deja de ser un pendiente: no es una clave a un catálogo de
  códigos (`Person`, `System`, `Extern Entity`) y `M4RSC_USR_TYPES` le pone
  nombre.
- Nueva lectura de `M4RSC_LOGON_TYPE_FORBIDDEN`, la tabla de detalle del nodo
  `SRTC_LOGON_TYPES_FORBIDDEN`, en las dos fichas. Si falla, la sección queda
  pendiente en lugar de tumbar la ficha.
- «Mantenimiento de usuarios» añade el tipo de usuario, las dos sociedades con
  su nombre, el perfil por defecto con su nombre, las sesiones simultáneas, el
  reinicio por inactividad, el tipo de rol, los alias y los tipos de conexión
  prohibidos, y el nombre de cada sociedad del acceso sale de
  `M4RCH_ORGANIZATION` en lugar del mapa fijo de powermeta4.
- «Impersonarse» lee lo que PeopleNet guarda sobre la suplantación: los
  usuarios autorizados de `M4RSC_USERS_TO_IMPERSONATE`, los usuarios de
  depuración de `M4RSC_DEBUG_USERS` y la identidad en curso de
  `M4RSC_USER_IMPERS` con su motivo, todo acotado al usuario de la sesión. Sin
  filas lo dice con claridad. La simulación propia de powermeta4 sobre personas
  de la sociedad activa se conserva como lo que es, un añadido.
- Sigue siendo solo lectura: ocho `SELECT` parametrizados que pasan
  `assertReadOnlySql`, y `N_PASSWORD` no se lee aunque las sentencias de Meta4
  la pidan.

## 2026-11-30 - Galería de imágenes del chat

- Las imágenes se muestran en una fila de miniaturas cuadradas separada del
  compositor, del editor y de la burbuja. El visor muestra la imagen completa
  y permite recorrer los adjuntos del mismo mensaje por botones y teclado.
- La X de cada miniatura aparece al pasar el ratón o al recibir foco y está
  visible en pantallas táctiles. Desde «Editar mensaje», retirar una imagen y
  pulsar «Actualizar» crea una rama que conserva los otros adjuntos.
- Al enviar, la miniatura usa la imagen local hasta guardar el mensaje y
  después se sirve desde la vista autenticada.
- Verificado en Chrome de escritorio y en emulación táctil a 320 px, incluida
  la edición de mensajes y la recuperación de la rama original. Pasaron 134
  pruebas del chat, typecheck, build y `git diff --check`. El lint global
  mantiene problemas de formato en 741 archivos ajenos al cambio.
- Chrome confirmó la vista local durante un guardado demorado y la carga de la
  vista autenticada después de guardar. La suite global pasó con 1.876 pruebas
  en 250 archivos y dos omitidas.

## 2026-11-30 - Imágenes en el chat

- El compositor acepta PNG, JPEG y WebP por clip, arrastre y pegado.
  Permite combinarlos con documentos dentro de los tres adjuntos de 5 MiB y
  muestra una miniatura antes y después de enviar.
- Las imágenes quedan vinculadas a su conversación, se recuperan en la rama
  activa y se borran del almacenamiento local al eliminar el chat. Las copias
  ZIP incluyen los originales con sus mensajes.
- El modelo global usa imágenes en la decisión de herramientas y al redactar.
  Un mismo turno puede combinar visión, documentos, citas de manuales y tarjetas
  de PeopleNet. Se comprobó visión con Function Calling y streaming directos
  en OpenRouter usando una captura ficticia y Nemotron 3.5 Super VL.
- Pasaron 124 pruebas del chat, incluidos el turno mixto con datos ficticios,
  la recuperación desde ZIP y el borrado del original en disco. Typecheck,
  build y `git diff --check` correctos. El lint global detectó formato pendiente
  en 741 archivos ajenos al cambio.
- La suite completa pasó con 1.875 pruebas en 250 archivos y dos omitidas.

## 2026-11-30 - Informes y relación de informes/conceptos en DEBUG

- Acciones → Vistas incorpora Informes (`/tools/views/informes`) y Relación
  de informes/conceptos (`/tools/views/relacion-informes-conceptos`). Ambas
  comparten un selector de informes ficticios que distingue cada registro
  por sociedad, empresa e ID.
- Informes permite editar la ficha y validar su vigencia. La relación permite
  editar los conceptos y heredar los que faltan de otro informe. Guardar
  conserva los cambios en memoria durante la visita. Cambiar informe pide
  confirmación si hay cambios pendientes.
- Flujos verificados en Chromium con DEBUG, teclado, temas claro y oscuro
  y anchos de 320, 390, 768, 1024 y 1440 px. Las pruebas automatizadas
  comprueban el acceso restringido y el reinicio al cambiar de empresa.
- Typecheck, build y revisión del diff correctos. La suite aprobó 1.868
  pruebas y omitió dos. El lint global mantiene nueve avisos y 748 archivos
  con formato pendiente. El código modificado pasa la comprobación dirigida.

## 2026-11-30 - Usuarios de aplicación lee PeopleNet

- Con una sesión Meta4 la vista abre la cuenta real de `M4RSC_APPUSER` en **solo
  lectura**: nombre, vigencia, tipo, rol y sociedad por defecto, correo,
  comentario, alias con su dominio (`M4RSC_USER_ALIAS` y `M4RSC_DOMAINS`) y los
  indicadores y parámetros administrativos de contraseña y acceso. `N_PASSWORD`
  no se lee nunca.
- «Sin alias» solo cuando la lectura devolvió cero filas; si la lectura falla la
  ficha dice que está pendiente, y lo mismo con los indicadores que la columna
  deja vacíos.
- Los indicadores que Meta4 guarda como enumerado (SSO Web, doble factor,
  acceso al portal) muestran su código a la vista —«Sí (3)»— y se declaran
  pendientes de confirmar en lugar de afirmar una equivalencia.
- La maqueta editable con alias, caducidad y validación numérica sigue intacta
  en la sesión DEBUG.

## 2026-11-30 - Mantenimiento de usuarios lee PeopleNet

- Con una sesión Meta4 la vista lista las cuentas de las personas de la sociedad
  activa y abre su ficha en **solo lectura**: bloqueo, nombre de usuario de
  aplicación, vigencia, sociedad por defecto, comentarios de la cuenta y los
  perfiles con su vigencia derivada y sus accesos por sociedad.
- Los perfiles se agrupan por su categoría real en Meta4 (`M4RSC_ROLE_CATEGOR`)
  en lugar de por las dos secciones fijas de la maqueta: no se afirma que un rol
  sea SSE o SSM sin tenerlo confirmado.
- El comentario por perfil se declara pendiente al pie de la ficha:
  `M4RSC_APP_USR_ROLE` no guarda comentario y su origen no está confirmado.
- La maqueta editable, su validación de fechas y su confirmación de descarte
  siguen intactas en la sesión DEBUG.
- `demo-user-picker` pasa a ser `user-picker` y busca sobre una identidad común
  (`identity.ts`), la misma para los datos de ejemplo y para PeopleNet.

## 2026-11-30 - Impersonarse lee personas de PeopleNet

- La vista busca personas reales de la sociedad activa en lugar de las cinco
  ficticias. La sociedad la resuelve el servidor y la búsqueda reutiliza el
  lector de Inicio (`listMeta4Users`) y su filtro, sin tocar `SELECT` nuevos.
- `activateImpersonationAction` vuelve a comprobar en servidor que la matrícula
  sigue siendo de la sociedad activa antes de activar la simulación, tanto en el
  diálogo como al reactivar desde la lista. La sesión y los permisos del operador
  no cambian: la simulación solo afecta a lo que muestra la interfaz.
- Los marcadores de personas reales viven en el proveedor de simulación: duran la
  visita, sobreviven a la navegación y se pierden al recargar o al cambiar de
  empresa. El guardado en SQLite queda solo para la sesión DEBUG, con sus
  personas ficticias y su «Usuario de depuración» intactos.
- Base común para las tres vistas: `src/lib/meta4/app-users` lee las tablas de
  seguridad de Meta4 (`M4RSC_APPUSER`, `M4RSC_APP_USR_ROLE`, `M4RSC_APPROLE`,
  `M4RSC_ROLE_CATEGOR`, `M4RSC_USER_ALIAS`, `M4RSC_DOMAINS`) con
  `runPortalSelect`, solo `SELECT` parametrizados y nunca `N_PASSWORD`. Una
  cuenta pertenece a la sociedad activa cuando su `ID_PERSON` tiene ficha en
  `M4ORO_EMPLEADOS`; `ID_ORGANIZATION_DEF` es un dato de la ficha.

## 2026-11-30 - Cambio de puesto: varias filas con la misma fecha de inicio

- La agrupación de categoría y la equivalencia llevan el puesto en la clave, así
  que pueden tener más de una fila con la misma fecha de inicio. El plan solo
  miraba una, y al volver a un puesto que ya tenía fila ese día el `INSERT`
  chocaba contra la clave primaria. Ahora las mira todas: actualiza la que ya
  tiene la clave de destino —corrigiéndole la vigencia— y borra las demás de esa
  fecha.
- Lo detectó el ensayo, con el error de clave primaria de SQL Server a la vista.

## 2026-11-30 - Cambio de puesto: tramos que se sustituyen y pantalla más corta

- Un tramo que empieza justo en la fecha de corte y cuya clave cambia ya no se
  cierra: se borra y se vuelve a insertar. Cerrarlo dejaba el fin **antes** del
  inicio (un tramo invertido que SQL Server acepta sin rechistar), y es lo que
  explica los registros `D` que Meta4 deja en la auditoría. Pasaba con la
  agrupación de categoría y con la equivalencia, cuya clave lleva el puesto.
- La escritura guarda la fila que lee antes de borrarla: el `INSERT` que la
  sustituye la clona, y dentro de la misma transacción ya no estaba.
- La pantalla deja de pintar la tabla de filas del plan: enseña los cambios
  (valor anterior → valor nuevo) y un resumen con el modo, el rol y cuántas
  filas en cuántas tablas. El detalle solo sale cuando PeopleNet rechaza algo.
- Grabar ya no pide escribir una palabra de confirmación: basta elegir entre
  ensayar y grabar, y lo que decide si se puede escribir sigue siendo
  `META4_JOB_CHANGE_MODE` en el servidor.

## 2026-11-30 - El cambio de puesto ya graba en PeopleNet

- «Grabar en PeopleNet» confirma la transacción y el cambio queda escrito.
  Segunda escritura ERP aprobada por el usuario, después de ver el ensayo
  limpio. Va detrás de `META4_JOB_CHANGE_MODE=directo` —`ensayo` sigue siendo
  el valor por defecto, y entonces la transacción se deshace siempre— y de una
  confirmación que la pantalla pide por escrito.
- Antes de escribir se comprueba la máscara del rol (`M4RDC_SEC_LOBJ`), como
  hace el alta, y el primer fallo en cualquier paso deshace el cambio entero:
  la transacción es única, como en Meta4.
- Probado en PRE con una persona de CYC: 20 operaciones, 0 rechazadas. El rol
  anterior queda cerrado el día antes de la fecha de corte, el rol nuevo
  abierto con el puesto y la categoría nuevos y el nombre `J-<puesto>`, y la
  auditoría con una sola ejecución de `M4RDC_SEQUENCE`: orden 1 tipo `I` para
  el tramo nuevo y orden 2 tipo `U` para el cierre, la misma forma que las
  ejecuciones de Meta4.

## 2026-11-30 - Ensayo del cambio de puesto en PeopleNet, con rollback

- «Ensayar en PeopleNet (sin guardar)» ejecuta de verdad los `INSERT` y
  `UPDATE` del plan dentro de una transacción que **siempre** acaba en
  `ROLLBACK`, y enseña fila a fila lo que PeopleNet aceptó o el error exacto
  que devolvió. Era la forma de comprobar que el cambio funciona sin aprobar la
  escritura: el botón de grabar sigue deshabilitado. Excepción al «solo
  `SELECT`» aprobada por el usuario el 2026-11-30 y limitada al ensayo.
- Cada fila se clona de la fila real de PeopleNet que el plan señala
  (`operation.source`) y solo se le cambian el rol, la vigencia y las columnas
  del cambio, como hace `SAVE_HIRE` al copiar los datos del rol. El nombre del
  rol va a todas las columnas `SCO_N_ROLE*` y `ID_SECUSER`/`ID_APPROLE` se
  sellan con el usuario de `M4RSC_APPUSER` y el rol de su conexión, igual que
  en el alta.
- La auditoría se midió en la base antes de reproducirla: solo tienen filas
  `AUC_H_HR_JOB`, `AUC_H_HR_WUNIT` y `AUC_H_HR_WLOCATION` —`AUC_HR_ROLE` y
  `AUC_H_CENT_COS` están vacías—, con un `ID_EXECUTION` por operación
  compartido entre tablas, `ID_ORDER` 1..n por tabla e `ID_TYPE` `I` para el
  tramo nuevo y `U` para el cierre.
- Contraste en PRE con una persona de CYC: 20 operaciones ejecutadas, 0
  rechazadas, y tras el `ROLLBACK` la persona conserva su único rol, sus tramos
  y la auditoría el mismo recuento.

## 2026-11-30 - El cambio de puesto escribe una fila por tramo

- El plan agrupaba por dato y no por tabla, así que `M4SCO_H_HR_WLOC` salía dos
  veces —ubicación y centro de trabajo funcional— con la misma fecha de inicio:
  dos `INSERT` que habrían chocado contra la clave. Ahora los datos que
  comparten tabla son un solo tramo con todas sus columnas, y cambiar uno
  conserva el valor del otro.
- Queda documentado por qué un rol nuevo copia también los tramos que no
  cambian: el rol nuevo tiene su propia clave y sin esas filas se quedaría sin
  centro de coste, estructura ni el resto de datos del rol. En una
  actualización del rol solo se tocan los datos que cambian.
- El aviso del bloqueo de nómina deja de ser incondicional. `SRCO_VAL_PAYROLL_LOCK`
  no cambia ningún valor: solo impide grabar si la fecha de corte no supera la
  fecha de bloqueo, y ese control depende del parámetro de aplicación
  `CONFIGURATION / SCO_PAYROLL / SCO_MNG_LOCKED_PAYS`, que cuando no existe
  vale `0` para el LN4 y deja la validación en `M4_SUCCESS` siempre. Ahora se
  lee ese parámetro (`payroll-lock.ts`) y solo se avisa si está activado; en la
  instalación actual la sección no existe, así que el plan ya no arrastra un
  aviso que no aplica.
## 2026-11-30 - Vista de usuarios de aplicación

- Acciones → Vistas incorpora Usuarios de aplicación después de
  Mantenimiento de usuarios, en `/tools/views/usuarios-de-aplicacion`.
  Ambas vistas comparten el listado de personas y su búsqueda.
- La ficha de ejemplo identifica la cuenta y la persona y permite editar
  la vigencia, el correo de autenticación, los valores por defecto, el
  alias y los parámetros de contraseña y acceso. Guardar valida fechas y
  números. Los valores de caducidad se guardan vacíos si se desactiva la
  expiración.
- Guardar conserva la ficha en memoria durante la visita. Cambiar persona
  confirma el descarte de un borrador. Salir, recargar o cambiar de empresa
  restaura los ejemplos.
- Verificado en el navegador integrado con sesión DEBUG, teclado, temas
  claro y oscuro y anchos de 320, 390, 768, 1024 y 1440 px. Pasaron typecheck,
  build y revisión del diff. La suite aprobó 1.859 pruebas y omitió dos.
  El lint global conserva los 748 avisos de formato.

## 2026-11-30 - Vista de mantenimiento de usuarios

- Acciones → Vistas incorpora Mantenimiento de usuarios con un listado
  buscable y una ficha editable de usuarios ficticios. Información avanzada
  reúne nombre de aplicación, vigencia y sociedad por defecto.
- SSE/SSM tienen periodos propios, con validación de solapamientos. Los
  perfiles activos admiten comentarios y acceso por sociedad con fechas.
  La selección de perfiles abarca RRHH y Administración y la ficha admite
  un único perfil por defecto.
- Aceptar en los diálogos aplica cambios al borrador. Guardar actualiza la
  ficha en memoria durante la visita. Salir, recargar o cambiar de empresa
  vuelve a los datos de ejemplo.
- Verificado en Chrome con teclado, temas claro y oscuro, escritorio y
  anchos de 320, 360 y 768 px. Una prueba de pantalla cubre la separación
  entre empresas.
- Typecheck, build y revisión del diff correctos. La suite aprobó 1.848
  pruebas y omitió dos. El lint global sigue fallando por formato
  preexistente en 748 archivos.

## 2026-11-30 - Vista local de impersonación

- Acciones incorpora Vistas después de Procesos. Impersonarse abre un listado
  de personas guardadas y un diálogo con usuario de depuración ficticio y
  búsqueda de la persona por nombre o código.
- El marcador de Guardar impersonación empieza marcado y se aplica al pulsar
  Ejecutar. Si se desmarca, la persona queda activa en la cabecera y se quita
  de la lista de guardados si ya figuraba en ella. Volver a mi usuario termina
  la simulación. Cerrar el diálogo descarta la elección del marcador.
- SQLite conserva los identificadores ficticios por cuenta y empresa.
  Recargar termina la simulación y conserva la lista.
- Comprobado en Chrome con sesión de desarrollo, teclado, vista móvil y
  regreso desde el chat. Pasaron el typecheck, el build y 1.841 pruebas,
  con dos omitidas. El lint general conserva los 748 avisos de formato.

## 2026-11-30 - Validación para sincronizar las ramas

- La prueba del formulario de alta ya incluye el catálogo `changeReason`,
  exigido por el tipo compartido con el plan de cambio de puesto.
- `main` y `davidev` admiten un avance directo desde `salvadev`. Se verificó
  el ZIP del RAG en GitHub contra el puntero Git LFS.
- Pasaron `npm run typecheck`, `npm run build` y `git diff --check`.
  `npm test` completó 1.838 pruebas aprobadas y dos omitidas en 240 archivos.
  `npm run lint` sigue señalando problemas de formato en 748 archivos.

## 2026-11-30 - Paquete del RAG en Git LFS

- El ZIP del índice validado se distribuye mediante Git LFS en
  `data/powermeta4-rag.zip`. Se importa con `npm run kb:import -- data/powermeta4-rag.zip`
  y se activa al terminar.
- Comprobados el SHA-256 del objeto LFS y la importación en una raíz vacía.
  El estado activo mostró 439 PDF y 24.150 fragmentos.
- Pasó `npm run build`. `npm run lint` señaló formato pendiente en 748 archivos
  y `npm run typecheck` detectó que faltaba `changeReason` en pruebas del alta.

## 2026-11-28 - El texto del chat deja de contradecir a sus tarjetas

- La respuesta afirmaba que no había importes mientras la tarjeta los estaba
  mostrando, porque el modelo no había pedido métricas para esa lectura. El
  payload distingue ahora «no se pidieron importes» de «no hay datos»: con
  registros a la vista solo puede remitir a la tarjeta, y solo afirma ausencia
  cuando el total es cero.
- «Consulta de PeopleNet» dejaba de respuesta un rótulo sin sentido cuando el
  modelo no llegaba a redactar y resolvía la consulta local. Ahora dice que la
  consulta se ha ejecutado y dónde está el resultado.
- Las cifras se escriben en formato español, como la tarjeta, en vez de en
  notación cruda.
- Una lectura sin resultados deja de publicar tarjeta si otra del mismo turno
  sí respondió, y `presentar_resultados` pide al modelo que no incluya tanteos
  intermedios, subconjuntos de una lectura más amplia ni referencias de turnos
  anteriores ajenas a la pregunta.

## 2026-11-28 - La matrícula del chat deja de depender de la etiqueta del modelo

- Una consulta de proyecciones por matrícula fallaba con «No se ha encontrado
  a esa persona en el listado de la sociedad activa» según cómo se escribiera
  la pregunta, mientras la misma matrícula funcionaba en la pantalla. El
  modelo etiquetaba unas veces la matrícula como nombre y otras como
  identificador, y cada etiqueta buscaba en un campo distinto. Ahora se
  prueban ambas lecturas sobre el mismo directorio de la sociedad, que sigue
  siendo el único alcance permitido. La búsqueda parcial sigue reservada a los
  nombres.
- La tarjeta de proyecciones y la de certificado enlazan a su pantalla con
  `?employee=`, de modo que el enlace abre la ficha de esa persona y permite
  descargar el informe en lugar de dejar la pantalla vacía.

## 2026-11-28 - El chat no calcula por su cuenta

- La respuesta escribía la clase de columna como si fuera una moneda. Los
  lectores sustituyen `unit` por la moneda cuando la lectura tiene una sola;
  cuando queda la clase genérica, ya no viaja al modelo, que da la cifra sin
  unidad en vez de suponerla.
- Una lectura parcial no entregaba ningún importe, aunque sus filas fueran
  válidas. Ahora los entrega y el estado sigue visible para que la respuesta
  avise de lo que falta.

- Una comparación con varias filas por lado se rechazaba en servidor y el
  modelo rellenaba el hueco restando él mismo los importes, con dos tarjetas
  vacías debajo afirmando lo contrario. El cálculo rechazado viaja ahora con
  su motivo y la salida posible, y las instrucciones de la redacción prohíben
  cualquier aritmética propia, por trivial que sea.
- `analizar_resultados` explica cómo deshacer la ambigüedad: acotar el
  `period` de cada lado al día concreto, o sumar un lado y usar la referencia
  resultante como operando.
- Un análisis sin resultado deja de publicar tarjeta: solo mostraría «Sin
  registros» junto a un texto que ya explica el rechazo.
- El payload del análisis lleva los periodos comparados, para que la respuesta
  diga entre qué fechas calcula sin deducirlo.
- `npm run chat:evaluate` imprime el contenido de cada tarjeta, que es lo que
  permitió ver que las tarjetas vacías y el número del texto se contradecían.
- Comprobado contra PeopleNet real con una persona con tres recibos en el
  rango: la diferencia la calcula el servidor, la respuesta nombra las dos
  fechas comparadas y solo se publica la tarjeta del análisis con resultado.
  173 pruebas en 21 archivos y typecheck limpio.

## 2026-11-27 - Cambiar puesto o categoría: el movimiento de Meta4, sin grabar

- Nueva acción «Cambiar puesto o categoría» en Usuarios
  (`/tools/users/cambio-puesto`). Reproduce el tipo de modificación del
  empleado `02` «Cambio de puesto/posición» de PeopleNet, que no es un campo
  editable: `SRSP_PA_MODIFICATION` reutiliza el asistente del alta
  `SRCO_PA_MN_HIRE` y graba con `SAVE_HIRE`.
- La fecha de corte decide, como en el LN4 `SRCO_PM_VAL_NEW_ROLE_JOB_POS`: si
  no coincide con el inicio del rol se crea un rol nuevo y se cierra el
  anterior el día antes; si coincide se actualiza el rol. El periodo nunca se
  crea.
- Puesto, categoría, unidad organizativa, ubicación, centro funcional,
  estructura y Atradius son tramos del mismo rol y se preparan juntos. El
  puesto arrastra la agrupación de categoría (`CALCULA_VACIOS`, reutilizada del
  alta) y, donde existe, la equivalencia categoría/puesto; al cambiar una
  columna de la clave el tramo se cierra y se abre otro en lugar de
  actualizarse.
- La pantalla muestra la situación actual leída de PeopleNet, el cambio y el
  plan de grabación fila a fila (tabla, operación, tramo y columnas) con su
  auditoría. **No graba**: el envío está deshabilitado, porque la única
  escritura ERP aprobada sigue siendo el alta de personas.
- Avisa de lo que Meta4 comprueba y powermeta4 todavía no: el bloqueo de
  nómina (`SRCO_PM_PAYROLL_LOCK`), los tramos posteriores a la fecha de corte
  y la falta de motivo del cambio.
- Catálogo nuevo `changeReason` (`M4SCO_X_JOB_CHG_RE`, organización `0000`),
  que es el mismo motivo para el rol, la unidad organizativa y la categoría.
- `docs/cambio-puesto-categoria-peoplenet.md` recoge la cadena de categorías,
  el LN4 traducido, las tablas con sus columnas de vigencia y lo que falta para
  poder grabar.

## 2026-11-27 - El modelo decide entre manuales y acciones en el chat

- `consultar_manual` entra en el registro de Function Calling. El modelo puede
  pedir pasajes de los manuales, leer PeopleNet o ambas cosas en el mismo
  turno, que es lo que permite explicar un importe con la documentación
  detrás.
- `POST /api/chat/run` deja de decidir el turno con expresiones regulares.
  `detectPeopleNetTurn` solo gobierna cuando no hay herramientas con las que
  preguntar al modelo, y conserva la consulta local si el modelo las ignora;
  sus aclaraciones ya no se imponen a un planificador que decidió conversar.
- La pregunta en curso viaja siempre con la redacción. Antes quedaba fuera del
  historial cuando el lenguaje local la consideraba operativa, y el camino
  general llegaba a enviar solo las instrucciones del sistema: el proveedor
  devolvía una respuesta vacía y el turno terminaba en
  `CHAT_INVALID_RESPONSE`.
- Una segunda pasada en streaming redacta las respuestas con datos o pasajes.
  El modelo escribe los importes que el servidor ya le había entregado —las
  métricas pedidas de una lectura de una sola persona y el valor de un
  análisis— en lugar del texto fijo anterior. Identidades, tablas completas y
  enlaces siguen solo en la tarjeta. Si la redacción falla, el mensaje conserva
  el texto del servidor.
- El turno se abstiene cuando el modelo consulta los manuales y no obtiene
  ningún pasaje, en vez de completar con conocimiento propio. El corte
  estricto por citas se limita a los turnos puramente documentales: uno con
  datos o adjuntos ya no se trunca por falta de marcas.
- Las tarjetas del turno recién terminado se abren todas, escalonadas, con el
  recuento de registros en la cabecera y los resultados calculados
  destacados.
- `npm run chat:evaluate` ejecuta ramas completas contra el servidor de
  desarrollo y el modelo real, e imprime el enrutado y la respuesta de cada
  turno. Adopta la sesión abierta sin cerrarla y admite el acceso DEBUG.
- Comprobado: `npm run typecheck`, 173 pruebas en 21 archivos de chat,
  conocimiento y componentes. El `oxfmt --check` de `npm run lint` sigue
  fallando en masa por la ausencia de configuración, como ya constaba.
- Pendiente: el índice de manuales no está publicado en este entorno. La
  ingesta léxica dejó 439 documentos y 24.305 pasajes como candidato, pero las
  consultas exigen `documents.approved = 1` y la publicación exige embeddings
  y cero páginas en revisión. Pendiente también la verificación con una sesión
  Meta4 real.

## 2026-11-27 - Verificación de la sincronización de ramas

- Confirmado que `davidev` en `f8d50455` contiene los historiales de
  `salvadev` y `main` en `3fa77880`. La simulación de Git aceptó el avance
  directo de las referencias remotas en una operación atómica.
- Pasaron la comprobación de tipos, el build de producción, `git diff --check`
  y 1.809 pruebas en 237 archivos, con dos omisiones. El lint previo al
  cambio documental registró nueve avisos y falló en el chequeo de formato
  de 721 archivos.

## 2026-11-26 - Fecha del análisis de Desglose Retributivo

- La cabecera del análisis activo muestra la fecha y la hora en una sola línea.

## 2026-11-26 - Acciones del historial de Desglose Retributivo

- El menú para exportar o eliminar se sitúa a la derecha y centrado
  verticalmente en cada fila. Verificado en Chromium a 1.440 y 390 px con
  apertura por teclado, descarga y confirmación de borrado.
- Typecheck y build correctos. La suite completa pasó 1.804 pruebas, omitió
  dos y registró cinco timeouts en la auditoría del portal. Las 58 pruebas
  dirigidas del Desglose y de los tres archivos de auditoría pasaron.

## 2026-11-26 - Historial vacío de Desglose Retributivo

- Aplicada la migración 013 en la base habitual tras verificar su copia
  SQLite. La base conserva los recuentos de empresas, conversaciones,
  mensajes y adjuntos.
- Resumen muestra el formulario cuando el historial está vacío. Los fallos
  de carga se muestran en Historial con reintento. Si falta la migración,
  el servidor indica que la base local debe actualizarse.
- Prueba de extremo a extremo en Chromium con DEBUG en `localhost:3000`.
  IBER 2025 produjo 70 registros, 88 conceptos y 79 grupos. Se comprobaron
  la recarga, las siete descargas, 41.712 valores y el borrado del único
  análisis de prueba. Un 503 simulado verificó el aviso y su reintento.
- Suite completa con 237 archivos, 1.809 pruebas aprobadas y dos omitidas.
  Typecheck, build, formato del código tocado y `git diff --check`
  correctos. El lint global mantiene los fallos de formato existentes.

## 2026-11-26 - Interfaz e historial de Desglose Retributivo

- El Desglose reutiliza la carga y las superficies del Registro Retributivo.
  Los cinco Excel se seleccionan o arrastran juntos. Historial comparte la
  navegación con Resumen y Agrupaciones.
- La migración 013 guarda cada análisis en SQLite por workspace. Permite
  reabrirlo, repetir las siete descargas y eliminarlo con confirmación.
  Los Excel generados incluyen Empleados y forman parte de las copias
  locales. Los originales se procesan en memoria.
- Verificada la restauración de análisis y los cinco libros generados.
  Las copias de los esquemas 11 y 12 se actualizan durante la restauración.
- En Chromium con DEBUG se verificaron la reapertura, el teclado, la
  vista a 390 px, el borrado y las siete descargas. Los 41.712 valores
  coinciden entre el consolidado de seis hojas, los individuales y
  la vista previa de IBER 2025.
- Suite completa con 237 archivos, 1.805 pruebas aprobadas y dos omitidas.
  Typecheck, build, formato del TypeScript cambiado y `git diff --check`
  correctos. El lint global sigue fallando por formato en 690 archivos.

## 2026-11-26 - Resultados de Desglose Retributivo

- Desglose Retributivo muestra el resumen y las seis métricas de cada
  agrupación. Permite elegir el concepto y buscar grupos por código o nombre.
- El menú de exportación descarga un Excel de seis hojas, un Excel por
  agrupación o el ZIP con los cinco individuales.
- Comprobadas las siete descargas y los filtros en Chromium con DEBUG.
  Excel abrió el consolidado de seis hojas y los 41.712 valores del
  desglose coincidieron con la referencia de 2025.
- Suite completa en `davidev` con 237 archivos, 1.802 pruebas aprobadas y
  dos omitidas. Typecheck, build, formato del código del desglose y
  `git diff --check` correctos. El lint global señaló nueve avisos y
  falló en la comprobación de formato de 690 archivos.
- Los cinco originales privados siguen en la carpeta local ignorada por
  Git. El índice no contiene ninguno.

## 2026-11-26 - Acceso a Desglose Retributivo

- El formulario y la descarga funcionan con cualquier sesión válida,
  incluido DEBUG. Los mensajes de la herramienta indican cómo revisar
  los archivos en caso de error.
- Comprobado en Chromium el acceso desde Herramientas en DEBUG y la
  descarga del ZIP con los cinco libros de prueba.
- Suite completa con 1.794 pruebas aprobadas y dos omitidas. Typecheck y
  build correctos. El formato global conserva los fallos existentes.

## 2026-11-26 - Desglose Retributivo

- Nueva herramienta de la barra lateral para IBER. Genera un ZIP con cinco
  Excel a partir de los libros individuales de PeopleNet del mismo periodo.
  Comprueba la sesión, la sociedad y la coincidencia de Empleados.
- Completa media, mediana y diferencias por sexo y concepto en las cinco
  agrupaciones. Conserva Empleados y el resumen de cada libro mediante
  edición OOXML en memoria. Los originales de prueba quedan fuera de Git.
- Contraste de 41.712 resultados con la entrega de IBER 2025, conservación
  del resumen y apertura correcta de los cinco libros en Excel 16.0.
- Suite completa con 1.791 pruebas aprobadas y dos omitidas. Typecheck,
  build y formato del código nuevo correctos. El chequeo global de formato
  continúa fallando por formato previo y finales de línea en Windows.

## 2026-11-26 - Diferencias del Registro Retributivo

- El detalle de Personas deja la conclusión económica en el aviso y explica
  bajo el desglose la compensación cuantificada entre bloques. Cada concepto
  desplegado explica su importe si figura en una sola fuente. Se retiran la
  columna «Causa probable», «Qué revisar» y el borde exterior del acordeón.
  La exportación deja en blanco las causas y observaciones sin evidencia.
- Los conceptos pendientes muestran el importe de los recibos de la persona.
  El histórico previo muestra un aviso cuando había pendientes. Cuadre Reg.
  usa la tolerancia del análisis en los bloques y el total.
- Contraste con los archivos IBER de 2025. Se leyeron 953 recibos de 21 PDF,
  70 personas del Registro y cinco hojas agrupadas. Con teletrabajo
  desactivado se reprodujeron 2.574,47 EUR de diferencia y se verificó el
  detalle de la gratificación de 3.000 EUR en el Excel exportado.
- Suite completa con 1.784 pruebas aprobadas y dos omitidas. Typecheck y
  build correctos. El chequeo global de formato de lint sigue fallando.
- Revisión en Chromium a 1.440 y 375 px con teclado. Las cuatro columnas
  del desglose caben en ambos tamaños.

## 2026-11-25 - El perfil del usuario se lee de PeopleNet, sin SOAP

- Retirado el servicio SOAP `CSP_CONSULTA_ORO_INTRAN_NEW`: el perfil y las
  sociedades del usuario los lee `lookupMeta4SocietyProfilesFromDatabase`
  (`src/lib/peoplenet/user-profile.ts`) con `SELECT`. La matrícula sale de
  `M4RSC_APPUSER.ID_APP_USER` (`SOFIA.ELICES` → 1683) o de `CLAVE_SELF` si no
  hay usuario de aplicación; las fichas, de `M4ORO_EMPLEADOS` reutilizando
  `EMPLOYEE_FIELD_COLUMNS` y `mapEmployeeFields`; el centro de coste, de
  `M4SSP_H_HR_CTO_COS` con el nombre de `M4SSP_CENTR_COSTO` (la clave del
  histórico es compuesta, `006002|110000`, y el catálogo guarda el último
  segmento). Una sociedad con más de una ficha se descarta.
- El perfil por SQL tiene los mismos 61 campos que devolvía el servicio, con
  las columnas nulas vacías como él y las fechas en ISO; quedan fuera las 11
  columnas de ORO que no traía y los dos `m4AutoGenerated*`, que nadie usa.
  Contrastado campo a campo con el perfil SOAP guardado: 58 iguales, el centro
  de coste reproducido y solo `id_Responsable` distinto porque el servicio
  quitaba los ceros a la izquierda (se conserva el valor de la base, que es el
  que usan las consultas; nadie lee ese campo del perfil).
- `/services/Login` sigue siendo el único SOAP: comprueba la contraseña, que
  está cifrada por Meta4 en `M4RSC_APPUSER.N_PASSWORD` (varchar(128)) y no se
  puede validar con `SELECT`. El login pasa a exigir la conexión de lectura a
  PeopleNet y, sin ella, responde `META4_PROFILE_LOOKUP_FAILED` con el motivo.
- Eliminados `user-profile-lookup.ts`, `user-profile-soap.ts` y sus tests,
  `META4_SERVICE.profile` y `createCookieSoapPoster`/`Meta4SoapPoster`, que
  quedaban huérfanos. `extractDisplayName` se mueve a `user-profile-display.ts`.
  Seis tests nuevos del perfil por SQL.
- Verificado en la prenómina real: `SOFIA.ELICES`, `selicesm` y `SELICESM01`
  resuelven 1683/CYC con 61 campos; un usuario inexistente no devuelve
  sociedades. Login completo sobre una base SQLite aislada (sustituyendo solo
  el SOAP de Login): sociedad CYC, perfil guardado y empresa creada; con ese
  perfil la identidad del portal resuelve 1683/`selicesm` y el contraste con
  ORO es correcto.
- Suite completa: 1704 aprobadas, 36 omitidas y un timeout que no era un fallo
  real («does not hardcode a Meta4 host in production source» recorre todo
  `src`: 30 s de margen y pasa en 1,2 s aislado).
- `npm run typecheck`, `npm run build`, `npx oxlint` y `oxfmt` correctos. Los
  seis tests del perfil por SQL pasan. Vitest no estaba roto: falla con
  «failed to find the runner» cuando el directorio de trabajo llega con la
  unidad en minúscula (`c:\Users\…`, como lo deja `cd /c/Users/...`); desde
  `C:/Users/...` arranca con normalidad.

## 2026-11-25 - Identidad del portal con el autoservicio del perfil

- Arreglado el informe de proyecciones (y el resto del portal) con sesiones
  cuyo usuario de aplicación no es su `clave_Self` del autoservicio. Con
  `SOFIA.ELICES` el perfil de `CSP_CONSULTA_ORO_INTRAN_NEW` devuelve
  `clave_Self = selicesm` y matrícula 1683, así que `evaluateProfileIdentity`
  la rechazaba («no-coherent-record»), `getPortalContext` dejaba la identidad
  sin resolver y `/tools/reports/proyecciones?employee=1013` solo pintaba
  «Proyecciones pendientes de conexión» (P03) sin leer nada.
- `evaluateProfileIdentity` prefiere la ficha cuyo `clave_Self` coincide con el
  usuario y, cuando ninguna coincide, acepta la única ficha del perfil; sigue
  rechazando varias matrículas o dos claves para la misma matrícula. Devuelve
  la `clave_Self` resuelta y `crossCheckIdentity` la contrasta con
  `M4ORO_EMPLEADOS` en lugar del usuario de la sesión (1683/`selicesm` coincide
  en ORO). Dos tests nuevos (`identity-core`, `context`).
- Comprobado contra la prenómina real: la matrícula 1013 (CYC) tiene cabecera
  de 2026 con periodo 1, 38 conceptos e histórico 2015-2025, y el informe se
  construye con 12 secciones y 15 pagas. Solo lecturas `SELECT`.
- `npm run typecheck`, `npm run build`, `npx oxlint src/lib/portal`, `oxfmt` de
  los archivos tocados, `git diff --check` y `git status --short` correctos.
  La lógica de identidad se verificó también con un script tsx desechable. El
  primer intento de `npm test` falló por el directorio de trabajo en minúscula
  (ver la entrada anterior), no por la instalación.
## 2026-11-25 - Function Calling de PeopleNet

- El chat incorpora las siete lecturas de PeopleNet de Inicio con un registro
  validado en servidor, llamadas encadenadas y cálculos sobre referencias de
  la rama. Las tarjetas muestran tablas, cálculos y documentos disponibles.
- Function Calling usa las tres variables globales de IA del chat. El
  proveedor configurado recibe métricas minimizadas. La ruta local sigue
  disponible si el proveedor rechaza o ignora las herramientas. Las recetas
  de consulta se cifran con DPAPI CurrentUser, y las filas e importes
  devueltos permanecen en memoria.
- Pasaron 98 pruebas dirigidas, typecheck, build y formato del TypeScript
  modificado. La verificación real de PeopleNet, DPAPI y del protocolo del
  proveedor queda pendiente en la VM.

## 2026-11-25 - Integración del alta directa y el chat

- El alta directa de `salvadev` y el asistente de `davidev` comparten una
  revisión que conserva el historial de las tres ramas.
- La verificación de la pull request descarga el diccionario Git LFS y revisa
  el formato de los módulos del alta directa.
- La importación en una raíz vacía conservó la huella SHA-256 del índice
  aceptado y recuperó 440 documentos y 24.150 fragmentos. El chat por HTTP
  respondió al saludo y a la pregunta de identidad sin manuales. La pregunta
  de amortización devolvió una cita válida y el PDF autenticado. Se usó un
  proveedor local de prueba porque Gemini devolvió errores de capacidad.
- La plantilla de entorno conserva la conexión de escritura del alta y la
  configuración de IA del chat. Se retiró el ejemplo comentado de credenciales.
- En aislamiento pasaron 1.737 pruebas con 38 omitidas, además de
  `npm run setup`, typecheck y build. Las pruebas del alta ejecutaron el
  formulario y la lógica de escritura con dobles de prueba. Con los archivos
  locales pasaron las 36 pruebas restantes y quedaron las dos omisiones
  preexistentes. El lint global señala formato pendiente. La comprobación
  de formato de los 15 archivos del alta seleccionados por CI pasó con LF.

## 2026-11-25 - Bloques de código del chat

- La cabecera y el bloque Markdown comparten contorno y fondo. Verificada
  su unión en Chrome en escritorio y móvil, también dentro de listas.
- Las tabulaciones y las líneas vacías del bloque se dibujan sobre un fondo
  continuo. El resaltado con fondo se aplica al código dentro de un párrafo.

## 2026-11-25 - Enrutamiento del chat general y documental

- El asistente se identifica como parte de PowerMeta4 en ambos modos. Las
  preguntas por su identidad se resuelven como conversación general.
- Los saludos, la redacción y las preguntas ajenas a PeopleNet usan el chat
  general y su historial. La recuperación de manuales se limita a preguntas
  documentales y seguimientos del mismo tema. Las lecturas operativas
  conservan su ruta local.
- Las respuestas de procedimientos priorizan los pasos y las etiquetas de
  pantalla. Las referencias sustentan los detalles y el asistente corrige
  premisas que contradicen las fuentes.
- Los archivos adjuntos quedan como datos de referencia de los turnos que
  los utilizan. Su contenido carece de autoridad sobre las instrucciones.
- La prueba HTTP con Gemini pasó 16 casos en dos tandas en la instalación
  habitual. Incluyó saludos con la respuesta anterior sobre correo en el
  historial, el alta y su seguimiento con citas, un cambio de tema, SAML,
  redacción y la abstención ante datos reales.
- La suite completa pasó 1.776 pruebas con dos omitidas. La suite unitaria
  final pasó 1.481 pruebas y dos omitidas. Typecheck, build y diff correctos.
  El lint conserva el mismo conjunto de 673 archivos con formato pendiente.

## 2026-11-25 - Publicación del RAG reconstruido

- Las consultas documentales respetan las referencias a manuales y versiones.
  Las citas agrupadas conservan las fuentes que corresponden al texto y la
  recuperación reconoce variantes con pronombres enclíticos.
- Gemini obtuvo 19/20 en la muestra independiente de aceptación, con 14/15
  respuestas documentales fundamentadas y 5/5 abstenciones. El índice
  publicado tiene SHA-256
  `57de8f019d194db7617697531886437fe9dee2f1c41974bf4c211f567835c046`.
- Fijado el ZIP completo con esa huella. La importación en una raíz vacía
  recuperó 439 PDF, el catálogo local y 24.150 fragmentos. La recuperación
  local con vectores de consulta en caché obtuvo 148 ms p50 y 166 ms p95.
  Por HTTP, la respuesta completa tardó 2,88 s p50 y 27,53 s p95.
- Cambiados juntos la base local reconciliada y el puntero del RAG. Se
  conservan los datos ajenos al chat y 74 referencias a fuentes históricas.
  Cero conversaciones, mensajes y adjuntos en la base activa. Se verificaron
  el chat autenticado y la descarga de fuentes nuevas e históricas tanto
  en aislamiento como en la instalación habitual.
- La copia de reversión conserva los 19 chats, 65 mensajes, siete adjuntos
  y el índice anterior. Su retirada definitiva queda pendiente de la
  aprobación del usuario.
- Pasaron 1.765 pruebas con dos omisiones, typecheck, build, validación SQLite
  y `git diff --check`. El lint sigue señalando los mismos 673 archivos de
  formato que en la revisión previa.

## 2026-11-25 - Ingesta RAG completa y evaluación de aceptación

- Ingesta completada en la generación existente. Cero pendientes y 24.150
  fragmentos en total, con 24.057 vectorizados y 83 de búsqueda local tras
  rechazo del proveedor.
- La prueba HTTP de la copia sellada obtuvo 15/20, con 11/15 documentales y
  4/5 abstenciones. Tres turnos se dirigieron a consultas operativas,
  uno quedó sin fuentes utilizables y otro presentó como automática una
  acción sugerida. Esa ejecución quedó por debajo del umbral de aceptación.
- Recuperación híbrida aislada con caché p50 113 ms y p95 200 ms (17 casos).
  En HTTP, primer texto p50 1,93 s y p95 26,32 s, respuesta completa
  p50 2,50 s y p95 27,89 s (20 casos).
- Typecheck y 40 pruebas dirigidas correctas. Git se revisó en `davidev`.

## 2026-11-24 - Generación candidata del nuevo RAG

- Índice independiente desde la biblioteca de manuales. Reconciliados
  439 PDF, el catálogo Markdown, 13.598 páginas físicas y 24.150 fragmentos.
  La revisión visual recuperó contenido de 67 figuras sin texto indexable.
- Recuperación híbrida con búsqueda vectorial en worker, coincidencias
  exactas, citas por página y respuestas que indican insuficiencia de datos.
  Las consultas explícitamente documentales se distinguen de las lecturas
  operativas de PeopleNet.
- Exportación e importación independientes con comprobación de huellas,
  integridad de SQLite y conservación de los PDF y vectores.
- El candidato parcial obtuvo 37/40 en una evaluación iterativa con Gemini
  mediante el chat autenticado, con 28 respuestas documentales correctas
  y nueve casos de insuficiencia reconocidos. La mediana de recuperación
  local fue 86 ms y la de respuesta completa por HTTP, 9,56 s.
- Suite completa con 1.757 aprobadas y dos omitidas. Pasaron las 27 pruebas
  dirigidas finales, typecheck, build y `git diff --check`. El lint global
  mantiene 673 archivos de formato pendiente.
- La ingesta recorre las cinco credenciales en orden cuando se agota la cuota
  diaria de cada una. La ingesta comprobó los cambios reales de la primera
  a la segunda, de la segunda a la tercera y de la tercera a la cuarta.
  Las pruebas verificaron el recorrido hasta la quinta y el tratamiento de
  los límites temporales y rechazos de contenido.
- El OCR de celdas mal codificadas recuperó texto en diez páginas del manual
  de configuración de Préstamos en una extracción local de prueba. Se
  preparó una muestra de aceptación independiente de 40 casos. La publicación
  y la retirada del índice anterior esperan la validación completa.
- La suite de la revisión de rotación obtuvo 1.760 pruebas aprobadas y dos
  omitidas. Tras la corrección OCR pasaron siete pruebas dirigidas, typecheck
  y build. El lint global mantiene los 673 archivos con formato pendiente.
- La aceptación HTTP comprueba la huella del SQLite autónomo antes y después
  de la evaluación. Publicación y ZIP verifican y conservan esa huella.
- Ensayadas la copia y restauración de la instalación habitual en una raíz
  aislada. La restauración recuperó 19 chats, 65 mensajes y 7 adjuntos. La
  base preparada para el cambio se validó con historial vacío y los datos
  ajenos al chat cotejados. La migración 012 conserva los PDF citables al
  restaurar una copia compatible de esquema 11.
- Aplicada la reparación OCR de Préstamos en el candidato. El índice
  contiene 738 páginas con OCR o mixtas y 24.150 fragmentos. Quedan
  217 fragmentos elegibles por vectorizar tras la reparación. El cambio
  de la instalación depende de la evaluación de la generación completa.
- La preparación pasó 1.763 pruebas (dos omitidas), typecheck, build
  y `git diff --check`. El lint global señaló los mismos 673 archivos
  de formato que la ejecución previa.
- Antes de iniciar la evaluación pendiente, se fijó un subconjunto de 20
  casos independientes. La aceptación requiere 14 respuestas documentales
  correctas y fundamentadas de 15 y 5 abstenciones de 5. La evaluación
  espera a que la ingesta esté completa.

## 2026-11-24 - Alta directa en las tablas de PeopleNet

- Persona 1830 abierta y editada en Meta4 (prenómina): la aplicación la muestra
  y guarda cambios sin refrescar su caché. Queda confirmado que el alta directa
  produce una persona válida para la lógica de Meta4, no solo para la base.
- Documentado que el alta no crea usuario de aplicación (`SAVE_HIRE` no escribe
  tablas `M4RSC_*`) y que su contraseña no viene de LDAP: se pone a mano con la
  política de `USER_CREATION`. Se deja así.
- Retirada la carga masiva por Excel del alta (ese Excel ya no se usa):
  «Descargar plantilla» y «Cargar Excel» del formulario, `bulk-template.ts`,
  `bulk-import.ts`, `bulk-places.ts`, `bulk-controls.tsx`, `bulk-columns.ts`,
  `draftFromBulkValues` y las rutas `/api/hire/bulk-template` y
  `/api/hire/bulk-import`, con sus tests. `/api/hire/places` se mantiene: lo usa
  la búsqueda de población del formulario.
- Retirada la importación del Excel por SOAP (`SRTC_LAUNCH_IMPORT`): el alta
  graba solo en las tablas de PeopleNet. `launchMeta4Hire` valida catálogos,
  reglas y documentos y llama al alta directa, en serie. Eliminados la edición
  con Excel COM, la escritura en `META4_HIRE_FILE_PATH`, la espera del
  planificador, la lectura del log de importación y sus tests; fuera también
  `META4_SERVICE.hire` y el proyecto `excel-native` de Vitest. La plantilla
  `Hire_1_PERSONA.xls`, `mapping.ts` y `cells.ts` se quedan: los usan el
  generador del modelo y la carga masiva. El resultado ya no lleva fichero:
  «Alta de N personas completada en PeopleNet (IDs …)» y los avisos de Meta4.
  `META4_HIRE_MODE=plan` sigue simulando sin grabar.
- Primera alta real en prenómina: persona 1829 (datos de prueba).
  - Grabada en las 34 tablas del plan y en las 4 de auditoría, con 2 correos
    y 2 teléfonos.
  - Auditoría con `ID_EXECUTION` de `M4RDC_SEQUENCE`; contador de CYC subido
    a 1829 en la misma transacción.
  - Las columnas coinciden con el perfil de las altas de Meta4, salvo los
    campos opcionales que el botón de prueba deja vacíos.
- Traducido `CALCULA_VACIOS`: el alta escribe `M4CSP_H_HR_JOB_AGRUPA_CAT`, la
  agrupación de categoría del puesto, que antes faltaba (la tienen 229/299
  altas reales de CYC). `lookups.ts` lee la categoría del puesto en
  `STD_HT_JOB_DEF` (periodo de la fecha de alta, luego el abierto, luego el
  último) y su agrupación en `M4CSP_HR_JOB_AGRUPA_CAT`; `plan.ts` añade la fila
  tras el rol y la omite si el puesto no tiene agrupación. Reproduce 359 de las
  366 filas reales (98 %). Dos tests nuevos y la tabla añadida al modelo
  (`npm run hire:model`, 80 tablas).
- Validación campo a campo como el diccionario de Meta4. `npm run hire:model`
  guarda de `M4RDC_EXTENDED_TPS` la lista de valores (`ID_CONSTRAINT_FUNC` 11 y 12) y el rango (14 y 15) de cada columna: 106 con lista y 18 con rango.
  `plan.ts` los comprueba al convertir cada valor y al numerar los ordinales, y
  el error nombra la columna y lo admitido, nunca el dato. Tres tests nuevos.
  Comprobado contra PeopleNet: las 41 columnas con regla que escribe un alta
  las cumplen, y las personas 1830 (nuestra) y 1822/10496 (altas de Meta4)
  pasan las mismas reglas sobre lo ya grabado, con 0 fallos.
- Analizada toda la validación del alta en PeopleNet (cinco niveles:
  tipo/longitud, obligatoriedad, lista, rango e integridad referencial) en
  `docs/alta-modelo-peoplenet.md`. Los catálogos se resuelven subiendo por el
  árbol de organizaciones (la sociedad o `0000`), no hay excepciones por
  sociedad y los identificadores de texto libre (`CSP_ID_FUSION`,
  `CSP_ID_ATRADIUS`, `STD_SSN`) no tienen formato en el diccionario.
- Segunda alta en prenómina con un usuario de RRHH (`SOFIA.ELICES`, rol
  `M4_USER`): persona 1830 en las mismas 34 tablas y 4 de auditoría, con
  `ID_SECUSER`/`ID_APPROLE` correctos y el contador en 1830. Confirma la
  comprobación de permisos: con `M4EMPLOYEE` se rechazaba y con rol de RRHH
  graba.
- Usuario y rol de las filas como Meta4: `ID_SECUSER` es `ID_APP_USER` tal como
  está en `M4RSC_APPUSER` e `ID_APPROLE` el rol de la conexión
  (`ID_APP_ROLE_CON`, o el por defecto si falta). Coincide en todas las altas
  2025–2026 de usuarios que siguen en `M4RSC_APPUSER`. Se retira la regla
  provisional que cambiaba `M4EMPLOYEE` por `M4_USER`.
- Los errores del lanzamiento que no son de un campo (PeopleNet, Meta4,
  seguridad del rol) se muestran en un modal «No se ha podido dar de alta» en
  vez de en el texto bajo el formulario; los de campo siguen marcados junto a
  los campos. Test añadido (formulario 29/29).
- «Datos por revisar de la Persona N» pasa encima de las pestañas (antes quedaba
  bajo el formulario y no se veía) y la página se desplaza hasta él al revelar
  los errores. Formulario 29/29.
- Seguridad del rol como la LDB de Meta4: la máscara del rol
  (`M4RSC_APPROLE.ID_RSM`) necesita `MASK_INS = 1` en `M4RDC_SEC_LOBJ` para el
  objeto lógico de cada tabla; la máscara `M4ADM` (M4_USER, M4_USER_RRHH,
  M4ADM…) no tiene restricciones. Si falta alguno se para antes de grabar con
  un mensaje para la persona («Tu usuario de Meta4 no tiene permiso para dar de
  alta a personas», su rol y qué pedir) y código `META4_HIRE_PERMISSION`; el rol,
  la máscara y los objetos solo van al log del servidor. Con `M4EMPLOYEE` faltan 11, entre ellos
  `CYC_H_ESTRUCTURA`, el mismo rechazo que daba el alta por SOAP. Tests
  añadidos; 45/45 en el alta directa y su enrutado, typecheck y oxlint
  correctos.

- La nacionalidad es opcional en el formulario y Meta4 no crea `STD_HR_NAT`
  sin ella: la tabla sale de `HIRE_CORE_TABLES` (el primer alta de prueba se
  paraba con «Faltan datos… STD_HR_NAT»). Test añadido. Simulado sin grabar,
  con los datos del botón de prueba, los catálogos y las consultas reales de
  CYC: ID 1829, 36 filas en 34 tablas y 4 de auditoría.

- `META4_HIRE_MODE=plan`: simulación con lecturas reales de PeopleNet (ID,
  puesto, geografía, BIC, usuario) que no graba y muestra las filas por tabla.
  `PEOPLENET_DB_WRITE_USE_READ_USER=true` reutiliza el usuario de lectura,
  que ya tiene permisos de escritura. Los fallos inesperados al grabar dejan
  en el log del servidor el mensaje de SQL Server, sin datos de la persona.
  Comprobado con tests de `client.ts` y del servicio directo (42 en hire y
  directo) y `npm run typecheck`.

- Nuevo modo `META4_HIRE_MODE=direct`: el alta ya no prepara el Excel ni llama
  a `SRTC_LAUNCH_IMPORT`. Graba cada persona en las tablas de PeopleNet como la
  categoría `SAVE_HIRE` de Meta4, en una transacción. La transacción vuelve a
  comprobar con bloqueo el ID y el documento, inserta solo en las tablas del
  modelo, numera la auditoría con `M4RDC_SEQUENCE` y sube `M4CSP_BLOCK_SEQ`.
  Usa la conexión aparte `PEOPLENET_DB_WRITE_*`. Sin el modo se mantiene el
  camino SOAP.
- `npm run hire:model` genera `src/lib/meta4/hire/direct/model.generated.json`
  con solo `SELECT`, a partir del diccionario Meta4 y la plantilla. Recoge 92
  grupos, 639 pasos y 79 tablas con su definición, y es determinista.
- La conversión de persona a celdas se mueve a `cells.ts`, compartida por el
  Excel y el alta directa.
- Avisos nuevos en el resultado: persona con el mismo nombre (como el «Aceptar
  o cancelar» de Meta4). Error si el banco de un IBAN español no tiene BIC.
- Comprobado:
  - `npm run typecheck`, oxlint y oxfmt sobre los archivos tocados;
  - tests nuevos del plan, las reglas, el servicio directo, la escritura (con
    `mssql` simulado) y el enrutado;
  - comparación del plan de una persona de prueba con el perfil agregado de
    las 69 altas CYC de 2026;
  - `npm run build` correcto, `git diff --check` limpio y oxlint sin errores;
  - `npm test`: 1753 tests pasan y 11 fallan por tiempo agotado en
    copias de seguridad y en la auditoría de solo lectura del portal. Las
    copias de seguridad y la evidencia de la VM pasan al repetirlas solas.
    `readonly-audit-runner` falla en tests distintos en cada vuelta, también
    con el `client.ts` original.
- oxfmt marca casi todo el repositorio por los finales CRLF de la copia de
  trabajo. Los archivos tocados, normalizados a LF, pasan.
- No probado: la escritura contra PeopleNet, porque no hay usuario de
  escritura.

## 2026-11-24 - Análisis del modelo de alta de PeopleNet

- Nuevo [docs/alta-modelo-peoplenet.md](../docs/alta-modelo-peoplenet.md) para
  sustituir la importación SOAP por `INSERT`: flujo de `SRCO_SAVE_HIRE` y
  `SAVE_HIRE`, orden de los métodos LN4, columnas de entrada, constantes y
  calculadas de cada tabla, y auditoría `AUC_*`.
- Comprobado solo con `SELECT` en `M4PRENOMINA`. El perfil cuenta filas y
  columnas de 69 altas y solo muestra códigos técnicos que comparten al menos
  10 filas. No hay cambios de código.
- Añadida la lógica que hay que programar para grabar el alta: valores por
  defecto de Meta4 (`M4RDC_EXTENDED_TPS`), herencia de claves, métodos
  `SHCO_INSERT`, diez campos calculados y las validaciones que hay que
  reproducir. Las tablas que se escriben después del alta (afiliación,
  documentos de pago, usuario del portal, tarjetas, IRPF de nómina) se separan
  de las que se graban con él.
- Fórmulas comprobadas con recuentos agregados sobre 69 altas:
  - nombre completo, 69/69;
  - dirección completa, 78/78 exactas;
  - cuenta, 65/65;
  - BIC, 50/65;
  - nombre del rol, 50/69 (el resto tiene el puesto renombrado después);
  - fechas de inicio iguales a la de alta, 69/69.
- Validaciones del alta traducidas, con dónde las lanza Meta4 (categorías
  previas o `SHCO_INSERT`) y su configuración (`CALC_MODE = 0`,
  `SSP_SOLICITAR_BIC = 1`, `SCO_NEW_ROLE_DT_START_PAY = 0`). Comprobado con
  recuentos agregados sobre 65 cuentas:
  - IBAN en grupos de 4, 65/65;
  - descomposición del IBAN español (sucursal, DC y cuenta), 62/62;
  - BIC desde el catálogo por banco, 60/62.

## 2026-11-23 - Consultas de PeopleNet desde el chat

- Consultas locales de las siete acciones de lectura de Inicio, con filtros,
  cálculos, seguimientos por rama y resultados paginados. El alta sigue en su
  pantalla de Inicio.
- Cada consulta vuelve a validar el workspace y la sesión. El historial
  guarda la pregunta y una referencia que permite volver a leer los datos.
  Los turnos operativos quedan fuera del RAG y del proveedor de IA.
- Probadas las siete acciones con datos ficticios en Chrome DEBUG, incluida
  la reapertura con teclado y la paginación en móvil de 320 px. Pendiente
  contrastar las lecturas reales en la máquina con acceso a PeopleNet.
- Suite completa con 1.750 aprobadas y dos omitidas. Typecheck, build,
  formato del TypeScript tocado y diff correctos. El lint general mantiene
  673 archivos con problemas de formato preexistentes.

## 2026-11-23 - Lápiz de edición junto al mensaje

- El botón «Editar mensaje» se coloca en el margen derecho. La burbuja del
  usuario conserva su alineación original.
- Chrome comprobado a 1360, 820, 390 y 320 px con mensajes cortos y largos,
  sin desbordamiento horizontal y con activación por teclado.

## 2026-11-23 - RAG híbrido, adjuntos y panel de fuentes

- El chat guarda los adjuntos con el mensaje, extrae texto localmente y
  envía al proveedor las referencias de la rama activa. El panel derecho
  abre los manuales por página y descarga los adjuntos usados en cada turno.
- La ingesta local publica 74 manuales y 17.782 fragmentos en FTS5.
  La indexación vectorial de Gemini continúa por lotes y conserva su avance
  al alcanzar la cuota. Quedaron 840 vectores, incluido el manual completo
  de LN4. OpenRouter devolvió HTTP 410 para el modelo anterior.
- Evaluación sobre el mismo índice con 480 vectores: 4/10 → 10/10 consultas
  con referencia válida entre las seis primeras, 2/4 → 0/4 falsos positivos
  y mediana de ranking de 45 → 41 ms, excluyendo la red de embeddings.
- El composer usa adjuntos y Loader de beUI, foco neutro y recomendaciones
  sin desplazamiento del campo. La hidratación activa conserva las respuestas
  en curso y el arranque recupera las ejecuciones interrumpidas.
- DEBUG y Chrome verificados con la nómina real en local y una nómina y un
  XLSX ficticios con Gemini. Suite completa con 1.734 casos correctos y dos
  omitidos. Revisión dirigida final con 127 correctos. Typecheck, build y
  formato de los TypeScript tocados correctos. Lint global pendiente en
  676 archivos previos.

## 2026-11-23 - Alta de personas: documentos repetidos y carga desde Excel

- Las altas de prueba 109997, 109999 y 110000 no crearon personas: Meta4
  encontró el documento `90000001N` y modificó tres veces la persona 1815. El
  relleno de prueba repetía `90000001…` tras recargar la página.
- El relleno de prueba genera un DNI distinto en cada pulsación. El alta se
  bloquea, antes de escribir el Excel, si un documento se repite en el lote o ya
  existe en `STD_PERSON` (SELECT parametrizada), con el aviso en la persona.
- Nueva carga de varias personas: «Descargar plantilla» genera un .xlsx con una
  fila por persona, claves técnicas en la fila 2, desplegables de los catálogos
  de la sociedad (hoja «Catálogos») e instrucciones. «Cargar Excel» lo lee en
  servidor y llena el formulario para revisarlo; no lanza el alta. Admite ID sin
  los ceros que quita Excel, nombres de catálogo, fechas DD/MM/AAAA, Sí/No,
  opciones por su texto y busca la población por nombre (completando provincia,
  comunidad y país). Las opciones obvias (Puesto, IBAN, jornada completa…) se
  deducen si se dejan vacías.
- Prueba en PRE (tarea 110001): 3 personas con documentos nuevos y 0 errores
  terminaron todas en la persona 1815. El contador `M4CSP_BLOCK_SEQ` (CYC,
  `STD_PERSON`) está en 1814 desde el 2026-09-30: Meta4 asigna siempre 1815, que
  ya existe, y la sobrescribe. powermeta4 lee ahora ese contador y bloquea el alta
  si algún ID que asignaría Meta4 ya existe en `STD_PERSON` (contra PRE:
  1815–1817 planificados, 1815 y 1817 ocupados → bloqueado).
- Un Excel con varias personas no sirve: en la importación 110002 las 3 filas
  acabaron en la persona 1818 (periodos 1, 2 y 3), porque Meta4 solo calcula el
  ID en la primera fila. powermeta4 lanza ahora una importación por persona
  (`AltaPersonas_<fecha>_01.xls`, `_02`…), comprueba antes de cada una que el
  ID que daría el contador está libre y espera a que el planificador la termine
  (SELECT en `M4RJS_SCHED_TASKS`, `M4RJS_TASK_EXE` y `M4RCH_HIST_IMP_EXP`). Un
  rechazo muestra el motivo de la traza; si falla una persona se paran las
  siguientes y se indica cuántas quedaron dadas de alta.
- Con una importación por persona, PRE creó 1819 y 1820 (tareas 110003 y
  110004, 0 errores) pero el contador `M4CSP_BLOCK_SEQ` no subió, y la persona 2
  se paró por el aviso de ID ocupado. Como `SRCO_BLOCK_BEFORE_PERSIST_CO` solo
  usa el contador con `SRCO_ARG_ID_PERSON` vacío, cada fichero lleva ahora en
  «ID PERSONA» (G) el primer ID libre desde el contador + 1 (sin persona en
  `STD_PERSON` ni dado en el lote). Tras la importación se comprueba en
  `STD_PERSON` que la persona tiene ese ID y, si no, se paran las siguientes. El
  resultado muestra los IDs y avisa si el contador ha quedado por debajo.
  Comprobado: typecheck y oxlint correctos; tests del alta, la acción y el
  formulario 161/165 y, tras ajustar sus expectativas, los 4 restantes pasan
  (incluido `hire-path`, que falla por tiempo con la máquina cargada); Excel
  COM escribe «1821» y «0028» como texto en G6 y G7; `git diff --check`
  correcto. Prueba en PRE pendiente.
- Comprobado en local con Excel COM: dos lotes de 3 personas, 537/537 celdas
  correctas en cada uno y fila siguiente vacía. Plantilla con catálogos reales de
  CYC en PRE: 452 KB, abre en Excel con sus desplegables.

## 2026-11-19 - Alta de personas: Fusion ID, ID Atradius, nombre de fichero y correo

- Diagnóstico en PRE (solo SELECT): la planificación `BP_LAUNCH_IMPORT_ASAP_JS`
  terminaba «Ejecutado», pero `M4RCH_HIST_IMP_EXP` daba 1 registro en error en
  cada alta. Desde el 2026-10-01 el motivo era «Fusion ID» vacío
  (`SRCO_VAL_STEP_COMPLETE`, C24-012133), porque la copia limpiaba IM.
- Nuevo campo obligatorio «Fusion ID» (numérico, máx. 20) en Información Atradius,
  escrito en IM (`CSP_FUSION_ID`). ID Atradius (IS) pasa a alfanumérico y es
  obligatorio salvo contrato interno BEC/BEC1, como la regla de PeopleNet.
- Fichero `AltaPersonas_<fecha>.xls` sin usuario: Meta4 lo usa como
  `SCHED_TASK_NAME` (50 caracteres) y cortaba `.xls` en `.xl`.
- `ARG_LIST_EMAIL` vacío: con «0» Meta4 enviaba el aviso a «0» (`550 No such user`)
  y la subtarea quedaba con error.
- «Rellenar datos de prueba» deja de ocultarse con los textos de desarrollo y
  rellena teléfono, móvil e ID Atradius; el Fusion ID se escribe a mano.
- Si el envío falla se cierra la confirmación para mostrar el error, y el log del
  servidor serializa código y mensaje (antes `{}`).
- Rol: con `M4EMPLOYEE` el alta falla por seguridad de `CYC_H_ESTRUCTURA`. Con
  `M4_USER_RRHH` como rol por defecto, alta de prueba correcta en PRE (tareas
  109997 y 109999, 0 errores; la 109999 sin error de correo).
- Comprobaciones: typecheck correcto; tests del alta (formulario, servicio, SOAP,
  validación y Excel nativo) 145/145 y, tras el último cambio, 135/135 sin Excel
  nativo; `git diff --check` correcto. Suite completa y build pendientes al hacer
  el commit. Vitest falla entero si se lanza desde `c:/` en minúscula; desde `C:/`
  funciona.

## 2026-11-19 - Cuadre: vacíos y motivos descriptivos compartidos

- Eliminada la conversión general de vacíos a «Pendiente» en el Excel. Tabla y
  diálogo usan la misma presentación: esperado/diferencia pendientes solo si
  falta la fuente o la ejecución anterior; ceros y valores conocidos conservados.
- Las coincidencias omiten el motivo. Las diferencias sin explicación reciben
  una frase de hasta 100 caracteres que describe los importes, sin atribuir una
  causa laboral no acreditada. Los motivos existentes se conservan en diferencias;
  la búsqueda usa el texto visible. Evidencias, huellas y revisiones intactas.
- Anticipos conserva «Pendiente»: el usuario confirma que no se aportó su
  documento independiente de cuotas/calendario. Sin cambios en cálculos,
  estados, colores, recuentos, contratos HTTP ni esquema; motor 1.4.1 conservado.
- Contraste en solo lectura con el ejemplo real: 420 motivos nuevos en seis
  controles, ninguno de más de 100 caracteres, cero motivos en coincidencias;
  pendientes numéricos solo en C12. Original intacto y fuera del repositorio.
- Verificación: 437 pruebas dirigidas correctas en 16 archivos; suite completa
  con 235 archivos, 1.736 pruebas correctas y 2 omitidas, sin fallos. Typecheck
  correcto. Los 7 TypeScript modificados pasan lint y formato;
  lint global conserva 7 avisos y formato pendiente en 676 archivos anteriores.
  Compilación correcta (47 páginas), diff sin errores y estado revisado en davidev.

## 2026-11-18 - Cuadre: tolerancia única y revisión simplificada (motor 1.4.1)

- «Tolerancia EUR» gobierna importes e IRPF (en puntos porcentuales), además de
  las comprobaciones previas de extras parciales y cambios a prorrateada. Se
  conserva el redondeo a céntimos. El alias anterior se sincroniza al guardar;
  el Excel muestra una sola tolerancia y las huellas no afectadas se conservan.
- Parámetros necesarios visibles; ajustes antiguos de teletrabajo y devengo
  completo solo cuando falta su captura automática, sin borrar valores guardados.
- Motivo de revisión igual al del Excel, sin texto sustitutorio si está vacío;
  comentario opcional en las tres decisiones, con límite de 2.000 caracteres.
- Botones de lápiz y papelera con nombre accesible. `removeReview` retira solo
  la anotación local (vigente, invalidada o de hallazgo anterior), respetando
  sociedad y revisión optimista; resultados y fuentes intactos, sin escritura ERP.
- Comprobaciones: 356 pruebas dirigidas correctas y suite completa con 234
  archivos, 1.655 correctas y 2 omitidas. Typecheck, build (47 páginas), diff y
  formato de los 14 TypeScript modificados correctos. Lint global conserva los
  7 avisos y formato preexistentes; sin reformateo general.
- Navegador en debug con SQLite temporal: 1440/1024/768/390 px, sin overflow de
  página ni errores de consola; guardado sin comentario, edición y borrado por
  teclado, persistencia y hallazgo intacto. Capturas ficticias fuera del repositorio.

## 2026-11-18 - C04: extras de junio y diciembre, IBER y COLL (motor 1.4.0)

- 1.ª y 2.ª extra: unidades × precio medio del semestre (`SSP_PAGA_EXTRA_1/2` RULE111
  de `CSP_HRPERIOD_CALC`, huella verificada, sin proyección). Extras completas al
  céntimo: CYC junio 349/351 y diciembre 347/347; IBER 57/57 y 57/57; COLL 10/10 y 11/11.
- Precio según los conceptos que computan (`CSP_IPE_*` del centro de trabajo, nueva
  lectura `computing`): CYC Salario Base + Experiencia + CAI; IBER y COLL Salario
  Base + Antigüedad. Se contrasta siempre con `SSP_TOTAL_P_PAGAS`.
- Cambio a prorrateada en el semestre (días / 180 × media previa), importe de la
  extra fijado a 0 (`SSP_PAGA_EXTRA_n`), baja en el mes (finiquito) y regularización
  al cierre del devengo. Las unidades aceptadas exigen importe = unidades × precio.
- C04: CYC junio 445/22/215 → 458/4/220; CYC diciembre 428/29/293 → 441/1/308;
  IBER junio 1/0/155 → 45/0/107; IBER diciembre 0/0/194 → 40/0/154; COLL junio
  0/0/13 → 10/0/3; COLL diciembre 0/0/17 → 10/0/7. CYC octubre sin cambios (453/1/204).
- Comprobaciones: suite completa 1.550 correctas, 36 omitidas y 9 fallos por tiempo
  agotado (5 s) en `backup.test.ts` y `readonly-audit-runner.test.ts` mientras corría
  el build; repetidos aparte pasan (7/7 y 12/12, más `users-hire-form`). Los 249
  tests de `payroll-reconciliation` pasan. Typecheck, build y `git diff --check`
  correctos; oxlint sin avisos nuevos y `oxfmt --check` limpio en lo cambiado (normalizado a LF; en todo el
  repositorio sigue fallando, como antes). Solo SELECT; sin recorrido en el navegador.

## 2026-11-18 - Informe «Primavera» (nómina de Portugal)

- Nueva acción «Primavera» en Informes (`/tools/reports/primavera`): la consulta de
  `Desktop/Primavera/herramienta/cuadres-portugal.mjs` para la sociedad de la sesión
  y su entidad portuguesa (CYC `ACYC_PT`, IBER `IBER PORT`, COLL `COLL`). Por empleado
  y mes de pago: devengos = suma R, retenidos = suma D (columnas de
  `M4CSP_CODIGOS_PRIMAVERA` con renombres y saltando las que no existen) y
  devengos − retenidos = líquido, tolerancia 0,01. Año entero, un mes o un rango.
- `POST /api/reports/primavera/export`: Excel como el del script (Resumen, una hoja
  por mes, verde/rojo, fila TOTAL) con la base leída en el nombre. Vuelve a leer en
  servidor; no guarda ficheros. Solo `SELECT`.
- Separado de «Cuadre de nómina» (España), que no se ha tocado. RRHH con acceso a
  las tres sociedades queda pendiente (decisión del usuario).
- Comprobaciones: suite completa 1.580 correctas y 36 omitidas, sin fallos;
  typecheck, build y `git diff --check` correctos; oxlint y `oxfmt --check` limpios
  en lo cambiado (`oxfmt --check` sigue fallando en todo el repositorio, como antes).
  Sin probar todavía contra PeopleNet en la aplicación.

## 2026-11-17 - C04 con precio medio de la 3.ª extra (motor 1.3.1)

- 3.ª extra: unidades × precio medio del devengo según `SSP_PAGA_EXTRA_3` RULE111
  de 10/2026 (huella verificada); el precio actual debe ser Salario Base +
  Experiencia + CAI. CYC octubre: 394/395 pagadas cuadran al céntimo.
- Precio de extras fijado a 0 en PeopleNet: esperado 0 (11 personas).
- Cambio a prorrateada dentro del año: parte previa = días / 360 × precio medio.
- Nuevo parámetro opcional `extraUnitsAccepted` (desactivado): acredita las
  unidades de devengo de Meta4 en extras parciales. C12 sin cambios.
- CYC octubre 04/11: C04 425/41/203 → 453/1/204 (504/1/153 con unidades aceptadas).
- Comprobaciones: suite completa 1.566 correctas y 36 omitidas, sin fallos; typecheck,
  oxlint y build correctos; recorrido en la aplicación sin errores JS.

## 2026-11-17 - C05 y C11 desde PeopleNet (motor 1.3.0)

- C05: esperado con la regla `CSP_I_ABONO_TELETRABAJO` (verificada por tokens) y
  la configuración PeopleNet (precio mensual por entidad, indicador 0/1/2, alta del
  mes, baja todo el mes anterior). El Excel del colectivo contrasta el indicador 2.
  Configuración escrita después del cálculo o de la ejecución queda pendiente.
- C11: esperado con `SCO_EXC_PREV_PAYMENT` (líquido negativo anterior + pagos −
  órdenes); reglas verificadas por huella; ajustes del día 05 pendientes.
- C04: los pendientes por devengo parcial indican si el importe es fórmula ×
  unidades de Meta4. C12 sin cambios.
- Resultado en la aplicación (CYC octubre 04/11): C05 553/3/4, C11 560/0/0.
- Comprobaciones: suite completa 1.560 correctas y 36 omitidas, sin fallos; typecheck,
  oxlint (sin avisos en lo cambiado) y build correctos. `oxfmt --check` ya fallaba en
  todo el repositorio (2.119 archivos) antes de este cambio.

## 2026-11-17 - Fuentes de octubre cargadas; C01–C16 calculando

- Diez originales subidos desde la aplicación a los expedientes CYC de octubre
  (16/10 y 04/11); parámetros de C05/C09/C10 tomados del libro de octubre.
- Motor 1.2.5: en fuentes parciales, ausente + nómina en cero coincide; pago sin
  registro queda pendiente para revisar (C12 sin cambios). C13 aplica la regla
  confirmada también con listado, que solo contrasta antigüedad.
- Suite completa: 1.547 correctas y 36 omitidas, sin fallos. Typecheck y diff correctos.
- Pruebas ajustadas al nuevo criterio sin perder casos: pagos sin fuente, IDs sin
  vincular, duplicados, paridad con el libro y fechas de C13.

## 2026-11-17 - C04 y C13 operativos con las reglas de Calculos.txt

- C04: la prorrata se lee de `SSP_P_EXT_PRORRAT` (la columna real del informe);
  la configuración posterior al cálculo solo se acepta si la prorrata calculada
  por Meta4 la corrobora; la coherencia informe/acumulado se comprueba por
  importes. CYC octubre: 3.ª extra 288 coinciden y 36 diferencias; prorrata
  136–138 coincidencias en agosto–octubre.
- C13: con la regla confirmada en parámetros, esperado salario base en el mes de
  aniversario 25/40 según la antigüedad de nómina y 0 en el resto; sin listado.
- Recorrido completo en la aplicación con acceso rápido JORGE.SALVADOR:
  actualizar instantáneas, confirmar parámetros, subir Excel (el informe COLL se
  rechaza por no ser fuente), crear octubre, recargar y exportar.
- Comprobaciones: suite completa 1.542 correctas, 38 omitidas y 3 fallidas, todas
  en `readonly-audit-runner` (portal, plazo de 5 s): intermitente, pasa y falla
  alternativamente con y sin estos cambios. Typecheck y `git diff --check` correctos.

## 2026-11-16 - Cuadre validado contra M4PRENOMINA y conexiones corregidas

- Conexiones: la SQLite de la VM tenía `011/012_meta4_catalogs` de commits sin
  rama y `setup` abortaba; sin la tabla del Cuadre todo devolvía 503. Copia en
  `data/backups/pre-cuadre-schema-repair-20261116/`, retiradas cinco tablas vacías
  y sus dos registros; `setup` aplica la 011 real. El pool PeopleNet se reconstruye
  al cambiar la configuración efectiva (antes podía seguir en `M4PRE` tras cambiar
  `.env.local`) y reconecta si está cerrado. Meta4 verificado con `--use-system-ca`.
- Las instantáneas guardan servidor/base (`origin`, opcional): no se comparan
  bases distintas; Datos y Expediente lo muestran. El Excel ya no desplaza la hora
  local de `CSP_DT_RUN` a Madrid.
- C13 lee la antigüedad `AAAA-MM-DD 00:00:00` de PeopleNet (antes todas eran
  «inválidas») e indica sin listado quién cumple según la nómina. C02 compara
  numéricamente las dos ocurrencias del IRPF (antes 579 avisos falsos).
- C04 (motor 1.2.4): explica el acumulado recalculado tras la ejecución y exige
  que historiales, definiciones, valores por defecto y asignaciones sean
  anteriores al cálculo del acumulado de cada persona. Septiembre acreditaba
  138 prorratas con indicadores modificados el 27–28/10, después del cálculo
  del 05/10; ahora quedan pendientes con las dos fechas. Fórmulas, devengo, siete columnas y C12 sin cambios.
- `cuadre:verify` añade la base leída y motivos agregados por métrica, sin
  identidades ni importes.
- Verificado con SQL real (solo SELECT): CYC julio–octubre, IBER octubre y COLL
  septiembre; Excel COLL identificado como ejecución 06/10 10:49. Recálculo
  independiente igual al motor en C01/C02/C08/C15. Flujo completo en la
  aplicación con sesión Meta4 real (CYC). Calculos.txt contrastado: «14 meses»
  sin modalidad en PeopleNet; C13 pago = salario base en 3 de 10 casos reales.
- Regresiones nuevas (`vm-regressions`, `client-pool`).
- Comprobaciones: suite completa 1.526 correctas, 38 omitidas y 16 fallidas
  (1.187 s, con `next dev` activo). 12 eran de la ruta del Cuadre (origen exigía
  configuración PeopleNet en el test): corregido, origen opcional; los 282 de
  Cuadre/PeopleNet pasan. Los 4 restantes (backup, config Meta4, ruta de alta)
  pasan aislados con y sin estos cambios (tiempo bajo carga). Typecheck, build
  (45 páginas) y `git diff --check` correctos. `oxlint` solo avisos previos;
  `oxfmt --check` marca 2.116 de 2.223 archivos por falta de configuración en
  esta rama, sin reformateo general. Rama `salvadev` (la activa; no se cambió a
  davidev), sin commits ni push.

## 2026-11-16 - C04 valida la vigencia real, sin fechas literales de referencia

- El motor 1.2.3 reconoce R1 por código ejecutable y metadatos confirmados;
  exige fechas válidas que cubran el mes, sin compararlas literalmente con una
  extracción anterior. El diagnóstico de la VM acreditó código coincidente,
  prioridad 2, orden 100 y fin 4000-01-01: la exigencia de fin 2026-07-31 causaba
  el rechazo. Los 35 CR/35 LF descartan el supuesto de saltos exclusivamente CR.
- Conserva las vigencias leídas y los identificadores JSON. El código reconocido
  determina las excepciones de IBER. Fechas ausentes, cobertura parcial, código
  desconocido, metadatos incompatibles y reglas ambiguas siguen pendientes.
  El motivo identifica el campo rechazado, también en el Excel de siete columnas.
- No cambia fórmulas, requisitos de devengo, consultas SQL, C12 ni revisiones
  ajenas. Sin nuevas APIs, migración ni cambios de autenticación. La guía usa
  npm run dev para conservar acceso rápido/debug y aclara el selector opcional
  de consola; una captura guardada solo se sustituye mediante actualización expresa.
- Las 211 pruebas dirigidas de cinco archivos y typecheck pasan. Incluyen los
  metadatos exactos de la VM, ambas fórmulas con fin 4000, errores por campo,
  cobertura temporal, conflictos, lectura, recarga y exportación.
- Suite completa correcta: 1.523 pruebas pasadas y dos omitidas en 218 archivos
  (480,62 s); build correcto con 44 páginas y formato acotado correcto en
  39 archivos. Diff sin errores y estado revisado en davidev; sin commits ni push.
  Lint mantiene siete avisos y formato pendiente en los mismos 619 archivos
  anteriores, sin reformateo general.
  La causa está acreditada por la salida VM; la configuración individual, el
  devengo y la paridad económica del recorrido corregido aún requieren contraste real.

## 2026-11-16 - C04 reconoce la R1 histórica de julio

- El motor 1.2.2 reconoce el código y los metadatos aportados por el usuario de
  R1 vigente desde 1800 hasta 31/07/2026, prioridad 2, orden 100 y condición 0.
  Conserva por separado agosto–octubre de 2026, prioridad 3 y orden 100.
  Código ejecutable, fechas y metadatos deben coincidir con la versión acreditada.
- La versión histórica usa los cinco indicadores en todas las sociedades,
  incluyendo IBER; las excepciones de extras 3/4 solo se ejecutan en la posterior.
  La prioridad de la regla no modifica la resolución de asignaciones individuales.
  La regla autogenerada de prioridad 3 y orden NULL puede coexistir con ambas.
- RULE_ORDER añadido a la SELECT existente; mismo pool, guardas y lecturas
  agrupadas. Evidencia opcional ampliada con variante, prioridad y orden, visible
  en el verificador y conservada si falla después una lectura de configuración.
  Sin nuevas pantallas, endpoints, migración, archivos externos ni cambios en C12.
- Pruebas ampliadas de ambas fórmulas en julio, cinco indicadores, 0/1/decimales/
  NULL, CYC/IBER/COLL, convenios, frontera julio–agosto, errores, capturas antiguas,
  actualización, exportación y revisiones. Las 190 pruebas dirigidas de cinco
  archivos pasan y typecheck es correcto. Suite completa correcta: 218 archivos,
  1.502 pruebas superadas y dos omisiones preexistentes (1.504 total, 447,50 s).
  Build correcto (44 páginas), formato dirigido correcto en 39 archivos y diff
  sin errores. Estado Git revisado; davidev conservada, sin ramas, commits ni push.
- Lint mantiene siete avisos y formato pendiente en los mismos 619 archivos
  previos, sin reformateo general. La salida SQL acredita la regla histórica;
  cobertura, devengo y paridad económica reales del lector corregido requieren VM.

## 2026-11-16 - C04 resuelve la configuración vigente también en julio

- Corregido el bloqueo de C04 por fecha anterior a cualquier lectura PeopleNet.
  El motor 1.2.1 consulta la regla del mes: si solo está vigente la conocida
  CSP_PRORRATEADA_REV, conserva la definición de extras del convenio. No deduce
  modalidad por importes ni aplica indicadores/excepciones de R1 en ese recorrido.
- R1 sigue limitada a su código y vigencia contrastados, agosto–octubre de 2026.
  Reglas desconocidas/ausentes, duplicados y cambios dentro del mes mantienen
  pendiente con causa concreta. Cuatro SELECT agrupadas para definición y ocho
  con R1, usando conexión y guardas existentes; sin lecturas por persona.
- JSON compatible con procedencia opcional de la regla (modo, versiones,
  vigencias y hash de código), también visible en cuadre:verify. No hay migración,
  nuevas APIs, archivos externos ni cambios en C12 o las otras categorías.
- Pruebas sintéticas ampliadas para julio, ambas fórmulas, IBER sin R1, otros
  meses, datos/reglas insuficientes, lectura, creación/actualización, recarga,
  exportación y conservación de revisiones. Documentación y pasos VM actualizados.
- Typecheck y formato dirigido correctos. Lint global mantiene siete avisos y
  formato pendiente en los mismos 619 archivos anteriores, sin reformateo general.
  Suite completa correcta: 218 archivos, 1.476 pruebas superadas y dos omisiones
  preexistentes (1.478 total, 460,15 s). Build correcto (44 páginas), diff sin
  errores y estado Git revisado; davidev conservada, sin ramas, commits ni push.
  No se afirma ejecución SQL real ni paridad económica de julio:
  la captura aportada por el usuario muestra únicamente el bloqueo anterior.

## 2026-11-13 - C04 automático desde PeopleNet

- El motor 1.2.0 captura configuración de extras con lecturas agrupadas y
  parametrizadas, reutilizando el informe, la conexión SQL y las guardas SELECT.
  Solo al crear o actualizar instantáneas; errores aislados a C04, sin nuevas
  APIs, migración, archivos externos ni listas manuales para el cálculo automático.
- R1 reproducida con su código y vigencia confirmados por el usuario: 0/N,
  1/S, NULL conserva definición, e instrucciones específicas de IBER para
  extras 3/4. No se extiende a noviembre ni a versiones distintas.
- Cálculos base + experiencia + CAI y base × 3 / 12 con ámbito por empresa,
  matrícula y alta, porcentajes y devengo acreditados. Validación temporal y
  contraste de acumulados con el informe guardado; herencias desconocidas,
  parciales, transiciones, otras combinaciones/monedas pendientes.
- Capturas opcionales compatibles con expedientes anteriores; revisiones y
  huellas de todos los demás controles conservadas, incluido C12. Excel mantiene
  siete columnas y no fabrica pendientes si no corresponde contrastar extras.
- Pruebas sintéticas y documentación ampliadas. El significado de los indicadores
  y R1 procede de las salidas SQL aportadas; la nueva lectura y la paridad de
  población/importes aún requieren validación real en la VM.
- Comprobaciones ejecutadas: suite completa con 218 archivos correctos,
  1.447 pruebas superadas y dos omisiones preexistentes. Tras los ajustes finales,
  las 205 pruebas dirigidas de Cuadre en 13 archivos pasan. Typecheck y build
  (44 páginas) correctos; formato correcto en los 41 archivos comprobados y
  `git diff --check` sin errores. El lint global conserva siete avisos y formato
  pendiente en 619 archivos preexistentes, sin reformateo general. Rama `davidev`,
  sin ramas nuevas, commits ni push.

## 2026-11-12 - Correcciones de cálculo de Cuadre de nómina

- C01/C02/C08/C15 usan exclusivamente el mes inmediatamente anterior y comparten
  compatibilidad entre formulario, servidor y motor. Nombres descriptivos no
  bloquean códigos coincidentes; tipo normalizado sin equivalencias inventadas.
- C04 conserva base + experiencia + CAI para devengo completo acreditado y añade
  prorrata base × 3 / 12 condicionada a evidencia individual y vigencia completa.
  Los lectores actuales no producen esa acreditación; modalidad real pendiente,
  sin deducciones por importes/calendario, consultas nuevas ni entradas manuales.
- C13 separa importes, base, alias e identificadores por empresa/matrícula;
  contrasta antigüedad de nómina con listado anual v2, sin fecha de nacimiento.
  Diferencia pago faltante explícito de ausencia de dato, y listado exhaustivo
  de fuente parcial sin declarar automáticamente pagos indebidos.
- Reapertura de expedientes anteriores con recálculo en memoria, sin actualización
  silenciosa de instantáneas ni migración. Revisiones de controles ajenos y C12
  conservadas; pruebas con huellas anteriores exactas. Exportación de siete columnas.
- Contratos, pendientes RRHH y comandos de validación VM documentados. No se ha
  ejecutado SQL real ni se acredita una modalidad PeopleNet por pruebas sintéticas.
- Comprobaciones ejecutadas: `npm test` con 216 archivos y 1.388 pruebas correctas,
  más dos omisiones preexistentes; después de los últimos casos límite, las 148
  pruebas dirigidas de once archivos pasan. Typecheck y build de 44 páginas
  correctos. Formato correcto en los 37 archivos comprobados del módulo y scripts;
  `git diff --check` sin errores. `npm run lint` conserva siete avisos y formato
  pendiente en 619 archivos anteriores, sin reformateo general. Rama `davidev`,
  sin commits, push ni nueva migración.

## 2026-11-11 - Cierre local con captura parcial y correcciones de DEBUG, Cuadre y Excel

- Conservada la captura running 539b018e-7e10-4ac3-9549-84299856cf09: diccionario
  LFS completo de 283.170.405 bytes, cinco hashes coherentes, 1.990 contratos,
  nueve WSDL, 8.537 referencias pendientes y cero sondeos. No se solicita ni
  ejecuta otra auditoría VM. Los seis archivos originales no se modifican.
- Correspondencia confirmada SSP_LG_ENT_ADDRESS → M4SSP_LG_ENT_ADD aplicada al
  certificado con STD_N_GEO_PLACESP, alias, sociedad y SSP_FEC_FIN conservados.
  Contraste estático de 97 sentencias y sondeos históricos con procedencia desde
  Git, separados de la validación actual y sin acreditar contratos modificados.
- Saneamiento léxico idempotente SQL/LN4, símbolos autocontenidos y fragmentos
  malformados omitidos conservadoramente; verificador antiguo para capturas
  anteriores. Las TI compartidas no expanden métodos ajenos o ambiguos.
- Publicación única asíncrona, instantáneas estables, serialización por fragmentos,
  hashes incrementales y solicitudes agrupadas. Espacio de generación y sustitución
  más 64 MiB de reserva; limpieza solo de temporales propios, última generación
  válida conservada y códigos técnicos sin mensajes crudos. Diario leído por
  fragmentos y recuperación normal mediante hashes en streaming.
- DEBUG usa las personas ficticias vigentes con exportadores reales y rechazos
  de activación/personas inválidas. Cuadre mantiene el borrador en el diálogo
  sin reconstruir tablas al escribir; conserva revisión, conflictos y errores.
  Tablas de Cuadre montadas al visitarlas y contenedor de pestañas estable que
  conserva filtros y borradores al ocultarse, con regresión de navegación.
- Editor y fixtures Excel comparten presupuesto y cierre identificado por Hwnd,
  PID, nombre e instante de creación. Se espera PowerShell y la instancia propia;
  no se seleccionan procesos por diferencias globales. Casos nativos en serie,
  180 s compartidos con cinco reservados para cierre y timeout de interfaz intacto.
  Pruebas generales, de interfaz y nativas en grupos consecutivos, sin omisiones;
  interfaz y Excel en serie. Confirmación de cierre Node cuando PowerShell deja
  pendiente la salida de la misma instancia tras guardar el libro.
  Cálculo manual tras abrir el libro y escritura por rangos contiguos autorizados
  reducen llamadas COM conservando fórmulas y celdas fuera de alcance.
- Validación final: `npm test` correcto, 215 archivos, 1.339 pruebas correctas
  y dos omisiones preexistentes (1.341 total), sin fallos, 851,4 s. Incluye diez
  casos nativos Excel y ocho de Cuadre. Tras los últimos refuerzos, 101 pruebas
  dirigidas correctas en diez archivos, incluido LFS real y recuperación segura.
- Typecheck y build correctos (44 páginas); documentación regenerada para 192
  pantallas y 97 sentencias. Cero nombres físicos ausentes detectados y siete
  sentencias con referencias no verificables, sin atribuir ejecución ni permisos.
- Lint mantiene siete avisos previos y formato pendiente en 619 archivos; no hay
  avisos nuevos ni reformateos generales. Diff/estado y hashes comprobados, rama
  davidev y 37 archivos en inventario, sin cambios en las seis evidencias ni
  commits/push. Los nueve fallos locales originales quedan resueltos; permanecen
  explícitos los contratos y validaciones reales que esta captura no acredita.

## 2026-11-11 - Nueva evidencia VM, contratos SQL y cobertura sin descarte

- Verificado el diccionario Git LFS completo (111.792.981 bytes, tamaño y SHA-256
  coincidentes) y los hashes de la nueva generación: 98,2 s, 2.740 consultas,
  819 contratos y nueve WSDL. De 291 combinaciones SQL, 276 correctas, cinco
  fallidas y diez diferidas; los seis archivos se conservan sin cambios.
- Correspondencias físicas confirmadas aplicadas a contratos, preferencias y las
  dos consultas de objetivos, conservando alias, filtros y autorización. La
  localidad del certificado usa STD_N_GEO_PLACESP; SSP_LG_ENT_ADDRESS permanece
  pendiente y se prioriza para la siguiente extracción, sin suponer otra tabla.
- Eliminado el corte que descartaba referencias a partir de 5.000. Se conserva
  toda referencia descubierta con los presupuestos temporales y la reanudación
  existente. Los sondeos diferidos se registran como incompletos con su motivo.
- Revisión y matriz distinguen el recorte histórico, los fallos ejecutados y las
  tareas diferidas. Las consultas modificadas necesitan un nuevo sondeo VM.
  Diccionario validado/analizado una vez, sin clonar sus filas, e índice reutilizado;
  un puntero LFS sin descargar produce un mensaje explícito. Pruebas con fixtures
  pequeños separadas de la comprobación del archivo completo.
- 82 pruebas dirigidas en ocho archivos correctas, typecheck y portal:docs
  ejecutados. Otra ejecución VM y los contratos pendientes siguen siendo necesarios.
- Suite completa repetida con dos procesos: 213 archivos, 1.303 correctas, nueve
  fallidas y dos omitidas. Se reproducen tres fallos DEBUG conocidos; además,
  cuatro timeouts de Cuadre y dos incidencias de Excel nativo en archivos sin cambios.
  Cuadre aislado con 15 s conserva un timeout (seis correctas); no se altera su configuración.
- Build correcto (44 páginas); lint conserva siete avisos y formato pendiente
  en 620 archivos. Diff/estado y hashes revisados, rama davidev conservada, sin
  commits/push ni cambios en las seis evidencias. Inventario real: 20 archivos.

## 2026-11-11 - Primera corrección del diagnóstico con evidencias reales

- Analizada la generación VM fallida: 24,3 s, 271 consultas, 7.541 apartados y
  3.383 referencias pendientes; sin columnas publicadas ni sondeos. Se mantienen
  intactos los seis archivos y sus hashes, coherentes tras normalizar CRLF a LF.
- Reproducido y corregido `UNSAFE_CHECKPOINT`: los lotes registran los símbolos
  aprobados que utilizan, con validación compartida antes de publicar, guardar y
  recuperar. Un lote rechazado queda aislado y pendiente; no cancela otras tareas.
- Validación de tipos/longitudes/rangos antes de consultar, exclusiones heurísticas
  contadas y claves contractuales incompatibles pendientes, sin truncamientos ni
  conversión de columnas. Esquema publicado desde su lectura y WSDL inventariados
  también al fallar. Evidencias fijadas a LF, sin recalcular hashes existentes.
- Experiencia de conocimientos se recorre como nodo/TI de su T3 padre. Añadidas
  fuentes originales de conocimientos y criterios sin cambiar destinos ni lectores.
  `portal:docs` valida las evidencias y genera revisión de las áreas pendientes;
  la matriz separa metadatos de compatibilidad SQL y conserva validaciones previas.
- 86 pruebas dirigidas correctas. Suite completa: 211 archivos, 1.295 correctas,
  tres fallos previos de expectativas DEBUG y dos omitidas. Typecheck correcto;
  comprobaciones y pendientes reales en continuidad. Es necesaria otra ejecución
  en la VM con la misma orden: no se han
  conectado servicios corporativos ni cerrado integraciones sin sondeos.
- Build correcto (44 páginas), generación y diff/estado revisados. Lint mantiene
  siete avisos previos y formato pendiente en 624 archivos, incluidos los seis
  resultados VM que se conservan sin cambios. Inventario real: 21 archivos.

## 2026-11-10 - Diagnóstico de solo lectura por lotes, observable y reanudable

- Ejecutor, planificador y almacenamiento separados. Esquema indexado una vez,
  lotes parametrizados de hasta 150 claves con su tipo/longitud, paginación estable
  y referencias/reglas deduplicadas. Eliminada la búsqueda inversa de nodos por TI.
  Prueba simulada: 71 referencias/40 tablas, 118 consultas de diccionario frente
  a 2.840 (120 incluyendo esquema, dentro del máximo de 150). Las 145
  consultas registradas se resuelven en 97 sondeos distintos por sociedad, sin
  perder la atribución a pantallas. Solo se retira el ORDER BY exterior.
- Inicio inmediato y progreso cada 5 s con referencias, consultas, WSDL y errores;
  aviso de lentitud desde 5 s y observación opcional de esperas de sesiones propias.
  Nunca se registran SQL completo, parámetros, destinos, mensajes crudos ni datos
  personales. También se omiten constantes numéricas libres de las reglas.
- Presupuesto total de 30 min, diccionario 20 min y sondeos 8 min; conexión,
  metadatos y WSDL de 15 s, sondeos de 30 s. Dos consultas de trabajo y dos GET
  concurrentes, timeout nativo y request.cancel(), 2 s para confirmar cancelación,
  corte de planificación ante consultas huérfanas y cierre del pool de hasta 5 s.
- Diario saneado y consolidado por lote bajo data/portal-readonly-audit/ ignorado
  por Git. Seis resultados automáticos de formato 2 al iniciar, cada 60 s y por
  fase/interrupción, con generaciones y hashes. Reanudación automática <24 h solo
  con huellas compatibles de código/fuentes, esquema actual y contexto/permisos.
  Personas representativas solo en memoria; sondeos y WSDL se repiten cada proceso.
- Conservada la orden npm y las dependencias; solo SELECT revisadas y GET WSDL.
  Sin conexión corporativa, escrituras, procedimientos, SOAP ni LN4 durante esta
  corrección. README, pasos de VM y continuidad actualizados. 43 pruebas dirigidas
  correctas, typecheck y build correctos (44 páginas). Suite completa ejecutada;
  fallo intermedio de saneamiento corregido y repetido. Repetición sin Excel COM:
  1.256 correctas, seis fallos en módulos ajenos y dos omitidas. Tres fallos de
  expectativas DEBUG se reproducen aisladamente; los otros tres pasaron antes.
  Lint conserva siete avisos previos y formato global pendiente; diagnóstico sin
  avisos nuevos. Detalle e inventario real de 18 archivos en continuidad.

## 2026-11-10 - Consultas del portal, DEBUG y diagnóstico de continuidad

- Capa de lectura real y DEBUG independiente, con origen explícito, escenario
  completo/parcial/vacío/error y selección de persona/variante mediante URL.
  Sesión, entorno y flag se validan en servidor; un fallo real nunca usa muestras.
- Consultas tipadas y filtros de texto/mes/campo/persona; formularios de consulta
  separados de `FormSpec.write`. Simulaciones sin reglas conservan controles,
  validación y dependencia explícita, con cálculo deshabilitado.
- Lectores preparados para conocimientos vigentes, preferencias y objetivos
  registrados/pendientes, días de presencia calculada y dossier del equipo por
  contratos, puestos, formación, evaluaciones, salario y tiempo. Nómina propia
  ofrece actual, retroactiva y ambas, con descargas PDF/Excel que resuelven la
  identidad en servidor. La revisión salarial exige sus propias responsabilidades.
- Informes genéricos registrados con relectura/autorización y generación en memoria.
  Se reutilizan los lectores y exportadores anteriores de documentos e informes;
  las inscripciones no se equiparan a convocatorias, ni entrevistas de empleados
  a entrevistas de candidatos. No se añaden escrituras ni persistencia del portal.
- `portal:readonly-audit` recoge esquema/diccionario, herencia, reglas saneadas,
  contratos y agregados del código, más GET WSDL. Seis salidas versionables,
  errores independientes y límites explícitos; no ejecuta APISQL extraído,
  métodos LN4, sesiones SOAP, procedimientos ni escrituras. Guardia SQL compartida
  reforzada y pruebas de privacidad/continuación con conexiones simuladas.
- Documentación generada con matriz de 192 funciones y 154 apartados, guía de
  continuidad, pasos de VM y mensaje de segunda sesión. Código, muestra y VM
  mantienen estados distintos; aún no hay evidencias corporativas nuevas.
- Typecheck y build correctos. Playwright: cuatro vistas a cuatro anchuras,
  filtros, exportaciones, escenarios, denegación de alcance, selector por teclado,
  modos de nómina y navegación de personas correctos, sin excepciones JavaScript.
  Suite general ejecutada; mantiene el timeout previo de Excel COM. Corregidas
  dos expectativas de interfaz; pase sin ese archivo: 205 archivos, 1.222 pruebas
  correctas y 2 omitidas. Lint conserva siete avisos previos y formato global
  pendiente en 618 archivos; no se reformatea el repositorio ni se cambia la rama.
  Pruebas posteriores: 69 de informes/proveedor y 19 de auditoría/proveedor
  correctas. Diff check sin errores y estado revisado; inventario de 82 archivos
  de la entrega en continuidad.

## 2026-11-05 - Formularios de expedientes de cuadre simplificados

- Nuevo expediente y Actualizar instantáneas eliminan el enlace a Resultados de
  nómina y la casilla de confirmación. El envío del formulario confirma las
  ejecuciones y mantiene `populationConfirmed: true`, sin cambiar APIs ni esquema.
  Permanecen las validaciones de nombre, catálogo, datos y mes del expediente,
  el aviso ficticio debug y las confirmaciones de parámetros y reglas.
- Actualizar catálogo se sitúa junto al nombre, a la derecha, con salto de fila
  en móvil. Pasa a Reintentar catálogo si falla la carga y queda deshabilitado
  durante carga u operación. Ayudas y guía reflejan la confirmación mediante envío.
- Diecisiete pruebas dirigidas correctas; typecheck y build correctos. Lint global
  conserva siete avisos anteriores y formato pendiente en 618 archivos;
  lint/formato del código modificado y guía
  correctos. Todo/changelog mantienen su formato histórico.
- Suite general con dos workers y timeout de 20 s: 201 archivos, 1.192 pruebas
  correctas, 2 omitidas y un fallo por timeout de 180 s en la prueba de integración
  Excel COM de fórmulas de moneda del alta de personas. Ese código no se modifica.
  Pase sin ese archivo: 200 archivos, 1.183 pruebas correctas y 2 omitidas.
  Diff check correcto y estado Git revisado, limitado a cinco archivos de la tarea.
- Chrome headless con SelectionForm y Modal reales, fuente Inter de la build y
  catálogo ficticio: selección y envío directo al crear/actualizar, carga, error
  y reintento. Ambos diálogos medidos a 1440/1024/768/390 px sin overflow de página
  ni de formulario y sin excepciones JavaScript. Prueba aislada; no acredita
  persistencia ni conexión PeopleNet. Capturas, harness y logs ignorados en data.

## 2026-11-05 - Comprobación de fuentes y aplicación explícita

- Fuentes separa Comprobar (solo lectura) de Aplicar (guardado). Preview automático
  valida expediente/revisión en su contexto y comparte detección de duplicados y
  sustituciones con analyze; devuelve categoría, registros, operación prevista,
  nombres a sustituir, huella, celdas y diagnósticos. Contratos manuales conservados.
  Comprobar no modifica fechas, revisión, fuentes, resultados ni notas guardadas.
- Aplicar incluye solo válidos comprobados, dejando errores y categorías en
  conflicto pendientes. No prevalece el último archivo: hay que quitar los
  sobrantes y comprobar de nuevo. Cambiar la selección o revisión invalida el
  resultado previo; los botones y la selección se bloquean durante el trabajo.
  Duplicados sin cambios, límites conjuntos y sustituciones antes de altas para
  respetar límites intermedios, revisiones encadenadas y guardados parciales
  conservados. Fallos globales requieren recargar y comprobar pendientes.
- Eliminar expediente pasa a papelera con nombre accesible y tooltip, conservando
  el diálogo de confirmación. Guía actualizada. Sin migraciones, persistencia de
  originales, escrituras ERP ni cambios en el motor de cálculo.
- Verificación: suite completa de 201 archivos, 1.187 pruebas correctas y 2
  omitidas (`--maxWorkers=2 --testTimeout=20000`); pase dirigido posterior de
  tres archivos con 43 pruebas correctas y 14 pruebas de Fuentes tras el último
  ajuste textual. Dos pases iniciales agotaron el límite de cinco segundos en
  distintas pruebas anteriores de revisión. Setup aislado, typecheck y build
  correctos. Lint conserva siete avisos previos y formato pendiente en 618 archivos;
  formato dirigido correcto en los 13 archivos de código/guía, diff check y
  estado Git revisados, conservando formato histórico de todo/changelog.
- Chrome headless y SQLite debug aislada: comprobación sin escritura, errores por
  archivo, aplicación parcial, sustitución revisada, selección invalidada,
  conflictos, duplicados, persistencia al recargar y confirmación de papelera.
  Fuentes a 1440/1024/768/390 px sin overflow de página ni excepciones JavaScript.
  Material de prueba y capturas permanecen ignorados en data. Sin acceso corporativo.

## 2026-11-03 - Fuentes automáticas por lotes y formulario simplificado

- La carga admite múltiples Excel/CSV y una única acción Comprobar. Cada válido
  se guarda antes del siguiente y un error de archivo no revierte ni bloquea los
  demás. Reintento individual y cola conservada ante errores globales mientras
  la pantalla permanece abierta; recuperación mediante recarga del expediente.
- Detección estructural centralizada en un registro tipado de trece perfiles,
  independiente del nombre. Normal solo aporta PPSE. Gimnasio y Apartamentos
  resuelven columnas por cabecera y muestran los meses disponibles; los originales
  de octubre no se aplican a julio. Devengo/nómina diferenciados y periodos
  declarados validados; no se presentan fechas de creación como meses de nómina.
- Analyze admite `{ id, revision, auto: true }` y resuelve periodo/categoría en
  servidor, conservando el contrato manual. Omite los archivos idénticos sin duplicarlos
  y sustituye automáticamente las fuentes de su categoría si cambian; el último
  válido del lote prevalece. Filename opcional persistido en el JSON, sin migración
  SQL. Nuevas fuentes parciales y ausencias pendientes, conservando los estados
  existentes hasta sustitución y la invalidación selectiva de revisiones.
- Retirados de Fuentes los selectores, campos de devengo/ventana, confirmaciones
  y doble guardado. Lista con archivo, categoría, periodo, devengo disponible y
  registros; sin Perfil/Cobertura/Huella. Retirar y Expedientes son iconos con
  tooltip/nombre accesible y retirada confirmada. Subtítulo sin Guardado local;
  debug sigue identificado. Ajuste de la zona de carga en móvil y plantillas conservadas.
- Comprobaciones: setup aislado, typecheck y build correctos; suite completa de
  201 archivos con 1.175 pruebas correctas y 2 omitidas. Pase dirigido final tras
  el ajuste móvil: seis archivos, 49 pruebas correctas. Reconocimiento automático
  de los diez originales renombrados para octubre y rechazo de meses incompatibles,
  manteniendo sus bytes y los contrastes económicos anteriores.
- Navegador real con sesión debug y SQLite aislada: lote mixto de cinco archivos,
  duplicado sin incremento de revisión, sustitución, persistencia tras recargar,
  errores de julio con otro archivo compatible incorporado, recuperación de un
  503 simulado conservando cola y confirmación de retirada. Fuentes a
  1440/1024/768/390 px, sin overflow de página ni errores JavaScript.
- Lint global conserva siete avisos anteriores y formato pendiente en 618 archivos;
  código modificado y guía pasan sus comprobaciones dirigidas. Todo/changelog
  conservan su formato histórico; diff check y estado Git revisados. Guía de uso y
  contratos actualizada. Sin conexiones remotas, escrituras ERP ni cambios en
  motor, exportación o revisión manual. Originales, SQLite, capturas y logs excluidos.

## 2026-11-03 - Excel de cuadre legible, ordenado y revisiones editables

- C01–C16 priorizan Con diferencia, Falta fuente, No comparable y Coincide,
  conservando el orden interno, colores y valores exactos. Motivos automáticos
  breves («Fuera del listado») y avisos sin referencias de desarrollo. La
  transformación solo afecta a la exportación; no invalida notas guardadas.
- Las 23 hojas eliminan hashes, huellas, perfiles, versiones y claves internas.
  Etiquetas legibles para categorías, conceptos y parámetros sin duplicados;
  fechas de Madrid y revisión por matrícula/persona/control/concepto. Mantiene
  referencias documentales y de origen, ceros iniciales y precisión decimal.
  Anchuras calculadas con límite 80, nombres/conceptos sin ajuste y comentarios
  extensos con altura natural. Comentarios y excepciones declaradas intactos.
- Revisión permite editar decisión y comentario mediante el PATCH existente,
  cancelar y reabrir; una revisión invalidada comienza como Pendiente con aviso
  y comentario anterior editable. Hallazgos desaparecidos sin edición. Borrador
  conservado en errores/conflictos, con recarga del expediente. Callback de
  cierre estable para conservar el foco al escribir. Sin nuevos endpoints,
  estados, migraciones ni cambios en motor, SOAP o PeopleNet.
- Verificación: setup en base aislada; suite completa de 199 archivos con
  1.153 pruebas correctas y 2 omitidas. Después de simplificar los últimos avisos,
  pase dirigido final de tres archivos con 27 pruebas correctas. Prueba local de
  los diez originales correcta, con hashes inalterados. Typecheck y build correctos.
- Navegador real en debug: creación, revisión, edición, cancelación, persistencia
  tras recargar, invalidación, hallazgo anterior y descarga de 23 hojas. Modal
  con nombres largos a 1440/1024/768/390 px sin overflow de página ni errores
  JavaScript. Excel nativo en solo lectura confirma fila de 20 puntos para nombres
  y conceptos sin ajuste, motivo breve, ceros iniciales y comentario ficticio de
  915 caracteres ajustado a 180 puntos; el archivo descargado conserva sus bytes.
- Lint global ejecutado: siete avisos previos y formato pendiente en 618 archivos.
  Lint y formato dirigidos correctos en los seis archivos de código y la guía;
  se conserva el formato histórico de todo/changelog. Diff check y estado Git
  revisados. Guía con categorías y limitaciones de los diez Excel originales;
  muestras, SQLite, capturas y logs excluidos de Git. Sin validación remota.

## 2026-10-28 - Simplificación del Excel de Cuadre de nómina

- Las dieciséis hojas de controles conservan Matrícula, Persona, Concepto,
  Actual, Anterior / esperado, Diferencia y Motivo / pendiente. Se retiran
  Unidad, Resultado y Evidencias; IRPF expresa % y pp en las cabeceras.
- Colores basados en el estado calculado: naranja suave para diferencias,
  gris para falta de fuente/no comparable y sin relleno especial si coincide.
  Se respetan las tolerancias y no se deducen estados del texto de las celdas.
  Sin cambios en motor, datos persistidos ni interfaces HTTP.
- Cuatro pruebas nuevas sobre XLSX reabierto cubren las dieciséis hojas,
  filtros/paneles, cuatro estados, signos, tolerancias EUR/pp, motivos y vacíos.
  Comparación sintética contra HEAD: siete hojas auxiliares idénticas en modelo
  completo. Vistas de C01–C04 contrastadas con Excel nativo en solo lectura,
  incluidos ceros iniciales, cabeceras y motivos completos. La vista auxiliar
  renderizada por artifact-tool no preservaba algunos textos; se verificó el
  fichero real con Excel, sin modificar el libro ni los originales corporativos.
- Validación ejecutada: typecheck y build correctos; suite completa de 198
  archivos, 1.141 pruebas correctas y 2 omitidas; diff check correcto. Lint
  global mantiene siete avisos previos y formato pendiente en 618 archivos;
  formato dirigido correcto. Guía actualizada; libro sintético, PDF, imágenes,
  scripts auxiliares y logs permanecen excluidos de Git.

## 2026-10-27 - Selección de ejecuciones y mes derivado en Cuadre de nómina

- Eliminado el filtro del actual por un mes introducido manualmente, que dejaba
  el selector vacío con catálogos históricos. Se elige informe y ejecución de
  todos sus periodos; el mes procede de la fecha de acumulación. Las claves
  estables sustituyen a los índices del array y mantienen separados `01`/`01_C`.
- Fechas legibles, frecuencia y tipo de paga; resultados vacíos deshabilitados.
  Carga, error, catálogo vacío, reintento y enlace a Resultados de nómina visibles
  dentro del diálogo. Las respuestas obsoletas de carga no sustituyen al catálogo.
- Anterior sugerida: última ejecución del mes natural anterior con igual informe,
  frecuencia y tipo de paga conocido. Se puede cambiar o continuar sin anterior;
  los cambios invalidan la confirmación. Actualizar un expediente conserva su
  periodo e instantáneas hasta confirmar. No cambian esquema, SQL ni motor.
- Doce pruebas nuevas de formulario en modo real y tres de API con lectores
  simulados: históricos/recientes, informes separados, carga tardía, reordenación,
  resultados vacíos, anterior compatible, cambio de año y periodos incompatibles.
  Suite completa: 197 archivos, 1.137 pruebas correctas y 2 omitidas. Typecheck,
  build y diff check correctos; lint global conserva siete avisos previos y
  618 archivos con formato pendiente. Formato de archivos de la corrección verificado
  por separado, conservando el formato histórico de todo/changelog.
- Prueba de navegador del formulario real con catálogo y servidor simulados:
  selección de septiembre, propuesta de agosto y creación/análisis con dieciséis
  controles. Formulario aislado medido a 390/768/1024/1440 px sin overflow
  horizontal. No valida conexión corporativa, persistencia en ese servidor
  simulado ni toda la aplicación en esos tamaños. Guía y documentos actualizados;
  capturas, harness y logs permanecen excluidos de Git.

## 2026-10-27 - Cuadre de nómina con expedientes locales reanudables

- Nueva herramienta standalone `cuadre-nomina` en sidebar y ruta privada
  `/tools/cuadre-nomina`. Reutiliza catálogo y lectura de ejecuciones SQL
  existentes; admite informes distintos del 001 y activa controles según sus
  columnas, sin cambiar Resultados de nómina ni su exportación.
- Implementados C01–C16 y perfiles acreditados, decimales con 24 posiciones,
  signos/ocurrencias/periodos explícitos, fuentes parciales y pendientes honestos.
  Se mantienen las discrepancias originales y la identidad inválida de Eurest.
- Decisión de persistencia aprobada: migración 011, esquema 11 y repositorio
  por empresa/sociedad para instantáneas mínimas, fuentes normalizadas, parámetros,
  resultados y revisión. No conserva originales; actualización ERP solo explícita,
  conflictos 409, invalidación de notas afectadas y borrado confirmado. Los backups
  incluyen expedientes y mantienen la política existente de versión exacta.
- Interfaces autenticadas para expedientes, vista previa, incorporación de fuentes
  y exportación Excel. Libro con 23 hojas y evidencia de ejecuciones/entradas;
  sin NIF/cuentas bancarias. Cuerpos y ZIP limitados, comprobación de origen y
  solo tres exclusiones específicas del proxy. Sin llamadas al modelo ni nuevas
  escrituras en PeopleNet.
- Scripts de descubrimiento/verificación de solo lectura con salidas saneadas;
  guía `docs/automatizacion-reunion/IMPLEMENTATION.md` y actualización de los siete
  documentos y anexos para sustituir el diseño efímero por el flujo reanudable.
- Comprobaciones ejecutadas: setup en base aislada; typecheck y build correctos;
  suite completa de 196 archivos con 1.121 pruebas correctas y 2 omitidas.
  Primera suite: una expectativa anterior de sidebar falló al añadir la nueva
  herramienta; corregida y suite completa repetida con éxito. Tras últimos
  ajustes se ejecutaron siete archivos dirigidos: 40 pruebas correctas.
- Contraste sin BD con diez originales y hashes inalterados: nueve métricas
  Mercer con 484 coincidencias cada una; kilómetros 24; apartamentos 57 coincidencias
  y una diferencia; tarjeta 335 coincidencias y una diferencia en cada métrica;
  PPSE mensual 239 coincidencias y cuatro diferencias; gimnasio 42 coincidencias.
- Prueba real en navegador local con datos ficticios: crear, revisar sin cambiar
  delta, recargar/reabrir, añadir fuente de 11.646.303 bytes y descargar libro
  de 23 hojas sin fórmulas ni cabeceras NIF/cuenta bancaria. Temas claro/oscuro;
  viewport 1305 × 703 sin overflow de página. Matriz móvil y piloto PeopleNet
  pendientes; no se ejecutaron los scripts de SQL contra la BD corporativa.
- Lint global sigue fallando por siete avisos previos y formato pendiente en
  618 archivos. Formato dirigido correcto en 51 archivos; se conserva el formato
  histórico de todo/changelog. No se hace limpieza general del repositorio. Fuentes privadas,
  SQLite de prueba, logs, capturas y derivados permanecen excluidos de Git.

## 2026-10-26 - Contratos del cuadre a partir de los Excel originales

- Ampliación documental de `docs/automatizacion-reunion/`: diez originales,
  39 hojas y 42 vistas/rangos nativos revisados; inventario con hashes,
  correspondencias y fórmulas en SOURCES, CONTROL_CONTRACTS y VALIDATION.
  Actualizados los siete documentos anteriores con estados reales de Q01–Q15.
- Por decisión expresa del usuario, la ubicación propuesta pasa a herramienta
  standalone `cuadre-nomina`, `/tools/cuadre-nomina`, en sidebar como Registro
  Retributivo. Las nóminas actual/anterior seguirán leyendo SQL existente.
  No se han registrado rutas, APIs, herramientas, migraciones ni código de producto.
- Dieciséis controles: Gimnasio C16, dos conceptos DT/DU de anticipos, nueve
  cruces Mercer, tres métricas de comisiones, ambos orígenes de tarjeta y PPSE
  embebido. Casos sintéticos por control, perfiles de bloques/ocurrencias y
  plantillas propuestas para excesos, cuotas y excepciones pendientes.
- No se ocultan diferencias: copias distintas del mismo periodo, rangos
  incompletos, errores, una identidad inválida, fórmulas de comidas con
  excepciones y discrepancias del calendario PPSE. El diseño declara cobertura
  parcial hasta confirmar las fuentes/reglas concretas; no se inventan causas.
- Carpeta de originales añadida a `.gitignore` antes del análisis; derivados
  en `/revision_video/`, ya excluido. Lectura estática y Excel nativo en modo
  manual/solo lectura, sin refrescar vínculos, recalcular ni guardar. Huellas
  de los diez originales verificadas sin cambios. Sin consultas ERP reales
  ni envío de archivos a servicios externos de análisis.
- Suite final `npm test -- --maxWorkers=2`: 191 archivos, 1.097 pruebas pasadas
  y 2 omitidas. Primera ejecución: un fallo de detección de procesos en
  `hire/excel.test.ts` al solaparse con la inspección Excel; cerrada la instancia,
  suite completa repetida correctamente. No se modificaron pruebas ni código.
- `npm run typecheck` y `npm run build` ejecutados: build compila y falla
  después, como typecheck, por tres referencias obsoletas de
  `.next/dev/types/validator.ts` a rutas IA eliminadas del Registro Retributivo.
  Formato de los diez documentos, enlaces, huellas y `git diff --check`
  comprobados. `npm run lint` ejecutado: siete avisos anteriores de oxlint
  y fallo de formato global en los mismos 631 archivos pendientes; los diez
  documentos de esta entrega pasan su comprobación de formato específica.

## 2026-10-26 - Análisis de reunión y especificación del cuadre de nómina

- Documentación únicamente: `docs/automatizacion-reunion/{SPEC,AS_IS,TO_BE,
WORKFLOW,ARCHITECTURE,ROADMAP,OPEN_QUESTIONS}.md`. Reconstrucción con
  evidencias E01–E26, quince controles, contratos pendientes y propuesta
  `payroll.reconcile` en Nóminas. No se ha registrado ni implementado la acción.
- Reunión de 70:40 transcrita con Whisper local en GPU y revisada visualmente:
  15 segmentos, 848 capturas periódicas, 169 cambios y 46 detalles. Entorno
  aislado; sin servicios externos de análisis ni consultas reales a PeopleNet.
  `/revision_video/` excluido antes de generar derivados; sin material privado
  versionado. Manifiesto, huella y avances conservados allí.
- Suite completa `npm test -- --maxWorkers=2`: 191 archivos correctos,
  1.097 pruebas pasadas y 2 omitidas. Formato de los siete documentos y enlaces
  comprobados; `git diff --check` correcto. Exclusión comprobada con
  `git check-ignore` y `git ls-files revision_video` vacío.
- `npm run lint` ejecutado: siete avisos anteriores de oxlint; falla formato
  global en 631 archivos, también antes de añadir estos documentos.
  `npm run typecheck` falla por tres referencias generadas obsoletas en
  `.next/dev/types/validator.ts` a rutas IA eliminadas del Registro Retributivo.
  `npm run build` compila y falla después en esas mismas referencias. No se
  alteró código ni la caché de desarrollo para ocultar esos fallos previos.
- Pendientes reales: originales externos, fórmulas/vigencias completas,
  autorización de acceso de la nueva acción y contraste en VM. El diseño
  mantiene SQL en SELECT, sociedad del servidor, revisión humana, datos
  operativos fuera del chat y nuevas escrituras ERP fuera del alcance.

## 2026-10-22 - Excel del listado de usuarios

- `/tools/users/list`: botón «Exportar a Excel» que descarga lo filtrado por la
  búsqueda (sin búsqueda, todos los usuarios de la sociedad activa).
  `POST /api/users/export` (Node.js, requiere sesión) recibe solo el texto de
  búsqueda, vuelve a leer con `listMeta4Users`, aplica el mismo filtro
  (`list-filter.ts`) y no guarda ficheros.
- Pruebas dirigidas: 7 archivos, 28 correctas. Typecheck correcto.
- Segunda hoja «Detalle»: una fila por persona filtrada con todos los campos
  del diálogo de detalle (mismas SELECT de `getPeopleNetEmployeeDetail`, 8 en
  paralelo), correos y una columna «Incidencia» si la ficha no se pudo leer.
  El formato de la ficha se mueve a `employee-detail-view.ts`, compartido con
  la acción del diálogo. 15 archivos de prueba, 97 correctas; typecheck correcto.

## 2026-10-22 - Registro Retributivo desde PeopleNet por periodo

- Registro Retributivo: nuevo origen «Desde PeopleNet» junto a la subida de
  ficheros (que no cambia). Se eligen meses y matrículas opcionales y se
  analizan las nóminas y el registro de la sociedad activa sin subir nada.
- El registro se reproduce en servidor solo con `SELECT`
  (`src/features/registro-retributivo/peoplenet`): el LN4 de
  `SSP_PROCESS_ACUM` y de las normas se leyó del diccionario de PeopleNet
  (`M4RCH_RULES3`, `M4SSP_IR_X_TIPO_NORMA`) y se tradujo (horas de convenio,
  última paga, `COEF_A`, reglas por casilla y columnas por objeto). Los recibos
  salen de la plantilla `RECIBO` (`getPayrollReceiptsForSociety`) con los
  mismos meses imputados y se enlazan con los conceptos por columna física.
- Contraste con `reg.xlsx` (CYC, 2025, 1023) con `npm run retributivo:verify`,
  que solo imprime recuentos: 18/18 bloques y 84/84 conceptos idénticos.
  Cuadre Reg. y la comparativa de normalizados funcionan en este modo;
  Agrupaciones y «Última situación» siguen saliendo solo del Excel.
- Typecheck y build correctos. `npm run lint`: oxlint sin errores (quedan
  avisos de funciones sin usar en `export/exportExcel.ts`); `oxfmt --check`
  sigue fallando en el repo como antes. `npm test`: 1085 pruebas correctas y 5
  fallos en `meta4/config.test.ts`, `meta4/hire/excel.test.ts` (3) y
  `meta4/hire/hire-path.test.ts`, zona ajena al Registro, no revisada aún.

## 2026-10-22 - Registro Retributivo sin IA e Inicio sin acciones pendientes

- Registro Retributivo: se elimina toda la IA (Gemini). Fuera el panel
  «Explicación IA» de Personas y Cuadre Reg., la etiqueta «IA disponible», las
  rutas `/api/registro-retributivo/{explain,ai/status,ai/test}`, `ai/`, los
  ajustes `enableAIByDefault`/`autoExplainOnOpen`/`aiModel`, `enableAI`/`aiModel`
  del análisis, el criterio IA del resumen y la dependencia `@google/genai`.
  El chat global no cambia.
- Ajustes del Registro Retributivo: se elimina la pestaña Privacidad. El Excel
  exportado ya no lleva las filas «IA» ni «Privacidad».
- Inicio: con «Ocultar textos de desarrollo» se oculta el interruptor «Solo
  disponibles» y solo se listan las acciones implementadas.
- Pruebas dirigidas: 19 archivos, 132 correctas y 2 omitidas. Suite completa
  antes del ajuste de la prueba del launchpad: 187 archivos correctos y uno
  corregido después. Build correcto; oxlint sin errores (avisos previos);
  `oxfmt --check` sigue fallando en todo el repo, como antes. Typecheck solo
  falla en `.next/dev/types`, generado por el servidor de desarrollo y obsoleto.

## 2026-10-21 - Lectura real del calendario de festivos

- El volcado de la VM `4ecf5815` confirma los nodos auxiliares, correspondencias
  físicas y el componente de calendario `TA001`. Se conecta la lectura SQL de
  asignaciones de rol, centro y país a la vista anual existente, sin GTA.
- Sociedad y matrícula propia proceden del servidor; SELECT parametrizadas,
  fechas civiles, corrección y vigencias de asignaciones, ubicaciones y dirección.
  Sin SOAP, escrituras en PeopleNet ni persistencia de resultados.
- Se aceptan asignaciones idénticas o cambios sin solape. Roles principales
  múltiples, centros sin resolver y calendarios incompatibles producen error
  visible: la prioridad nativa de APPLYTABLE sigue sin código documentado y no
  se sustituye por una regla supuesta. Contraste real pendiente (`verified: false`).
- Nuevo modo `portal:verify -- festivos <sociedad> <matrícula>`: mismo lector,
  solo recuentos/estado, sin valores personales ni ficheros. Columnas añadidas
  a la verificación SQL general. Se mantienen los archivos recibidos de la VM.
- 72 pruebas dirigidas correctas en 9 archivos y revisión de navegador con sesión debug y
  SQLite temporal: navegación, recarga, claro/oscuro y cuatro tamaños, sin
  overflow ni errores/avisos de consola; muestra visible al ocultar textos técnicos.
- Typecheck, build, lint/formato dirigidos y diff correctos. Suite final sin
  `hire/excel.test.ts` (bloqueo Excel COM previo), dos workers y límites de 20 s:
  189 archivos, 1080 correctas y 2 omitidas. Lint global ejecutado con siete
  avisos y formato anterior pendiente. Documentación regenerada, manteniendo
  las referencias Meta4 también en el contrato SQL. CLI comprobada con argumentos
  inválidos y sin configuración; comparte el lector sin cargar Next.js.

## 2026-10-21 - Extracción de la asignación del calendario

- Revisada la salida de la VM (`4fd97f2d`): confirma CARGA, BUSQUEDA,
  GENERADIAS y APPLY, pero omite los nodos auxiliares de `SCO_APPLYVAL_CALEN`.
  GENERADIAS marca las fechas de calendario dentro de la asignación sin
  añadir un filtro por tipo de día; falta acreditar la asignación y vigencias.
- Extractor de formato 2 con recorrido de objetos auxiliares y todos sus nodos,
  TI heredadas/usadas, metadatos de dimensión/grupo y métodos nativos.
  Los ciclos y las consultas repetidas se controlan; los consumidores ajenos
  y las claves numéricas no amplían la lectura. Las omisiones de nodos,
  reglas, campos, columnas o límites se advierten y producen código de error.
- Se mantiene exclusivamente SELECT parametrizada de diccionario/esquema,
  sin ejecutar LN4 ni leer valores de empleados. Conservada la salida recibida;
  pendiente ejecutar de nuevo en la VM y cerrar la integración real.
- Verificación: 38 pruebas dirigidas (5 archivos), typecheck y build correctos;
  lint/formato dirigidos y diff correctos. Lint global ejecutado con siete
  avisos y formato previo pendiente. Suite completa detenida sin finalizar
  con Excel COM incluida; sin `hire/excel.test.ts`, con dos workers y timeout
  de 20 s: 187 archivos, 1056 pruebas correctas y 2 omitidas. CLI con sociedad
  inválida y reproducción del volcado recibido comprobados. Sin nueva revisión
  de navegador ni consultas reales a PeopleNet.

## 2026-10-21 - Calendario anual de festivos

- Vista propia en «Mi tiempo de trabajo»: doce meses del año actual en
  Europe/Madrid, domingo primero, seis semanas y estados accesibles de festivo
  y fin de semana. Presentación adaptable con los tokens claros/oscuros.
- Muestra ficticia exclusivamente con sesión debug de desarrollo; sin consultas
  SOAP/PeopleNet ni persistencia. El aviso no se oculta con los textos técnicos.
- Retirada la lectura genérica basada en GTA, que no reproduce la asignación
  acreditada del original. La integración real queda como dependencia visible.
- Nuevo extractor `portal:holidays-discover`: exclusivamente SELECT sobre el
  diccionario Meta4 y metadatos de columnas. Guarda código LN4 sin ejecutarlo,
  herencia, conectores y correspondencias en archivos locales; sin valores de
  empleados, escrituras ni cambios de esquema. Pendiente ejecución en la VM.
- Verificación: 36 pruebas dirigidas de festivos, typecheck y build correctos;
  navegador en claro/oscuro a 1440/1024/768/390 px, navegación y recarga con
  sesión debug y SQLite temporal, sin overflow ni errores de consola.
- Suite global detenida tras más de seis minutos sin finalizar (Excel COM
  incluido, bloqueo previo documentado), con un fallo del formulario de alta
  sin cambios. Repetición excluyendo únicamente `hire/excel.test.ts`,
  con dos workers y timeout de 20 s: 187 archivos, 1054 correctas y 2 omitidas.
  Lint global conserva siete avisos y formato previo pendiente; lint/formato
  dirigidos correctos. Documentación generada, diff y estado Git revisados.

## 2026-10-20 - Importes reales del certificado de retenciones

- El certificado se genera con los datos de PeopleNet: registros tipo 2 del
  modelo 190 del perceptor (`M4SSP_REGTIP2_190`) de la ejecución de certificado
  (`M4SSP_TMP_190`), como `SRSP_RP_CERT_RET` en `CYC_RP_CERT_HAB_2024/2025`; antes
  de 2024, el último 190 enviado y su complementaria.
- `certificates/compute.ts` traduce `SSP_CALC_EMPLEADOS`: rendimientos del
  ejercicio, IL, atrasos y reintegros, dietas, rentas exentas, reducciones,
  actividades económicas, premios, derechos de imagen y montes públicos.
  Pagador, firmante y población desde `STD_LEG_ENT` y su dirección.
- La firma escaneada del diseño del informe se dibuja en la página 2. El PDF
  encadena todos los certificados del ejercicio (dos páginas cada uno).
- Los años con 190 declarado se añaden al selector; si falla alguna lectura se
  muestra el estado pendiente sin inventar importes.

## 2026-10-20 - Descubrimiento dirigido del certificado de retenciones

- El descubrimiento general en la VM no encontró T3 `CSP_RP_CERT_HAB` ni
  `SSP_RP_C_HABERES`. Nuevo `npm run portal:certificate-discover -- <sociedad>`
  que busca en el diccionario los T3, nodos y la definición del informe
  `CYC_RP_CERT_HAB*` y escribe `docs/portal/implementacion/certificado-descubrimiento.{md,json}`
  (metadatos y recuentos, sin valores de empleados).
- `scripts/portal/meta4-dictionary.ts` reúne la resolución de nodos que antes
  vivía en `resolver-tablas.ts`, sin cambiar su salida.
- Typecheck y lint correctos; ejecución real pendiente en la VM.

## 2026-10-20 - Certificado de retenciones con vista previa y PDF

- Nueva vista `certificates` para `empleado.retribucion.certificados`, enlazada
  también desde Aplicaciones internas como «Certificado de Haberes». Reproduce
  el selector de años del original, previsualiza el certificado y lo descarga
  con el mismo fichero (`GET /api/portal/certificates/pdf`).
- `src/lib/portal/certificates`: plantillas en blanco de `CYC_RP_CERT_HAB`,
  mapa tipado de casillas con las posiciones del original, formato de importes
  (`120010,76`, cero en blanco), fecha de expedición y firmante.
- Años de `STD_HR_PERIOD` desde 2015 y PDF guardados de `CSP_CERT_DOC`, que
  tienen prioridad; la ruta de documentos admite `inline=1` para verlos.
- Acción de Inicio «Consultar certificado de retenciones» por matrícula; el
  buscador de proyecciones acepta textos propios en lugar de duplicarse.
- Las casillas de `SSP_RP_C_HABERES` siguen pendientes de resolver en la VM
  (`CERTIFICATE_DATA_SQL`); sin ellas no se inventan importes.
- Typecheck, build y suite (181 archivos, 1003 pruebas, sin el test de Excel
  COM) correctos; oxlint sin errores. Revisado en el navegador con sesión debug.
  Sin comprobar datos reales en Meta4/VM.

## 2026-10-20 - Ocultación de textos de desarrollo desde Apariencia

- Nuevo interruptor «Ocultar textos de desarrollo» en el diálogo de Ajustes y
  `/settings`, activado por defecto, persistente por navegador e inicializado
  antes del primer pintado, sin APIs ni migraciones nuevas.
- Los bloques técnicos del portal y de los módulos, avisos de conexión,
  referencias Meta4, dependencias P01–P09, detalles de escrituras bloqueadas,
  notas y controles de prueba se ocultan también del foco y del árbol
  accesible. Los originales se recuperan al desactivar la preferencia.
- Ayudas funcionales y columnas técnicas identificadas explícitamente;
  errores, validación, acceso, avisos de información incompleta y muestras
  ficticias conservados. Las acciones futuras siguen bloqueadas. Retirada la
  descripción del color de acento y corregido el cierre del menú al abrir
  Ajustes para que no interfiera con el diálogo.
- Pruebas de preferencia, formularios, columnas, teclado, persistencia,
  almacenamiento inaccesible, SSR, hidratación y Strict Mode correctas;
  typecheck y build correctos. Lint global ejecutado con siete avisos previos y
  formato pendiente del repositorio (incluidos CRLF).
- Suite completa detenida por el bloqueo existente de Excel COM; sin ese
  archivo, pase final con 177 archivos correctos, 982 pruebas pasadas y 2
  omitidas, incluida la apertura y uso del diálogo desde el menú.
- Revisión con base temporal y sesión debug: certificado limpio y recuperación
  de sus detalles, persistencia tras recarga, Ajustes en diálogo y ruta,
  formulario que valida sin habilitar el envío y proyecciones identificadas
  como ejemplos. Apariencia sin overflow a 390/768/1440 px, formulario a 390 px
  y certificado en móvil/escritorio; sin avisos ni errores de consola en el
  pase final. Diff y estado Git revisados, `git diff --check` correcto.
  Sin lectura de datos reales ni comprobación en la VM.

## 2026-10-19 - Presentación y comprobación de exportaciones de proyecciones

- PDF siempre A4 apaisado, con todas las secciones y cifras del informe.
  Reutiliza huecos con bloques pequeños en dos columnas, mide textos y filas,
  repite cabeceras en continuaciones y numera las páginas. Las matrices se
  reparten en bloques de hasta ocho pagas con el total anual del servidor.
- Excel con «Resumen» primero (indicadores, distribución y comparativa) y
  «Desglose» íntegro. Cabeceras contrastadas, filas alternas, totales destacados,
  textos ajustados, paneles congelados y formatos de moneda y porcentaje.
- Descargas reales desde los botones de ambas pantallas comprobadas con
  sesión debug de desarrollo: PDF/Excel propios y de otra matrícula/ejercicio,
  sin errores de descarga. Las dependencias existentes se resuelven y el
  build compila; el error de la captura no se reproduce. README documenta
  reinstalar desde el lockfile y reiniciar en el equipo afectado.
- 17 pruebas dirigidas correctas, incluidas descargas con generadores reales,
  datos parciales, 20 pagas, leyendas largas y continuaciones. Revisión visual
  de las 14 páginas PDF de las tres muestras y render de ambas hojas Excel.
  Typecheck, build y lint/formato dirigidos correctos; lint global conserva
  siete avisos previos y problemas de formato ajenos. Producción local arranca
  y valida la protección de rutas/exportación. Pendiente sesión Meta4 en la VM.
- Suite completa detenida al esperar Excel COM del alta (incidencia existente).
  Repetición sin ese archivo, con dos workers: 177 archivos correctos, 972
  pruebas pasadas y 2 omitidas. Diff y estado Git revisados. El primer pase de
  navegador mostró un aviso de hidratación en los SVG de los anillos, cuyos
  componentes no se modifican; las cuatro descargas terminaron correctamente.

## 2026-10-19 - Proyecciones por persona y consulta por matrícula

- El informe de proyecciones construye tablas y gráficas desde los bloques
  grupo/subgrupo de cada persona (`CSP_CARGA`), no desde una plantilla de
  etiquetas. Añade la gráfica de retribución flexible (RI/RFA) y toma la
  compensación total de RQ/RA, con las cifras quinquenales como respaldo.
- Nueva acción «Consultar proyecciones» en Inicio (Informes,
  `/tools/reports/proyecciones`) y bloque equivalente en el inicio del
  portal: abren la proyección propia o la de otra persona por
  matrícula (`?employee=`). Vale cualquier matrícula de la sociedad activa
  (decisión del usuario); la regla de solo equipo se conserva desactivada en
  `PROJECTION_LOOKUP` por si hay que volver a ella. Sin PDF de otra persona.
- Tablas por paga legibles: ancho mínimo por columna (104 px), relleno de
  0,75 rem, importes en una línea y desplazamiento horizontal con el concepto
  fijo; las pagas sin importe muestran «—» (lector: «No informado»).
- Igualado al portal: comparativa de cinco años con RQ/RA de cada proyección
  desde 2018 (`printGrafBar`), nombre desde la cabecera de la proyección,
  tablas por paga con valores absolutos y 0 en pagas vacías, Ayuda Consumo
  de 100 € y etiquetas de `printGrafDoughnut`. Se retira la lectura
  quinquenal del informe. Suite sin Excel COM: 921 correctas.
- Exportación del informe a PDF y Excel en Inicio y en el portal
  (`POST /api/portal/projections/export`), que vuelve a leer en servidor con
  las mismas reglas; el informe de Inicio ocupa la pantalla completa desde xl
  como en el portal. Suite sin Excel COM: 175 archivos, 928 correctas.
- Typecheck, build y 88 pruebas dirigidas correctas. `npm test` cortado a los
  15 min por Excel COM (4 fallos y 2 errores de worker, archivos sin cambios);
  sin `excel.test.ts`: 173 archivos, 918 correctas y 36 omitidas.
  Formato oxfmt aplicado solo a las líneas tocadas (el repo arrastra CRLF).

## 2026-10-16 - Botones desplegables en los inicios del portal

- Empleado y Responsable sustituyen la tabla de apartados por botones con
  iconos grandes sobre fondos de color, sin recuadros grises. Rejilla de una,
  dos o tres columnas; nombres y orden del registro conservados.
- Desplegables no modales con hover, clic/toque y teclado, sin mover el foco
  al pasar el ratón. Escape devuelve el foco y Tab sale del menú; entradas
  táctiles de 44 px, texto completo y ajuste a los límites de la ventana.
- Destinos de grupos filtrados en servidor según la variante, sin enviar
  contexto personal al cliente. IconChip añade tamaño xl y apariencia solid
  con tokens propios, conservando las apariencias anteriores.
- Verificados 23 casos dirigidos, typecheck y build; revisión local con sesión
  debug en 16 combinaciones de perfil, tema y ancho (1440/1024/768/390 px),
  sin overflow ni errores de consola. Menú largo revisado a 390 × 640 px.
- Lint y formato dirigidos de los nueve archivos de código correctos;
  lint global conserva siete avisos y formato pendiente en 511 archivos.
  Diff y estado Git revisados. `npm test` detenido tras más de diez minutos
  en la integración Excel COM ya documentada. Suite sin ese archivo, con dos
  workers: 947 correctas, 2 omitidas y 2 timeouts de 5 s. Los dos archivos
  afectados (sin cambios) pasan al repetir con un worker y 20 s: 31 correctas.
  Pendiente completar Excel COM en un entorno estable.

## 2026-10-16 - Portal agrupado en Herramientas

- Portal pasa a la misma lista de Herramientas, inmediatamente debajo de
  Reg. Retrib., y desaparece su título de sección independiente. Se conservan
  el desplegable, sus opciones, iconos y navegación en escritorio y móvil.
- Nueve pruebas de sidebar, typecheck y build correctos; revisión en modo
  debug con expansión por teclado. Lint dirigido correcto; el global conserva
  siete avisos y problemas de formato previos en 515 archivos.
- Suite completa correcta: 173 archivos, 943 pruebas aprobadas y 2 omitidas.
  Comprobados también menú móvil, barra plegada, diff y estado Git.

## 2026-10-16 - Paneles laterales ajustables y búsqueda del portal

- Drawer de producto y ficha del organigrama con ancho inicial medido a partir
  del contenido y tirador accesible con puntero y teclado. Ajuste manual solo
  durante la apertura, límites según espacio disponible y ancho completo en
  móvil. Las cargas asíncronas recalculan mientras no haya ajuste manual.
- Propiedades adaptadas al ancho del panel mediante container queries, sin
  etiquetas truncadas ni columnas de valores aplastadas. Las tablas mantienen
  desplazamiento dentro de su área solo cuando no caben.
- Conservado el ancho al ampliar el organigrama y corregida la limpieza de
  referencias cuando se desmonta la ventana saliente tras su animación.
- Corregido el error de React del buscador: las notificaciones externas al
  abrir se ejecutan después del commit. Cerrar, cambiar de modo o de workspace
  invalida las consultas pendientes. Opciones del portal disponibles en debug;
  el directorio mantiene su aviso real de falta de sesión Meta4.
- Suite completa: 173 archivos, 941 pruebas correctas y 2 omitidas; 44 pruebas
  dirigidas finales correctas. Revisión en navegador
  con sesión debug, muestras sintéticas temporales y claro/oscuro, escritorio,
  tablet y móvil; arrastre, teclado, reapertura y ampliación. Sin errores de
  consola ni overflow de página en los paneles revisados. Muestras retiradas.
- Typecheck, build, diff y estado Git comprobados. Oxlint y formato de los 13
  archivos de código modificados/nuevos correctos. Lint global ejecutado:
  conserva siete avisos y problemas de formato previos del repositorio.

## 2026-10-14 - Tablas de proyecciones en la disposición original

- Salario convenio y complementos reunidos en una tabla con subtítulos y
  total fijo al final. Orden y disposición del original: variable, base,
  Seguridad Social, manutención; capitales/primas/ayudas en una fila a la
  izquierda; PPSE y aportación definida independientes, flexible y Navidad.
- Clasificación mediante los conceptos y pares de grupo/subgrupo del original,
  sin bloques técnicos automáticos. Salud y Manutención permanecen en los
  gráficos; totales de primas excluyen salud, Navidad y vehículo, como el
  script original. Ausencias y signos conservados.
- Desde 1280 px, tablas ajustadas al ancho disponible sin scroll horizontal,
  con márgenes reducidos y sidebar intacta. Cabeceras sin badges de estado;
  clasificación e importes completos accesibles. En tablet/móvil, scroll
  contenido y concepto fijo. Histórico con columnas de importes legibles.
- Extensión opcional de la tabla beUI para subtítulos a todo el ancho.
  Muestra debug de 20 pagas y textos largos, sin datos personales del PDF.
- Verificación: suite completa de 930 pruebas correctas y 2 omitidas,
  48 dirigidas finales, typecheck y build; revisión de 24 casos de escritorio y
  12 de tablet/móvil. Lint dirigido correcto; el global conserva siete avisos
  y 526 problemas de formato previos. Pendiente el contraste real en la VM.

## 2026-10-14 - Informe de proyecciones del portal

- Modernizada `/portal/empleado/aplicaciones/proyecciones`, también accesible
  desde Retribución, con ejercicio, cabecera propia, resumen y secciones
  continuas. Mantiene todos los conceptos y pagas, distingue reales de
  proyectadas y conserva la descarga del PDF original.
- Anillos beUI para retribución directa y compensación total; comparativa
  quinquenal con escala en euros, controles traducidos, teclado, leyendas y
  tabla de importes. Componentes expuestos por `@/components/system`;
  composition conserva la escala porcentual predeterminada.
- Lecturas parametrizadas actuales e históricas de las tablas originales,
  con sociedad, matrícula y periodo de alta resueltos en servidor. Selector
  validado contra ejercicios propios; datos ausentes, errores y dependencias
  explícitos. No se ejecutan métodos de cálculo ni escrituras ERP.
- Se conservan las diferencias entre haberes, objetivos y compensación, los
  acumulados y el límite de aportación extraordinaria al PPSE. La ayuda de
  consumo exige un importe informado, sin aplicar los antiguos 100 euros.
- Escenarios de desarrollo ficticios completo, parcial y vacío protegidos
  por sesión debug y entorno de desarrollo. Corregida la aparición de arcos
  cuando la preferencia de movimiento reducido se conoce tras hidratar.
- Diseño y documentación del portal actualizados y regenerados. Lecturas
  ampliadas marcadas por verificar en VM: no se afirma paridad económica
  con PeopleNet ni se copian los datos personales del PDF.
- Comprobado: typecheck, build, 924 pruebas de la suite completa (2 omitidas),
  40 dirigidas y regresión adicional del anillo; ocho combinaciones de
  ancho/tema, teclado, recarga e historial. Lint dirigido correcto; el lint
  global conserva siete avisos y 529 problemas de formato preexistentes.

## 2026-10-09 - Inicio: filtro de acciones disponibles

- Switch «Solo disponibles» en la esquina superior derecha de Acciones para
  ocultar las acciones «Próximamente»; estado vacío por módulo.
- Barra de módulos pegada a la lista y separada del buscador.
- Sin la píldora de sociedad/alcance en la cabecera de Acciones.

## 2026-10-09 - Tablas y cards según referencias, nuevo isotipo

- Tablas del sistema sin borde exterior, con cabecera gris redondeada y filas
  separadas por divisores finos. Solo estilos; la lógica no cambia.
- `Surface` con cabecera se presenta como marco suave con título pequeño y
  tarjeta interior; `PropertyList` y `Card` adoptan los mismos tokens.
- Nuevo isotipo «P4» degradado (`/brand/powermeta4-mark.webp`) y favicon
  `src/app/icon.png`; eliminados el SVG anterior y `favicon.ico`.
- La cabecera de la sidebar muestra solo logo y sociedad, sin «Sociedad
  Meta4» y sin selector.

## 2026-10-09 - Resultados de nómina

- Nueva acción «Resultados de nómina» en Informes
  (`/tools/reports/resultados-nomina`). Reproduce en solo lectura «Resultados
  para Informes» de PeopleNet con la sociedad de la sesión: lista las
  ejecuciones, muestra la paga y el resultado (hoja «Datos» e «Informe» por
  centro y empleado) y descarga el Excel
  (`POST /api/reports/payroll-results/export`).
- El resultado se lee de `M4CSP_INF_RESULT1.CSP_RESULTADO` (`~BLOBD\0\0` y
  texto Latin-1 con tabuladores). Las celdas se convierten como Excel; la
  hoja «informe» calcula la tabla de `plantilla_infconnom.xls`.
- Comprobado contra PeopleNet y el Excel de prueba de COLL: «Datos» idéntica
  salvo la posición de una fila e «informe» idéntica. Lista, detalle y Excel
  probados en CYC, IBER y COLL.
- Comprobaciones: typecheck, build y pruebas dirigidas correctas; oxlint sin
  avisos nuevos. Pendiente la revisión visual con sesión Meta4 real.
- Excel con estilo: cabeceras en azul oscuro con filtros y paneles
  inmovilizados, filas alternas, importes `#,##0.00`, fechas dd/mm/aaaa,
  bloque de paga destacado y subtotales y total general resaltados. Los
  valores no cambian; revisado en PDF con datos inventados.

## 2026-10-09 - Consultar quinquenal

- Nueva acción «Consultar quinquenal» en Informes
  (`/tools/reports/quinquenal`). Reproduce en solo lectura el Meta4Object
  `CYC_CONSULTA_QUINQUENAL` de PeopleNet a partir de su traza LDB. Consulta
  todos los empleados computables o una matrícula, muestra la tabla y la ficha
  con los cinco años y exporta el mismo Excel que PeopleNet
  (`POST /api/reports/quinquenal/export`). La sociedad sale del contexto
  operativo.
- Los resultados muestran por defecto todos los campos de cada empleado
  (las 57 columnas del Excel) sin tener que abrirlos uno a uno; «Resumen»
  deja la identificación, el puesto y la retribución y el variable de los
  cinco años. «Ampliar ventana» abre la
  tabla a pantalla completa como el organigrama, conservando vista, empresa,
  búsqueda y orden.
- Las sentencias de la traza se agrupan por empleado en lugar de lanzarse una
  por persona. El nodo `CYC_CONCEPT_PORTUGAL` no se reproduce porque no
  interviene en el resultado.
- Verificado contra PeopleNet y el Excel de prueba de CYC con
  `npm run quinquenal:verify`, que solo imprime recuentos: 595/595 filas y
  57/57 columnas idénticas. El Excel generado coincide en las 34.626 celdas
  comparadas.
- Comprobaciones:
  - Correctos: typecheck, build, pruebas dirigidas (43) y oxlint sin avisos
    nuevos.
  - Suite completa: 831 correctas, 36 omitidas y 5 fallos por tiempo. Son 4
    de Excel COM del alta de personas y `config.test.ts`, que pasa aislado.
  - Pendiente: la revisión visual con una sesión Meta4 real.

## 2026-10-08 - Datos completos del portal y carga compacta de recibos

- Tablas del portal sin «Ver detalle» ni Drawer: muestran todos los campos
  en orden, también etiquetas repetidas y ausencias, con textos y cabeceras
  completos, columnas legibles y desplazamiento horizontal contenido.
  Descargas solo cuando hay documentos. Altura natural hasta siete filas;
  desde ocho, viewport virtualizado de 440 px con medición de alturas reales
  y cabecera, foco visible y acceso al primer/último registro por teclado.
- Fichas Surface con todos los campos en filas, sin resumen ni Drawer;
  cuerpo de hasta 440 px con desplazamiento y descarga independiente.
- La carga muestra tres PDF y «Ver todos (N)»: Modal beUI de hasta 640 px,
  lista de hasta 65dvh y nombres completos, tamaños, estados y eliminación
  mediante FileUploadList exportado por system. El límite visual no retira
  archivos del estado ni del análisis. Se aplica también dentro de Analizar
  otros archivos; Escape cierra solo el modal y devuelve el foco al disparador
  o a Seleccionar carpeta cuando desaparece.
- Retirado únicamente el badge «IA no configurada» de la cabecera del
  Registro Retributivo. Fecha, IA disponible, mensajes operativos y chat
  conservados. Nuevas opciones compatibles, desactivadas por defecto fuera
  del portal; sin cambios en funcionalidades, AppShell, sidebar ni dominio.
- Revisión visual sintética a 1440/1024/768/390 px en claro/oscuro: tablas
  0/1/3/7/8/80 con todos los campos, textos largos y alturas variables; cargas
  0/1/3/4/50. Sin overflow de página ni scroll vertical artificial en las
  tablas cortas. Modal móvil de 358 px sin recorte horizontal; teclado, foco,
  Escape y modal anidado comprobados. Consola sin errores ni avisos.
  Fixtures retiradas y ruta temporal 404; no conexión a la BD.
- Suite completa durante la implementación: 834 correctas, 2 omitidas,
  152 archivos y dos workers; Excel COM sin timeout en esta ejecución.
  Tras los ajustes finales, 69 pruebas dirigidas correctas en 13 archivos,
  incluido movimiento reducido y regresión de FileUpload/tabla de usuarios.
  Typecheck, build y formato dirigido de los 13 archivos de código correctos.
  Lint global: oxlint sin errores y 7 avisos previos; formato previo pendiente
  en 396 archivos, sin fallos en el código modificado. Diff y estado Git
  revisados sin fixtures ni cambios ajenos. Datos/descargas reales pendientes
  de revisión en la VM con Meta4/PeopleNet.

## 2026-10-08 - Tablas compactas y navegación segmentada del portal

- Las tablas de hasta siete registros muestran todas sus filas con altura
  natural; desde ocho conservan la virtualización y el máximo de 440 px.
  Bordes y scrollbar se descuentan solo cuando corresponde. Cabeceras
  suaves, separadores ligeros, tipografía más tranquila y primera columna
  destacada; badges con tonos explícitos y texto mediante tokens existentes.
- Apartados principales subrayados y subsecciones segmentadas con enlaces
  beUI; «Más» mide 320 px, se limita a la ventana y envuelve las etiquetas.
  Página activa, selector móvil, teclado, URLs e historial conservados.
- Grupos de tareas con registros y fichas individuales usan Surface con
  cabecera tenue y filas continuas, sin títulos repetidos. Nuevas opciones
  compatibles de altura, navegación, cabecera y metadatos; valores por
  defecto fuera del portal conservados. Sin cambios en AppShell, sidebar,
  consultas, permisos, cálculos, rutas, descargas, formularios ni validaciones.
- Revisión visual con fixtures sin BD: 64 combinaciones de tamaños
  1440/1024/768/390 px, temas, perfiles y variantes BASE/CYC/IBER/COLL;
  tablas de 0/1/3/7/8/40 filas sin overflow ni scroll en las cortas. Detalle,
  foco, navegación, historial y enlaces de descarga comprobados; consola
  sin errores ni avisos. Fixtures retiradas y ruta temporal devuelve 404.
- Pruebas dirigidas finales: 47 correctas en 9 archivos, incluido movimiento
  reducido. Typecheck, build y formato dirigido de los 15 archivos de código
  modificados correctos; diff y estado Git revisados sin fixtures ni cambios
  ajenos. Suite global con dos workers: 822 correctas,
  2 omitidas y el timeout previo de 180 s de fórmulas de moneda en
  `hire/excel.test.ts`, sin modificar. Las tres pruebas posteriores pasan
  en la suite dirigida. Lint global: oxlint sin errores y 7 avisos existentes;
  continúa el formato previo pendiente en 402 archivos ajenos. Datos y descargas
  reales quedan para la revisión en la VM con Meta4/PeopleNet.

## 2026-10-08 - Portal simplificado con tablas beUI

- Cabecera compacta con ruta, búsqueda y perfiles, sin identidad repetida ni
  metadatos «Datos», «Original», «Variante». Índices, consultas, directorio,
  equipo, unidades, tareas y correos pasan a tablas beUI desde la fachada
  `system`. Resumen adaptable y Drawer con todos los campos; las descargas
  conservan su acceso independiente y las fichas muestran seis campos.
- Formularios en secciones continuas y avisos breves. Métodos Meta4,
  pendientes y notas técnicas en «Ver detalles» cerrado inicialmente;
  validaciones, motivo de bloqueo y envío deshabilitado conservados.
- Navegación medida con página activa visible y menú «Más»; Select beUI
  en móvil o sin espacio. Dock de Acciones centrado cuando cabe. Iconos de
  Herramientas y Portal sin fondo; AppShell y comportamiento de sidebar intactos.
- Controles y ayuda del organigrama dentro del marco, separados del arrastre.
  La ficha móvil ocupa el marco y oculta la cámara. Árbol, nodos, dimensiones,
  gestos, zoom, expansión e historial conservados.
- Sin cambios en contratos, SQL, servicios, permisos, cálculos, rutas ni
  persistencia. Revisión visual temporal con datos sintéticos a
  1440/1024/768/390 px en claro/oscuro y ambos perfiles, CYC/BASE; sin
  overflow de página ni pestañas cortadas. Fixtures retiradas antes del build.
  Pruebas dirigidas: 36 correctas en 8 archivos; comprobación temporal de
  detalle y foco con movimiento reducido correcta.
- Typecheck, build, diff y formato dirigido de los 25 archivos de código
  modificados correctos. Next regeneró los tipos de desarrollo tras retirar
  la vista temporal. Suite completa final con dos workers: 814 correctas,
  2 omitidas y 1 timeout de 180 s en la prueba de fórmulas de moneda de
  `hire/excel.test.ts`, sin cambios (incidencia de Excel COM ya documentada).
  Lint global: oxlint sin errores, 7 avisos existentes; formato global previo
  pendiente fuera del alcance de este rediseño.

## 2026-10-07 - Rediseño visual: cabeceras, sidebar y patrón de detalle

- Sin barra fina por pantalla: `PageHeader` vive en el contenido con chip de
  icono, título, acciones y fila de filtros; el trigger de la sidebar pasa a
  la propia sidebar (en móvil, a la cabecera) y ahora muestra su icono.
- Sidebar reorganizada: sociedad + Buscar + plegar en una fila, Inicio y
  Nuevo chat, Herramientas como sección siempre visible, Portal plegable,
  chips de icono con tono y fondo `sidebar`.
- Chips de color como excepción controlada: ocho tonos en `globals.css` y
  mapas tipados en `src/lib/theme/icon-tones.ts`.
- Nuevos componentes de fachada: `IconChip`, `SidebarToggle`, `DetailHeader`,
  `Section`, `PropertyList` y `StatTile`. Inicio, módulos, chat, Ajustes,
  Portal, Usuarios, Alta, Consultar nómina y Registro Retributivo los usan;
  se eliminan títulos duplicados entre cabecera y contenido. Rutas, stores,
  acciones y Route Handlers sin cambios.
- Comprobaciones: typecheck, build, `git diff --check` y oxlint (solo los 3
  avisos previos de `exportExcel.ts`) correctos; formato correcto en los
  archivos nuevos. Suite sin los tests de Excel COM y backups (bloqueados en
  este equipo): 779 correctas, 2 omitidas y 1 timeout bajo carga en
  `tools-command-palette` que pasa en aislado. Revisión en navegador local a
  1440 y 390 px sin overflow.

## 2026-10-07 - DPAPI inicializado una vez por proceso

- Con `next dev --webpack` cada ruta instanciaba `src/lib/security/dpapi.ts`
  y volvía a registrar `DATA_BLOB` en `koffi` (externo y compartido), que
  lanzaba `Duplicate type name`. El portal no podía descifrar el perfil Meta4
  y mostraba «No se ha podido leer tu perfil Meta4» al desplegar equipos y en
  las fotografías. El runner se guarda ahora en `globalThis`.
- `npm run dev` y `npm run build` (Turbopack) se bloqueaban: el loader
  PostCSS agotaba su plazo porque Tailwind escaneaba `clon_portal` (33.518
  archivos versionados), `fuentes`, `docs` y `manuales`. `globals.css` los
  excluye con `@source not`; `/login` vuelve a compilar con Turbopack.
- Comprobaciones: typecheck y build correctos; pruebas de
  `src/lib/security` correctas (7 en 2 archivos). Suite completa: 740
  correctas, 36 omitidas y 5 fallidas en `hire/excel`, más fallos en
  `backups/backup` y `hire/hire-path` por procesos Excel COM bloqueados en
  este equipo (no relacionados con el cambio). Lint global falla por
  formato previo (oxfmt sin configuración, 1882 archivos).

## 2026-10-06 - Organigrama interactivo con expansión de equipos

- El selector abre un lienzo HTML/SVG con arrastre, zoom al puntero entre
  20–200%, dos dedos, teclado y controles de centrado y ajuste. La distribución
  reserva cada subárbol, mantiene visible la persona desplegada y omite ciclos.
- Cada equipo se carga al desplegarlo, sin sustituir los niveles anteriores.
  Se conservan ramas, lecturas y expansiones al contraer; carga, error con
  reintento y vacío tienen estados explícitos. `equipos` restaura ramas
  alcanzables mediante recarga e historial, separado de `ramas` del selector.
- Nombre y foto abren una ficha pública lateral. Modal `viewport` conserva
  cámara, equipos y ficha, con Escape, foco contenido y retorno al disparador.
  En móvil, la ficha ocupa el lienzo y lo deja inactivo hasta cerrarse.
- APIs de jerarquía y ficha autenticadas, sociedad e identidad del servidor,
  `COMPUTA = '1'`, SELECT parametrizadas y no-store. Cambio de raíz o contexto
  cancela cargas y descarta respuestas tardías. Sin dependencias nuevas ni
  persistencia de personas; fotografías e iniciales reutilizadas.
- Navegador local con datos sintéticos: arrastre, rueda, cuatro niveles,
  ficha, ventana, foco, Escape, recarga, historial y tamaños de escritorio,
  tablet y móvil sin overflow. Vista temporal retirada antes del build.
  Gestos táctiles comprobados con PointerEvent en pruebas, sin dispositivo
  físico. Lecturas y fotografías reales pendientes en la VM (P08).
- `portal:docs` regenerado (192 pantallas). Suite completa con cuatro workers:
  803 correctas y 2 omitidas en 148 archivos; pruebas finales dirigidas:
  31 correctas en 6 archivos. Typecheck, build y comprobaciones Git pasan.
  Lint y formato del código cambiado pasan; lint global conserva 7 avisos
  previos y formato pendiente en 402 archivos.

## 2026-10-06 - Organigrama visual y retirada de la página interna

- Aplicaciones Internas conserva la sección y abre Organigrama en todas las
  sociedades. Se retiran las dos páginas internas del registro, Inicio y
  búsqueda; sus URLs redirigen antes del 404. Desaparece `showInPrimaryNav`.
- Las personas del árbol abren su jerarquía y equipo directo en la misma ruta
  con `persona`; subir, abrir otro equipo y volver mantienen filtro y ramas
  en URL. Quién es Quién conserva sus fichas. Gráfico con líneas y tarjetas,
  scroll contenido, foco y centrado al abrir o redimensionar.
- Lectura de ORO por sociedad del servidor y `COMPUTA = '1'`, sin elegir
  responsables contradictorios ni dibujar autorreferencias. Fotos autenticadas
  desde el contrato original, esquema físico comprobado antes de leer, BLOB
  Meta4, MIME por contenido PNG/JPEG y no-store. Avatar con fallback y nueva
  lectura al cambiar de sociedad aunque coincida la matrícula.
- Navegador local comprobado con datos sintéticos: redirecciones, búsqueda,
  navegación del responsable, subir/bajar/volver, filtro, expansión, recarga,
  historial, teclado, sidebar/Sheet y tamaños 1440/1024/390 px sin overflow.
  Vista temporal retirada antes del build. Falta validar datos y fotografías
  reales en la VM (P08); PeopleNet no está configurado en este entorno.
- `portal:docs` regenerado con 192 pantallas. Typecheck y build correctos;
  revisión dirigida de lint/formato correcta. Lint global conserva 7 avisos
  y 404 archivos con formato previo pendiente. La primera suite completa tuvo
  784 correctas, 2 omitidas y 2 timeouts en otras herramientas, que pasan en
  repetición dirigida. Suite completa repetida con cuatro workers: 787
  correctas y 2 omitidas en 145 archivos. Las últimas comprobaciones de
  navegación pasan (18 pruebas en 3 archivos); diff revisado sin errores.

## 2026-10-06 - Pestañas del portal dentro de cada página

- Aplicaciones Internas conserva su página, URL, búsqueda y acceso de sidebar,
  pero oculta su pestaña superior mediante `showInPrimaryNav: false`. En esa
  página las otras pestañas quedan sin seleccionar.
- Pestañas principales subrayadas en la cabecera; subtabs pill compartidas
  mediante `FeatureHeader`, entre título/descripción y metadatos, para empleado
  y responsable. Solo se muestran si hay varias páginas disponibles, con enlaces
  reales, selección por URL, foco y navegación por teclado.
- Diseño y documentación de navegación actualizados; `portal:docs` regenerado
  (194 pantallas). Pruebas dirigidas: 17 correctas; suite completa: 758 correctas
  y 2 omitidas. Typecheck, build y diff correctos. Lint global conserva 7 avisos
  y 406 archivos con formato previo pendiente; revisión dirigida correcta.
- Comprobados ambos perfiles en modo desarrollo, recarga e historial, búsqueda,
  sidebar y tamaños de escritorio, tablet y móvil sin overflow horizontal.
  CYC/BASE cubiertas con contexto sintético; falta verificación con sesión Meta4
  viva. Durante la prueba apareció un aviso de hidratación al encadenar
  recarga/historial; el recorrido secuencial en ambos perfiles pasó. La búsqueda
  conserva su aviso previo de actualización durante render.

## 2026-10-06 - Portal organizado como el original

- Sidebar del empleado y responsable con las secciones del portal español;
  pestañas superiores para apartados y una segunda fila para sus subpáginas.
  Selección por URL, enlaces directos, recarga e historial. Inicio, breadcrumbs
  y búsqueda consumen la misma jerarquía tipada; no hay favoritos del portal.
- Se conservan las rutas previas y se añaden accesos contextuales con sección
  activa propia. La primera página disponible se resuelve con la variante del
  servidor. Las distintas versiones y parámetros originales mantienen destinos
  separados.
- Datos profesionales, cuentas, beneficios, carrera, evaluación, formación y
  validaciones muestran su contenido específico. Las peticiones agregadas del
  responsable se filtran por tipo fijo dentro del equipo del servidor; el
  historial de beneficios incluye también periodos finalizados.
- Formularios y estructuras respaldados por JSP, con validaciones y envío ERP
  bloqueado. Los menús dinámicos y cuestionarios sin contrato muestran su
  dependencia. Se mantienen lecturas y descargas existentes, sin datos inventados
  ni almacenamiento personal nuevo.
- Documentación de navegación y `portal:docs` regenerados (194 pantallas).
  Pruebas del portal y sidebar: 102 correctas; typecheck, build y diff correctos.
  Revisión local de ambos perfiles y tamaños de pantalla en modo desarrollo;
  datos y descargas vivos pendientes de sesión Meta4. Lint global conserva
  problemas previos de formato; el chequeo dirigido del cambio pasa.
- Suite completa: 753 pruebas correctas, 2 omitidas y un timeout de 5 s en
  backups; sus 6 pruebas pasan al repetirlas solas. Excel COM pasa. Suite sin
  Excel COM: 744 pruebas correctas y 2 omitidas. La expectativa de referencias
  de vacaciones se actualiza a la consulta separada y pasa.

## 2026-10-05 - Portal conectado a PeopleNet en solo lectura

- La cabecera del portal decodifica las entidades XML del perfil Meta4.
- Nuevo lector `sql`: cada apartado reproduce la sentencia original de su nodo
  Meta4, resuelta del diccionario por `scripts/portal/resolver-tablas.ts`
  (`docs/portal/implementacion/lecturas-sql.md`). Todas pasan por
  `assertReadOnlySql` y solo reciben parámetros del servidor.
- 71 de 76 pantallas y las 87 consultas conectadas: datos personales y
  profesionales, CV, IRPF, cuentas, recibos, certificados, proyecciones,
  paquete salarial, préstamos, beneficios, vacaciones, ausencias, GTA,
  formación, evaluación, carrera, movilidad, contactos y todo Responsable.
- Descarga de los PDF que PeopleNet guarda (recibos, certificados y
  proyecciones) en `GET /api/portal/documents/[kind]`, siempre de la matrícula
  de la sesión.
- Responsable abierto con el equipo de la jerarquía de ORO, calculado en la
  base desde la matrícula del servidor (`SNTC_AD_POPULATION` llega vacío por SOAP).
- `npm run portal:verify -- consultas <sociedad> <matrícula>` ejecuta todas las
  consultas e imprime solo recuentos. Ninguna escritura se ha habilitado.

## 2026-10-05 - Unificación de davidev y salvadev en main

- `main` incorpora `davidev` (portal, alta y rendimiento) y `salvadev`
  (filtros, retroactivos y descarga de nóminas). Conflictos de tests del alta
  resueltos con la versión de `davidev`, que incluye la de `salvadev`.
- El portal usa `getPayrollReceiptRange` con todas las pagas y solo la paga
  actual, igual que antes de los filtros. `PayrollReceiptRange` muestra la
  descarga solo si recibe `parameters`; el portal no la muestra.
- Typecheck y build correctos. Suite: 129 archivos correctos, 1 omitido y
  2 con fallos: backups (pasa aislado, 6/6) y Excel COM real (agota tiempo
  también aislado; sin cambios en ese código respecto a `davidev`).

## 2026-10-05 - Correcciones y lecturas disponibles del portal

- Directorio y organigrama agrupan sociedad/matrícula, conservan asignaciones
  distintas y cuentan personas únicas. Búsquedas descartan respuestas obsoletas
  y resultados de otra sociedad, con errores y cargas explícitos.
- Identidad admite duplicados equivalentes y conserva ceros iniciales; usuarios
  contradictorios o fallo de comprobación configurada impiden datos personales.
  Mi ficha muestra ambigüedad ante fichas distintas y carga correos por separado.
- SOAP usa metadatos Java/WSDD para RPC/encoded y wrapped/literal, argumentos,
  namespaces, tipos y nulos; interpreta arrays y referencias Axis id/href.
  Mantiene la sesión autenticada, clasifica faults y contratos incompatibles,
  y conserva los errores inesperados con diagnósticos sin valores personales.
- Apartados con lectores tipados y estados reales: correos, cuentas vigentes
  reutilizando el contrato de recibos y estado civil actual ORO. Los campos sin
  valor indican «No informado». Tareas separadas por grupo; población distingue
  la lectura SOAP de la carga SQL. Beneficiario, IRPF, grupo/nivel y consultas
  sin contrato suficiente conservan dependencias explícitas.
- Documentación regenerada: 76 pantallas, contraste estático de variantes e
  inventario por apartado. Verificador ampliado con columnas SQL, duplicación
  agregada y serialización/argumentos WSDL; checklist en
  `docs/portal/implementacion/prueba-vm.md`. Integración real pendiente de VM.
- Typecheck, build y `git diff --check` correctos; estado Git revisado.
  `npm test -- --maxWorkers=4 --reporter=verbose`: 128 archivos, 670 pruebas
  correctas y 2 omitidas, incluido Excel COM real. La primera ejecución se
  interrumpió sin resultado; la segunda terminó correctamente. Lint ejecutado
  con los siete avisos y 360 archivos con formato pendiente previos.
  Navegador debug: mi ficha a 375/800/1440 px y cuenta a 375 px sin overflow,
  con escritura ERP deshabilitada. Se conserva `davidev` y el alcance sensible
  del responsable cerrado.

## 2026-10-02 - Portal del empleado y del responsable en /portal

- Nueva sección `/portal` para CYC, IBER y COLL, empleado y responsable,
  generada desde un registro tipado único de 76 pantallas que enlaza cada una
  con sus fichas de `docs/portal`, su JSP de origen y su contrato.
- Sociedad, variante e identidad se resuelven en servidor; la identidad exige
  `clave_Self` coherente y una única ficha ORO. Lecturas reales: directorio,
  ficha, organigrama, mi ficha, mis recibos, tareas PGCO y población
  SNTC (datos sensibles del equipo cerrados hasta verificar el alcance).
- Formularios del portal completos con las validaciones del original y el
  envío bloqueado mostrando el método Meta4 y su pendiente; las lecturas sin
  contrato muestran su dependencia. Sin escrituras ERP nuevas.
- Contratos SOAP generados desde `clon_portal`, guardia `SELECT` para
  PeopleNet y scripts `portal:docs`, `portal:soap-catalog`,
  `portal:discover` y `portal:verify` (los dos últimos, para la VM).
- Shell con `SectionNav`, breadcrumb y conmutador de perfil; grupo «Portal» en
  la sidebar y modo «portal» de Ctrl+K.
- Verificación: `npm run typecheck`, `npm test` (120 archivos; 635 correctas y
  2 omitidas), `npm run build`, `git diff --check` y `git status --short`
  correctos. `npm run lint` mantiene los siete avisos y archivos con
  formato pendiente previos (360); los archivos nuevos y los modificados
  que antes pasaban, formateados y sin avisos.

## 2026-10-02 - Incorporación íntegra de clon_portal a Git

- Se incorpora la copia original completa del portal por petición expresa,
  también sus fotografías, en el repositorio público y la rama `davidev`.
  Los originales no se editan, mueven ni renombran.
- Los 33.518 archivos y 528.948.252 bytes coinciden con el índice Git, sin
  omisiones ni cambios de bytes. `.gitattributes` conserva saltos de línea y
  espacios; se habilitan rutas largas en este checkout y se documenta cómo
  recuperarlas en Windows. El recuento anterior omitía un HTML de caché cuya
  ruta superaba el límite habitual; no cambia la cobertura funcional.
- La copia queda excluida de TypeScript, oxlint y oxfmt. README y documentación
  del portal enlazan ahora las fuentes versionadas; no se crea `/portal` ni se
  añaden permisos, APIs u operaciones ERP.
- Verificación: typecheck, tests (109 archivos; 603 correctas y 2 omitidas),
  build y `git diff --check` correctos; estado Git revisado. Lint mantiene los
  siete avisos y 362 archivos con formato pendiente previos. Formato dirigido
  de los archivos modificados que antes pasaban, correcto.

## 2026-10-02 - Documentación para clonar el portal corporativo

- Nueva especificación `docs/portal/` para CYC, IBER y COLL, empleado y
  responsable, con entrada para IA, guías de recorrido y fichas técnicas por
  ruta y contenido de variante. Se propone una sección futura `/portal`
  integrada en la sesión y sociedad operativa del servidor.
- Inventario y matrices relacionan fuentes, hashes, duplicados, dependencias
  y cobertura estática. Los manuales se referencian por página física;
  publicación, permisos, reglas y contratos del servidor quedan trazables.
- Documentadas reutilización de servicios/componentes, secuencia y criterios
  de aceptación. Los originales se conservan; no se añaden rutas de aplicación,
  APIs, persistencia ni escrituras ERP. README enlaza la entrada documental.
- Cobertura: 771 rutas principales y 343 dependencias adicionales en 1.114
  fichas técnicas, 40 diccionarios españoles y guías por dominio. Verificados
  37.218 enlaces locales, sin enlaces/anclas inválidos ni fuentes funcionales
  sin evidencia; hashes de los 2.090 originales funcionales conservados.
- Verificación: typecheck, tests (109 archivos, 603 correctas y 2 omitidas),
  build y `git diff --check` correctos; status conserva `davidev` y solo los
  cambios documentales. Formato de `docs/portal` correcto. Lint global falla
  por 362 archivos con formato pendiente y siete avisos previos, incluidos
  problemas de formato ya presentes en HEAD de todo/changelog.

## 2026-09-30 - Proyecto del alta, validaciones por campo y rechazos de PeopleNet

- El alta fallaba por «Proyecto» vacío: CZ debe llevar el valor de lista
  `centro|proyecto`. Se escribe siempre `000000|000000` (único valor probado,
  decisión del usuario) y Proyecto pasa a solo lectura; se retira el catálogo
  `costCenter` del formulario y del payload.
- La copia limpia IM (`CSP_FUSION_ID` de la persona de ejemplo) y deriva del
  IBAN o de «Otro formato» todas las partes bancarias IB/IC/IE/ID/HZ/IA/IF/II.
- Validación completa y compartida: `collectHirePersonIssues` devuelve todos
  los problemas por campo; el formulario los muestra junto a cada control,
  cuenta los de cada pestaña y lista un resumen. Nuevas reglas de documento,
  teléfonos, CP, NUSS, fechas, números, pares condicionales, IBAN/CCC y
  longitudes (las deducidas se documentan como pendientes de confirmar).
- `Meta4HireError` lleva `issues`; la Server Action los devuelve. Tras
  `SRTC_LAUNCH_IMPORT` se lee el log de PeopleNet y sus rechazos se muestran
  por persona sin perder el borrador ni registrar su texto.
- Verificación: `npm test` 109 archivos, 603 correctas y 2 omitidas (incluye
  Excel COM real); typecheck, build y `git diff --check` correctos; lint con
  los siete avisos y el formato global pendiente ya existentes.

## 2026-09-30 - Enlaces de importación del alta Excel

- El modelo se escribía en HN sin identificador en HN5; el importador recibía
  solo el ordinal y el log reclamaba «ID Modelo/1ª Semana». AL5 y GP5 tampoco
  vinculaban comunidad de nacimiento ni fecha de extras. El fallo posterior
  del periodo se documenta como consecuencia probable; no se fija un periodo.
- Excel COM configura solo AL5/GP5/HN5 en la copia con sus elementos completos,
  valida cabeceras vacías/corregidas y comprueba AM5/GQ5/HO5/HP5 antes de editar.
  Una plantilla incompatible usa el error existente. Datos AL/GP/HN/HP y los
  destinos Atradius/IBAN/centro de coste/Department se conservan. Sin cambios
  en SQL, validaciones, tipos públicos, instrucciones ni monedas.
- Metadata distingue el catálogo de comunidad del elemento de nacimiento.
  Se eliminan las tres excepciones que ocultaban enlaces ausentes; solo queda
  el alias antiguo de Department pendiente de confirmación funcional.
- Tests dirigidos: 14 de contrato/instrucciones/metadata y 27 del formulario
  correctos. COM real: 10/10, con bindings, valores/vacíos, una/varias personas,
  `001`/`02`, idempotencia, rechazo de cabeceras y regresiones de defaults,
  fórmulas, hojas y nombres. La prueba inicial de idempotencia se ajustó para
  comparar contenido y merges, evitando diferencias en IDs/orden internos.
- Informe nuevo con 109 campos/grupos, fuentes, condiciones y recomendaciones
  sin datos personales; mapping actualizado. Copia corregida del adjunto en
  Downloads: 418.991 celdas comparadas, solo tres cabeceras diferentes; originales
  intactos. Sin ficheros personales en Git ni ejecución de un alta SOAP real.
- Typecheck, build y `git diff --check` correctos; estado y diff revisados.
  Suite completa: 107 archivos, 589 pruebas correctas y 2 omitidas, incluidas
  las 10 COM. El primer pase falló solo por el tooltip antiguo; su expectativa
  se corrigió y la repetición completa pasó.
- Fallos previos: lint mantiene siete avisos y formato pendiente en 370 archivos.
  Tests COM/contrato e informe nuevo pasan formato dirigido; sin formateo global.

## 2026-09-30 - Conservación de defaults de monedas opcionales en el alta

- `payrollCurrency` (GV/GW) y `accountCurrency` (IJ/IK) vacíos omiten las
  ediciones y conservan los valores o fórmulas de la plantilla. Con valor
  mantienen la escritura literal en ambas columnas. `paymentCurrency` (HT/HU),
  SQL, mappings y el borrado de los demás opcionales permanecen intactos.
- Excel copia las filas adicionales antes de editar la fila 6, de modo que
  cada persona parte de los defaults originales y no de las monedas de otra.
- Tests de instrucciones para ambas monedas de forma independiente, HT/HU y
  otros opcionales; 13 pruebas dirigidas correctas. Excel COM: 5/5 pruebas
  correctas, con defaults y fórmulas, una y varias personas, referencias
  relativas y sobrescritura. Solo copias temporales; sin alta SOAP real.
- Verificación: typecheck, suite completa (107 archivos, 583 pruebas correctas
  y 2 omitidas), build y `git diff --check` correctos; estado Git y diff revisados.
- Lint ejecutado: siete avisos anteriores y fallo global de formato en 370
  archivos. El test COM ampliado pasa el chequeo dirigido de formato; el writer
  y el test de instrucciones ya tienen diferencias de formato en `HEAD`.
  Sin formateo global ni cambios en APIs, tipos públicos o dependencias.

## 2026-09-29 - Rendimiento del alta de personas

- Editar un campo ya no vuelve a renderizar los catálogos: `CatalogCombobox`
  está memoizado y recibe props estables; las acciones del draft se ligan una
  vez a la persona expandida y la selección geográfica lee el draft por ref.
- Un combobox que aún no se ha abierto monta solo la opción elegida; el resto
  del catálogo se monta en la primera apertura y se conserva.
- El Combobox registra sus items en un registro mutable con contador de
  versión, en lugar de copiar un `Map` por item (O(N²) → O(N)).
- La página reutiliza los catálogos de PeopleNet de cada sociedad durante
  5 minutos; el lanzamiento del alta los sigue recargando para validar.
- Benchmark temporal con 200 opciones por catálogo: montaje 2917 → 820 ms,
  cambio de pestaña ~2,9 s → ~0,2 s, pulsación 576 → ~50 ms.
- Tests afectados (8 archivos, 70 pruebas), typecheck, build y
  `git diff --check` correctos. En la suite completa solo falla por tiempo
  agotado la prueba real de Excel COM, que no depende de estos cambios.

## 2026-09-29 - Población de prueba desde la búsqueda de PeopleNet

- El rellenador de desarrollo consulta `/api/hire/places?q=Madrid` desde su
  helper y selecciona la primera población compatible devuelta. Ya no depende
  de opciones precargadas ni del nombre de la primera provincia del catálogo.
- El ID geográfico completo y el nombre devueltos se conservan en el draft;
  Provincia, Comunidad y País se derivan con `geoAncestor`, con la validación
  existente antes de aplicar los datos. El constructor puro no cambia.
- El componente mantiene solo estados, cancelación y aplicación sobre la
  persona activa. Fallos de búsqueda, respuestas inválidas o ausencia de
  resultados compatibles muestran «No se ha encontrado una población compatible
  para los datos de prueba.» y conservan el draft. El alta sigue bajo la
  confirmación normal; sin cambios en APIs, SQL, mappings ni validaciones.
- Tests afectados: 3 archivos y 41 pruebas correctas, incluyendo poblaciones
  sin precargar, primera provincia distinta de Madrid, IDs geográficos
  alternativos, errores y conservación de datos. Se mantienen las pruebas de
  cancelación, producción, persona activa y ausencia de llamadas al alta.
- Typecheck y build correctos. Suite completa: 107 archivos y 575 pruebas
  correctas, 2 omitidas y ningún fallo. Lint conserva siete avisos previos y
  falla por formato en 367 archivos; el helper, control y test de desarrollo
  pasan el chequeo dirigido de formato. Búsqueda y SOAP simulados en las pruebas.

## 2026-09-29 - Relleno de una persona de prueba en desarrollo

- «Rellenar datos de prueba» vive en un bloque «Desarrollo», oculto en
  producción. Helper y componente independientes en `hire-form`, conectados
  mediante una inserción condicional; solo sustituyen el draft expandido.
- Datos personales ficticios, documento diferenciado por persona, email de
  prueba, fecha actual e IBAN con control válido. Los campos obligatorios usan
  opciones existentes de los catálogos, incluido el par contrato legal/interno.
  Se prefiere Puesto; si solo existen posiciones, se elige Posición con 40 horas.
- Se reutiliza una población compatible o se busca mediante el endpoint
  existente, por nombre de provincia, conservando país, comunidad, provincia y
  nombre de población. Validación y proyección existentes antes del relleno;
  un fallo no modifica el draft y una búsqueda obsoleta se cancela.
- El botón no llama a la acción de alta ni a SOAP; el envío mantiene su
  confirmación normal. Sin cambios en validaciones, mappings, SQL, APIs,
  dependencias ni configuración de producción.
- Tests afectados: 3 archivos y 32 pruebas correctas. Cubiertos IDs distintos
  de los habituales, contrato y geografía, alternativa Posición, persona activa,
  producción, fallo de búsqueda y cancelación. Búsqueda y alta simuladas.
- Verificación secuencial ejecutada: tests afectados, typecheck, build, lint,
  suite completa, `git diff --check` y estado Git. Suite: 107 archivos y
  566 pruebas correctas, 2 omitidas y ningún fallo. Typecheck, build y diff
  correctos. Lint mantiene siete avisos anteriores y falla por formato en
  367 archivos; los tres archivos nuevos pasan el chequeo dirigido de formato.

## 2026-09-28 - Catálogos únicos e inicialización del acento sin warnings

- Los adaptadores del alta deduplican por el ID normalizado mediante un helper
  privado común. Conservan la primera opción completa y el orden original,
  incluidas las claves completas de comunidad, modelo/ordinal, contrato y
  población. Department conserva su SELECT literal y el ID real como valor.
- El layout servidor usa `AccentInitScript` en el head, con el patrón de la
  guía instalada de Next 16.3: `text/javascript` durante SSR, `text/plain` en
  cliente y `suppressHydrationWarning`. El script original permanece intacto;
  un efecto de layout reaplica únicamente un acento guardado válido antes de
  pintar tras remontajes y tolera almacenamiento inaccesible.
- Tests afectados: 3 archivos y 18 pruebas correctas. Cubiertos Department
  1001 repetido con distintas representaciones, otros catálogos genéricos,
  claves compuestas y las dos cargas de poblaciones. El React instalado de
  Next comprueba parseo, hidratación y remontaje en Strict Mode sin warnings
  con preferencias válidas, ausentes, inválidas y almacenamiento inaccesible.
- Verificación secuencial: suite completa, typecheck, build, lint,
  `git diff --check` y estado Git. Suite: 106 archivos y 557 pruebas correctas,
  2 omitidas y ningún fallo, incluidas las 3/3 pruebas reales de Excel COM.
  Typecheck, build y diff correctos. Lint conserva siete avisos previos y
  falla por formato en 367 archivos.
- Sin cambios en SQL, mappings Excel, payload, validación, writer, controles
  del alta, dependencias ni persistencia. El formateo accidental se revirtió
  completamente fuera de los archivos de esta corrección; alcance final revisado.

## 2026-09-28 - Corrección de dos tests desactualizados del alta

- El test de mapping confirma `project` → CZ y excluye CY; las instrucciones
  Excel de ambas personas comprueban el texto literal `000000` en CZ y
  ninguna escritura en CY. La prueba real de conservación de CY permanece.
- El fixture antiguo de la acción reutiliza `hireExtraFixture` y selecciona
  Puesto `RDCI` con `positionChoice: "job"` y Proyecto `000000`, comprobado
  mediante `satisfies HirePerson`. Conservadas las aserciones de éxito,
  privacidad y validación. Sin cambios en producción, SQL, mappings o writer.
- Tests afectados: 3 archivos y 9 pruebas correctas.
- Suite final: 105 archivos y 546 pruebas correctas, 2 omitidas y ningún
  fallo. Excel COM: 3/3 pruebas reales correctas. Typecheck, build y
  `git diff --check` correctos; estado Git revisado.
- La primera suite agotó 5 segundos en un test de backups y el siguiente
  encontró el bloqueo ocupado. Backups pasó 6/6 aislado y la suite completa
  pasó al repetir `npm test`, sin cambios en backups ni en los timeouts.
- Lint ejecutado: siete avisos previos de oxlint y fallo de `oxfmt --check`
  por formato en 368 archivos. No se aplica formateo global.

## 2026-09-28 - Retirada de cuatro campos del alta sin mapping confirmado

- Eliminados Fax, FIC Específico, Ordinal banco persona y BIC de la UI,
  los tipos derivados y el borrador, la metadata y los fixtures/tests.
  Retirados el componente del ordinal y su botón de búsqueda exclusivo.
- Inventario e informe: 109 campos, 103 integrados, 0 sin confirmar y
  los 6 auxiliares de UI conservados. Los 38 requisitos PeopleNet, las ramas,
  los SQL, los mappings Excel y el contrato del servidor permanecen intactos.
- IBAN conserva su único input; Otro formato conserva Sucursal y Número
  de cuenta en dos columnas. La prueba de accesibilidad del checkbox usa
  Mujer mater. 24 meses con el tooltip confirmado `SSP_MUJER_24`.
- Verificados `npm run lint`, `npm run typecheck`, `npm test`,
  `npm run build`, `git diff --check` y `git status --short`.
  Typecheck, build y diff correctos. Suite: 544 pruebas correctas,
  2 omitidas y los 2 fallos anteriores de Proyecto/CZ y del fixture sin
  Puesto/Posición, conservados fuera del alcance. Excel COM: 3/3 pruebas
  reales correctas para una y varias personas.
- Lint conserva siete avisos previos de oxlint; `oxfmt --check` detecta
  problemas de formato en 368 archivos. No se aplica formateo global.
  Revisado el diff limitado a la eliminación, sus tests y documentación;
  sin referencias a los campos retirados en código ni tests.

## 2026-09-28 - Nómina: filtro del calendario de pagas

- «Qué pagas ver» encima de Desde/Hasta: Todas · Mensuales · Revisiones e
  incrementos · Retribución variable · Otras, con el número de pagas de cada
  grupo. Los selectores muestran solo el grupo elegido y en «Todas» marcan las
  pagas que no son mensuales.
- La consulta y la descarga reciben `payFilter` y el servidor solo lee las
  pagas de ese grupo dentro del rango (1013, enero–abril 2026, «Mensuales»:
  Enero, Febrero, Marzo y Abril, sin pagas sin recibo).
- Clasificación en `src/lib/payroll/pay-category.ts`: PeopleNet solo marca la
  variable (`SCO_ID_PAY_TYPE` 2); el resto se deduce del nombre, comprobado con
  las pagas reales de CYC, IBER y COLL.
- `tsc --noEmit` con la caché incremental (`tsconfig.tsbuildinfo`) dio un falso
  verde durante el cambio; la verificación se hace con `--incremental false`.
- Verificación: `tsc --noEmit --incremental false` y `build` correctos;
  `npm test` 564 correctas y 2 fallos que no son de nómina (`hire/excel.test.ts`
  por Excel COM colgado y `meta4/config.test.ts`, que pasa aislado);
  `oxlint` sin avisos nuevos; formato y `git diff --check` correctos.

## 2026-09-28 - Nómina: descarga en PDF y Excel

- Menú «Descargar» sobre la nómina visible: esa nómina o todas las del rango,
  en PDF o en Excel.
- `POST /api/payroll/receipts/export` (Node.js, requiere sesión) recibe solo
  los parámetros de la consulta, el formato y los ids; vuelve a leer los
  recibos en PeopleNet con la sociedad del contexto operativo y devuelve el
  fichero sin guardarlo. La validación de parámetros es compartida con la
  action (`src/lib/payroll/receipt-parameters.ts`).
- PDF con `pdf-lib` (dependencia nueva, JavaScript puro): una página A4 por
  nómina con el diseño de casillas del recibo y salto de página si hay muchas
  líneas. Excel con `exceljs`: una hoja por nómina con importes numéricos y
  hoja «Resumen» con totales (`SUM`) si son varias.
- Tests de validación, exportadores (Excel leído con `exceljs`, texto del PDF
  con `unpdf`) y ruta. PDF real de la 1013 revisado visualmente y borrado.
- Verificación: `typecheck` y `build` correctos; `npm test` 548 correctas y
  1 fallo en `hire/excel.test.ts` (timeout de Excel COM con un proceso EXCEL
  colgado); `oxlint` sin avisos nuevos; formato y `git diff --check`
  correctos.

## 2026-09-28 - Nómina: pagas retroactivas y paga normal + retroactivas

- «Pagas retroactivas» y «Paga normal + retroactivas» funcionan con las
  `SELECT` de Meta4: filtro de imputación `SCO_DT_ALLOC <> fecha de pago` o
  sin filtro. Cada alta da un recibo que suma sus meses imputados.
- Como el PDF de Meta4: una línea que junta varios meses no muestra unidades
  ni precio; los retroactivos no llevan banco; la cabecera indica el tipo de
  pagas. Normal + retroactivas agrupa por cuenta las órdenes de la paga.
- Comprobado contra PeopleNet: 1013 (2026-04-25) idéntico al PDF de
  retroactivos; 299/300 recibos de abril cuadran en los dos modos nuevos.
- Varias altas en una paga, banco beneficiario y tests de la action (entrada
  anterior) incluidos en el mismo commit.
- Verificación: `typecheck` y `build` correctos; `npm test` 525 correctas y
  2 fallos del alta de personas (`hire/excel.test.ts` por timeout de Excel
  COM, con un proceso EXCEL colgado desde las 12:50, y `hire-path.test.ts`,
  que pasa aislado); `oxlint` sin avisos nuevos; formato y `git diff --check`
  correctos.

## 2026-09-28 - Nómina: varias altas en una paga, banco beneficiario y tests

- Una paga con baja y nueva alta devuelve un recibo por periodo de alta
  (`SCO_OR_HR_PERIOD`), con id propio en el rango y nombre «… · alta N de M».
- «Datos del banco beneficiario» muestra las órdenes con `SCO_EMP_CHECK = 0`
  (cuenta adicional del empleado); antes salía siempre vacío. Las órdenes ya no
  se filtran por la vigencia del dato de pago, que dejaba sin banco a las
  nuevas altas.
- Comprobado contra PeopleNet (abril 2026, CYC): banco + beneficiario = líquido
  en 585/587 recibos; 1315 muestra sus dos altas de marzo con su banco.
- Tests nuevos de `getPayrollReceiptAction`, del reparto entre cuentas y de
  varias altas en el visor del rango.
- Verificación: `typecheck` y `build` correctos; `npm test` con 2 fallos
  intermitentes (backups y Excel real) que pasan aislados (9/9); `oxlint` sin
  avisos nuevos; archivos cambiados pasan `oxfmt --check`; `git diff --check`
  correcto.

## 2026-09-28 - Cuatro campos del alta confirmados por el usuario

- Comunidad de nacimiento envía solo `STD_ID_GEO_DIV` a AL; la selección
  conserva la clave geográfica interna y la coherencia con país y provincia.
- Department valida `CSP_ID_DEPARTMENT` como obligatorio y lo escribe en ER.
  Fecha Extras valida una fecha real y escribe su número Excel en GP,
  sin SELECT ni catálogo. Modelo/Semana valida el par modelo/ordinal contra
  PeopleNet y escribe `SCO_ID_REF_MOD` en HN y `SCO_OR_REF_MOD` en HP.
  `SCO_ID_WEEK_MDL` sigue siendo información descriptiva.
- Los tres SELECT facilitados se ejecutan literalmente, con adaptadores
  tipados para las columnas originales y las expresiones sin alias.
- UI → draft → payload → validación → Excel completos para los cuatro;
  etiquetas normales y tooltips técnicos. Inventario: 103 integrados,
  4 sin confirmar y 6 controles solo UI. Informe y tests de contrato con
  excepciones explícitas del usuario a las cabeceras antiguas del XLS.
- Tests para los cinco destinos exclusivos y conservación de Atradius AM,
  IBAN GQ y plantilla HO, opciones vacías, fechas imposibles, IDs y pares
  inexistentes y conservación de valores entre personas/pestañas.
- Verificación secuencial: `npm run lint`, `npm run typecheck`, `npm test`,
  `npm run build`, `git diff --check` y `git status --short` ejecutados.
  Typecheck, build y diff correctos. Suite: 103 archivos y 544 pruebas
  correctos, 2 omitidas y 2 fallos anteriores: aserción de CZ en
  `hire/mapping.test.ts` y fixture sin Puesto/Posición en
  `actions/meta4-hire.test.ts`. Ambos conservados fuera del alcance.
- Lint: siete avisos previos de oxlint, sin avisos nuevos; `oxfmt --check`
  falla por formato preexistente en 213 archivos. El formateo global
  accidental se retiró y se revisó el diff limitado a estos cuatro campos.
- Excel COM: 3/3 pruebas correctas para una y varias personas y comparación
  de entradas que solo cambian los cuatro campos. SQL y SOAP simulados en
  tests; no se ejecutó un alta real.

## 2026-09-25 - Recibo con aspecto de nómina y rango de pagas

- `PayrollReceiptView` rediseñado como el documento de Meta4: casillas con
  filetes (cabecera Empresa/Trabajador/Centro), cuerpo con columnas separadas
  y pie de bases, acumulados, totales, líquido y banco; informativos con
  `*** … ***`. Solo tokens del tema.
- El formulario pide «Desde la paga» y «Hasta la paga» (máximo 24 pagas; los
  extremos se reordenan solos) y muestra cuántas pagas entran en el rango.
- `getCurrentPayrollReceiptRange` trae el recibo de cada paga del rango (3 en
  paralelo) y devuelve aparte las pagas sin recibo con su motivo.
  `PayrollReceiptError` lleva código (`NOT_FOUND`, `UNSUPPORTED`,
  `RANGE_TOO_LARGE`).
- `PayrollReceiptRange`: una nómina a la vista (la más reciente), pestañas
  por paga, anterior/siguiente y resumen de devengado y líquido del rango.
- Probado con el servicio real: 1013 de enero a abril 2026 → 5 recibos que
  cuadran y 3 pagas sin recibo, en 1,2 s.
- Verificación: `typecheck`, `npm test` (495 correctas, 36 omitidas, sin
  fallos), `build`, `oxlint` sin avisos nuevos, archivos de nómina con
  `oxfmt --check` y `git diff --check` correctos. La pantalla no se ha
  revisado en navegador con sesión Meta4 real.

## 2026-09-25 - Recibo de nómina desde la plantilla de Meta4

- Las líneas del recibo ya no están escritas a mano: se generan desde la
  plantilla RECIBO de la sociedad (`M4SCO_ROWS`, `M4SCO_ROW_COL_DEF`,
  `M4RCH_PICOMPONENTS`), traduciendo cada item a su columna física con
  `M4RCH_ITEMS`/`M4RDC_FIELDS` e `INFORMATION_SCHEMA`. Orden, textos, `%`,
  informativos (`***`) y desglose sangrado vienen de Meta4.
- Las `SELECT` de paga y rol piden solo las columnas de la plantilla que
  existen en `INFORMATION_SCHEMA`; ningún identificador llega del navegador.
- Siete items `CYC_*_INFO` que el report calcula al imprimir tienen
  equivalencia fija, comprobada contra el PDF de abril 2026.
- Cobertura con el servicio real (abril 2026): CYC 580/587, IBER 74/112 y
  COLL 12/21 recibos cuadran al céntimo; el resto muestra la diferencia.
- Tests nuevos de resolución y evaluación de la plantilla.
- Verificación: `typecheck` y `build` correctos; `npm test` con 3 fallos de
  backups/alta que pasan aislados; `oxlint` sin avisos nuevos; `git diff
--check` correcto.

## 2026-09-25 - Consultar una nómina: paga actual desde PeopleNet

- «Consultar una nómina» carga el recibo de la paga actual desde PeopleNet
  (solo `SELECT` parametrizadas; la sociedad sale del contexto operativo,
  nunca del navegador) mediante `getPayrollReceiptAction`.
- El periodo de liquidación es un selector con búsqueda de las pagas de
  `M4SCO_HT_PAYS` (p. ej. marzo 2026 tiene cuatro), por defecto la última.
- Nuevas fuentes: centro de trabajo (`STD_WORK_LOCATION`), GT
  (`M4SSP_H_GRUPO_TAR`) y acumulados (`CSP_REC_*`); la orden de pago se filtra
  por imputación igual a la fecha de pago para excluir retroactivos.
- Si los totales de Meta4 no cuadran con las líneas mapeadas, el recibo muestra
  «Recibo incompleto» con la diferencia en vez de ocultarla.
- Retroactivas y normal + retroactivas responden que aún no están disponibles.
- Tests: mapper del recibo, formulario (action simulada) y vista; fixtures con
  datos personales ficticios.
- Verificación: `typecheck` y `build` correctos; `npm test` con 2 fallos en
  `backup.test.ts` que pasan aislados; `oxlint` sin avisos nuevos;
  `oxfmt --check` falla en 469 archivos previos; `git diff --check` correcto.

## 2026-09-25 - Consultar una nómina (vista)

- Nueva pantalla `/tools/payroll/receipt` («Consultar una nómina») con los
  parámetros de la ventana Meta4 del recibo: matrícula, periodo de
  liquidación, tipo de pagas y moneda de proceso. Validación en cliente.
- `PayrollReceiptView` pinta el recibo con la estructura del PDF de Meta4 y los
  estilos del producto, a partir del tipo `PayrollReceipt`
  (`src/types/payroll-receipt.ts`).
- Sin acceso a datos: consultar muestra «Consulta del recibo pendiente de
  conexión» y no inventa importes. `/tools/payroll` tiene página propia.
- Verificación: `npm run typecheck`, `npm run build` y `npm test` (segunda
  pasada: 479 pruebas correctas y 36 omitidas; la primera tuvo 1 fallo aislado
  fuera de nómina) correctos; `oxlint` sin avisos nuevos.

## 2026-09-25 - Listado de usuarios desde PeopleNet

- `CSP_POWER4_USER_ALL` deja de llamar a SOAP. El repositorio server-only
  consulta `M4ORO_EMPLEADOS` con `ID_ORGANIZATION = @organization` y el pool
  `mssql` existente; la sociedad procede del contexto operativo del servidor.
- `listMeta4Users` mantiene `{ society, users }` y los campos `id`, `fullName`
  y `claveSelf`, con la misma normalización de nombres, descarte de filas
  incompletas y deduplicación por ID. La UI y la acción de detalle conservan
  sus contratos.
- Se retiran los archivos SOAP exclusivos del listado y su entrada de
  configuración. Login, perfil, HIRE, otros SOAP y `STD_PERSON` no cambian.
- Verificación: `npm run typecheck`, `npm test` (98 archivos, 509 pruebas
  correctas y 2 omitidas) y `npm run build` correctos. La conexión PeopleNet
  se simuló en tests; no se ejecutó una consulta real.
- `npm run lint`: `oxlint` sin errores nuevos (7 avisos anteriores), pero
  `oxfmt --check` falla por formato preexistente en 358 archivos. Los nueve
  TypeScript del repositorio, mapeo, servicio y configuración pasan el chequeo
  dirigido. `git diff --check` correcto. Se restauraron los cambios ajenos
  producidos por un intento accidental de formato global.

## 2026-09-25 - Detalle de empleados desde PeopleNet

- El detalle deja de llamar a `CSP_POWER4_CONSULTA_ORO`. Un repositorio
  server-only consulta `M4ORO_EMPLEADOS` por `@employeeId` y
  `@organization` (sociedad activa del servidor), y `STD_EMAIL` por
  `@employeeId`, reutilizando el pool `mssql` existente.
- El servicio combina las filas y conserva el contrato de la Server Action:
  claves escalares del detalle anterior, fechas ISO, correos no vacíos y
  todas las direcciones ordenadas en la acción por `STD_OR_MAIL`. Cero
  fichas produce «no encontrado»; varias fichas de la misma sociedad
  producen un error de datos ambiguos. Los fallos SQL no exponen detalles
  técnicos al navegador.
- Se eliminan únicamente el endpoint, envelope, parser, servicio, errores y
  pruebas SOAP propios de Consulta Oro. El listado `CSP_POWER4_USER_ALL`,
  Login, perfil y alta SOAP permanecen como estaban. La UI y su tipo de
  respuesta no cambian.
- Verificación: `npm run typecheck` correcto; `npm test` con 99 archivos,
  521 pruebas correctas y 2 omitidas; `npm run build` correcto. `npm run
lint` muestra 7 avisos anteriores de `oxlint` y falla en `oxfmt --check`
  por formato preexistente en 364 archivos. Los TypeScript nuevos pasan el
  chequeo dirigido de formato.
- No se ejecutó una consulta real a PeopleNet: las cuatro variables de
  conexión obligatorias no estaban presentes en el entorno de esta consola.

## 2026-09-24 - Catálogos de pago del alta desde PeopleNet

- Nueva dependencia `mssql` (driver JavaScript `tedious`, sin compilación
  nativa) y `@types/mssql`; `mssql` en `serverExternalPackages`. Conexión
  server-only en `src/lib/peoplenet/client.ts` con `PEOPLENET_DB_*`
  (documentadas vacías en `.env.example`).
- `/tools/users/new` carga en servidor los catálogos de moneda, tipo de pago y
  banco empresa; el banco se filtra por la sociedad del contexto operativo
  (`ID_ORGANIZATION` parametrizado). Si PeopleNet falla, los tres combobox
  quedan deshabilitados con un aviso.
- Combobox `PaymentCatalog`: lista ID + nombre (e IBAN del banco), el campo
  cerrado muestra el nombre y el draft guarda el ID.
- `HirePersonInput` añade `paymentCurrency`, `paymentType` y `companyBank`,
  obligatorios y validados como ID. `launchMeta4Hire` comprueba los IDs contra
  los catálogos de la sociedad antes de editar Excel. Excel los escribe como
  texto literal en HT/HU, HV/HW y HX/HY.
- `ID Moneda` de Datos bancarios de la persona (`accountCurrency`,
  `ID_CURRENCY_2`) reutiliza el catálogo de monedas. Es opcional («Quitar»
  limpia la selección) y se escribe en IJ/IK; vacía borra el valor de la
  plantilla. El servidor la valida si viene informada.
- Nómina: convenio (por sociedad), tipo de ajuste, tipo de salario, moneda,
  sindicato, tipo de IRPF y clave de percepción desde PeopleNet, integrados
  en Excel (GF–GW, HB–HE). Modelo/semana de referencia se puede elegir desde
  `M4SCO_REF_W_MOD` pero no se envía: su enlace en la plantilla no está
  confirmado.
- Seguridad Social y modalidad variable desde PeopleNet (TC1 y modalidad por
  sociedad), escritos en DZ–FN e IU. Contrato legal + interno como un único
  par validado en servidor; el interno se muestra en solo lectura.
- Datos personales desde PeopleNet (incluido tipo de documento, antes texto
  libre). Geografía con IDs de ruta completa, relleno en cascada y validación
  de coherencia en servidor. Población se busca con `GET /api/hire/places`.
- Jornada parcial: campos visibles solo con «Jornada parcial»; tipo de horas
  y regular/irregular como listas fijas.
- Validación de IDs: admite espacios y apóstrofos presentes en PeopleNet.
- `tsconfig.tsbuildinfo` obsoleto ocultaba errores de tipos en tests; se
  regeneró (archivo ignorado por git).
- Organización desde PeopleNet: empresa, puesto (solo rama Puesto), unidad
  organizativa, lugar de trabajo, categoría, motivo de inicio, estructura y
  centro funcional, escritos en CH–DC, AZ y BA. La empresa ya no se hereda de
  la plantilla. Proyecto (centro de coste) se elige pero no se envía.
- ID Posición desde `M4SCO_POSITION` (vacío hoy), enviado a CM/CN solo en la
  rama Posición; se elimina el componente `PendingCatalog` sin usos.
- La caché incremental de `tsc` (`tsconfig.tsbuildinfo`) no detectaba
  cambios de tipos; las verificaciones se ejecutan tras borrarla.
- `HIRE_CATALOG_FIELDS` centraliza campo → catálogo, etiqueta y
  obligatoriedad; `catalogs.ts`/`catalog-queries.ts` sustituyen a los módulos
  `payment-catalogs*`. El combobox común es `CatalogField`.
- Verificación: typecheck, build, tests de alta (incluido Excel COM real) y
  suite completa (485 correctas, 36 omitidas); `oxlint` sin avisos nuevos;
  formato correcto en los archivos tocados. Consulta real comprobada para CYC,
  IBER y COLL. Sin revisión visual en navegador.

## 2026-09-23 - Mappings visibles en el alta Meta4

- `HIRE_FIELD_META` clasifica los 113 campos según mapping confirmado (96),
  sin confirmar (11) o control de UI sin mapping directo (6). El texto del
  tooltip y el color del rótulo se derivan de un único helper.
- Los labels y grupos muestran `Tooltip` beUI con hover y foco de teclado;
  los campos integrados y los controles de UI son normales, los pendientes
  con mapping confirmado son ámbar y los no confirmados rojos. Se conserva la
  asociación accesible de inputs, checkboxes y catálogos.
- Identificadores cotejados con el `.md`, la fila técnica de `AltaNueva` y
  `MANUAL_COLUMNS`. Correo conserva `STD_EMAIL / STD_EMAIL_ATRADIUS` (AY/IQ);
  moneda de nómina usa `ID_CURRENCY` y moneda de la cuenta `ID_CURRENCY_2`.
  Las cabeceras auxiliares contradictorias no se toman como mapping confirmado.
- Sin cambios en draft, validación, payload de siete campos, Server Action,
  Excel ni SOAP.
- Verificación: `npm run typecheck`, `npm test` (97 archivos, 513 pruebas
  correctas, 2 omitidas) y `npm run build` correctos. Revisión visual local en
  claro y oscuro con tooltip y foco visibles; vista temporal retirada.
  `npx oxfmt --check` correcto en los siete archivos TypeScript/TSX tocados.
  `git diff --check` correcto.
  `npm run lint` sigue fallando en el chequeo global de formato (343 archivos
  anteriores); `oxlint` muestra 7 warnings anteriores.

## 2026-09-23 - Acceso rápido de desarrollo con usuario Meta4 de pruebas

- Botón «Entrar como …» en `/login`, solo con `NODE_ENV=development` y si
  `POWERMETA4_QUICK_LOGIN_USERNAME` y `POWERMETA4_QUICK_LOGIN_PASSWORD` están en
  `.env.local` (ignorado por git). `quickLoginAction` usa el mismo login SOAP
  que el formulario; la contraseña solo se lee en servidor y la página recibe
  únicamente el usuario. Variables documentadas vacías en `.env.example`.
- Verificación: tests de `debug-config` y del formulario; en navegador el
  botón inicia sesión y redirige a `/home`, y la contraseña no aparece en el
  HTML ni en ninguna respuesta de red.

## 2026-09-23 - Registro Retributivo: revisión con el análisis cargado

### Revisión

- Navegador (Chrome headless, 1440 px y 390 px): las seis pestañas, filtros de
  estado, detalles de Personas, Cuadre y Agrupaciones, y secciones de Ajustes,
  sin errores de consola, de página ni HTTP, sin textos `NaN`/`undefined` y
  sin desbordamiento horizontal.
- Datos (79 personas, 953 recibos en 21 PDF): diferencias por bloque y total
  coherentes con `pdf − registro` en todas las personas, sumas del resumen
  correctas y estados coherentes con tolerancia y umbral. Los 91 meses con dos
  recibos son nómina ordinaria + variables (ficheros distintos), no duplicados.

### Correcciones

- Inicio e Historial distinguen ficheros PDF de recibos y usan los mismos
  recuentos por estado (Historial decía 66 «con diferencias» y Inicio 65).
- Cuadre «normalizado + variables»: ya no pide corregir el Excel; explica que
  el normalizado es a año completo y jornada completa y usa tono de aviso.
- Conceptos: los ignorados por defecto (cotizaciones, especie, descuentos) ya
  no cuentan como «sin regla» (20 → 1, igual que Inicio); «Ignorar» ya no deja
  el concepto duplicado como «sin regla»; texto del aviso corregido.
- Exclusiones: avisa de matrículas que no están en el análisis abierto.
- Sin barras de scroll visibles en el Registro Retributivo (regla en
  `globals.css` bajo `[data-registro-retributivo-root]`); el desplazamiento
  sigue funcionando. Se define la utilidad `no-scrollbar`, que se usaba sin
  existir.

### Verificación

- Tests de página ampliados (conceptos ignorados, matrícula desconocida).

## 2026-09-23 - Registro Retributivo: rediseño comprensible por pestañas

### Cambios

- Inicio: frase de conclusión del análisis, desglose por estado con filas que
  abren Personas ya filtrado, panel de importes, pendientes de revisión y dos
  gráficas con títulos en forma de pregunta. Subida en tres pasos explicados;
  «Analizar otros archivos» abre un `Drawer`.
- Personas: estados con nombres claros («Con diferencia», «Recibo sin
  Registro»…), chips de filtro con contador, tabla de cinco columnas y detalle
  que empieza por una conclusión, periodos y conceptos con diferencia.
- Cuadre Reg.: tarjetas «Qué comprobar» con resultado, conclusión, tabla
  unificada por persona y detalle con los bloques que no cuadran.
- Agrupaciones: lectura de las hojas como brecha mujeres/hombres
  (`groupings/genderGap.ts`), umbral del 25 %, selector de retribución y
  media/mediana, tabla por grupo y detalle; la hoja original sigue disponible.
- Diferencias en rojo solo por encima de la tolerancia (`toleranceDiffClass`).
- Ajustes: cabecera explicativa por sección; «Diferencias» con escala de tres
  estados y dos campos (tolerancia y «Con diferencia» a partir de) con
  borrador local para poder vaciarlos; exclusiones con aviso según
  `excludedEmployeeIdsApplied`; conceptos con aviso de conceptos sin regla,
  chips de uso, tabla compacta, edición y borrado en `Drawer`, e importación
  JSON en `Drawer` (sin `window.prompt` ni `window.confirm`). Privacidad como
  lista de garantías.

### Verificación

- `npm run typecheck`, `oxlint` (sin avisos nuevos), `npm run build` y
  `git diff --check` correctos.
- `npm test`: 466 correctas y 2 fallos en `backup` al correr en paralelo con el
  build; `npx vitest run backup` por separado: 10/10 correctas.
- Tras Ajustes: `npm test` 469 correctas (36 omitidas), `npm run typecheck`,
  `npm run build` y `git diff --check` correctos; `npm run lint` falla solo
  por `oxfmt --check` (preexistente en 487 de 505 archivos).
- Revisión visual con Chrome headless a 1440 px (claro/oscuro) y 390 px.

## 2026-09-23 - UI completa del alta de personas Meta4

### Cambios

- `/tools/users/new` muestra los 112 rótulos/grupos de PeopleNet en cinco
  secciones beUI y subsecciones. Los catálogos nuevos usan `Combobox`
  deshabilitados y `Catálogo pendiente`, sin opciones inventadas.
- Draft único por persona con selectores explícitos de Puesto/Posición,
  número de S.S., jornada, minusvalía e IBAN/Otro formato. Los valores se
  conservan al cambiar de rama, pestaña o persona; una vista separada expone
  solo los valores de la rama activa para una integración futura.
- Metadata visual centralizada: 37 rótulos obligatorios PeopleNet, etiquetas
  ámbar de campos pendientes y distinción «Requerido para enviar» para correo
  y fecha de alta. El asterisco no atribuye a PeopleNet estos dos requisitos;
  los rótulos no marcados tampoco se presentan como «opcionales».
- Se reproducen los controles pendientes de las capturas: Sucursal bancaria
  como Input; Modelo/Semana como dos segmentos, descripción y búsqueda
  deshabilitada; Exclusión social como lookup vacío; ID Atradius como Input.
- La Server Action recibe una proyección explícita de solo los siete campos
  actuales. `HirePersonInput`, Excel, SQLite, SOAP y sus mappings no cambian.

### Verificación

- `npm run typecheck` y `npm run build` correctos.
- `npm test`: 95 archivos correctos, 495 pruebas correctas y 2 omitidas;
  incluye inventario completo, estados de ramas, varias personas y payload
  exacto de siete campos.
- Previsualización local en navegador: foco visible, Tab y Enter, pantallas
  claras y oscuras, 390 px sin desbordamiento horizontal. Página de prueba
  temporal retirada.
- `npm run lint`: `oxlint` sin errores y con 7 warnings preexistentes;
  `oxfmt --check` falla por formato preexistente del repositorio.
- `npx oxfmt --check` correcto en TypeScript modificado.

## 2026-09-23 - Rediseño beUI: fase 2 (Registro Retributivo)

### Cambios

- Shell a dos barras: `PageHeader` con exportar (icono + tooltip) y «Nuevo
  análisis»; navegación de vistas con `Tabs underline` y estado compacto del
  análisis activo e IA.
- Inicio: sin análisis, bloque único de tres pasos con `FileUpload` centrado y
  `StatefulButton`; con análisis, franja de fuentes con `Drawer`, banda única
  de KPIs con `NumberTicker`, `Accordion` de cobertura/revisión y una sola
  superficie de gráficas con `Tabs segment`.
- Personas: `Combobox` de centro y puesto, estado en `Tabs pill` con
  contadores (sustituye select y botones «Ver solo…»), detalle en `Drawer`
  con conceptos en `Accordion`.
- Cuadre Reg.: `Tabs segment`, tira de métricas, filtro en `Tabs pill`,
  detalle en `Modal` con tabla de importes; eliminado el `<select>` oculto.
- Agrupaciones: selector de hoja con `Select`; truncado con `Callout`.
- Historial: `HoverList` con filas tipo calendario y acciones en `Menu`.
- Ajustes: navegación lateral `HoverList`, filas de parámetros, exclusiones
  con chips y `Modal` (sin `window.confirm`), reglas con `Switch`, acciones del
  mapa en `Menu` y formulario de regla en `Drawer`.
- Explicación IA: `ThinkingShimmer`, `Accordion` y `ActionSwapButton`.
- Fachada: `NumberTicker` y `ActionSwapButton`. Nuevo
  `common/DetailParts.tsx`; eliminado `CompactMetric`.
- `@beui/expandable-tabs`, `overflow-actions` y `range-slider-inline` no se
  instalaron: beui.dev y el MCP `beui` no eran accesibles desde la red.

### Verificación

- `npm run typecheck`, `npm run build` y `git diff --check` correctos.
- `npm test`: 456 correctas y 1 fallo corregido después (texto sr-only);
  tras la corrección, las pruebas de Registro Retributivo pasan (47).
- `oxlint` sin avisos nuevos; `oxfmt --check` falla (preexistente).
- Revisión visual en navegador: pendiente.

## 2026-09-23 - Rediseño beUI: fase 1 (base, shell e Inicio)

### Cambios

- Originales beUI copiados del upstream: `motion/radio.tsx` y `motion/drawer.tsx`
  (solo con el hook de reduced motion seguro para hidratación).
- Fachada: `Surface` (sustituye Card), `Callout` (sustituye Alert), `Avatar`,
  `Textarea`, `PageHeader`, `Drawer` (con foco gestionado), `RadioGroup` y
  `HoverList` (shared-layout-bg).
- Token `destructive-foreground` en light y dark.
- Inicio: cabecera única, buscador en píldora, tabs y lista de acciones en una
  sola superficie con pill de hover; actividad reciente como lista ligera.
- Módulos: sin Breadcrumb (enlace «Acciones»), filas compartidas con `ToolCard`
  y aviso con `Callout`. `ToolsPageHeader` delega en `PageHeader`.
- Menú de usuario con el `Avatar` de la fachada.
- Descartado el context-menu en los chats: el botón de la sidebar no admite
  handlers y un envoltorio tendría ARIA inválido; el menú «…» cubre las acciones.

### Verificación

- `npm run typecheck`, `npm test` (457 correctas), `npm run build`,
  `git diff --check` y `oxlint` (solo warnings preexistentes) correctos.
- Dev server sin errores. Revisión visual: pendiente del usuario.

## 2026-09-23 - Paleta beUI y color de acento configurable

### Cambios

- `globals.css` adopta la paleta de beUI (fuente de beui.dev) en oklch:
  neutros acromáticos en light y dark (#151515 / cards #1c1c1c).
- Acento configurable con presets `blue` (beUI, por defecto), `cyan`,
  `violet`, `green`, `amber` y `neutral`, cada uno con valores light y dark.
  `primary`, `ring`, `selected`, `sidebar-primary` y `chart-1..5` se derivan
  del preset activo (`<html data-accent>`).
- Ajustes > Apariencia: `ThemeModeControl` (claro/oscuro/sistema) y nuevo
  `AccentControl` (radios nativos) en la fachada `@/components/system`.
- Persistencia en localStorage `powermeta4-accent` vía `useAccent`
  (`useSyncExternalStore`) y script inline en el layout raíz para aplicar el
  acento antes del primer pintado. Mapa tipado en `src/lib/theme/accent.ts`.
- `DESIGN.md` actualizado.

### Verificación

- `npm run typecheck` — correcto.
- `npm test` — 94 archivos correctos y 1 omitido; 457 pruebas correctas y
  36 omitidas (nueva prueba de cambio y persistencia del acento).
- `npm run build` — correcto.
- `git diff --check` — correcto.
- `npm run lint` — `oxlint` sin errores (warnings preexistentes en
  `exportExcel.ts`); `oxfmt --check` falla sin configuración (preexistente).
- Dev server: `get_errors` sin errores de sesión. Revisión visual de los
  presets en navegador: pendiente.

## 2026-09-23 - Registro Retributivo: navegación superior e hidratación

### Cambios

- La navegación interna de Registro Retributivo pasa del `<aside>` lateral a
  una barra horizontal bajo la cabecera, en todos los breakpoints (scroll-x
  sin overflow de página). El contenido ocupa todo el ancho.
- `ActiveAnalysisCard` se compacta en línea a la derecha de esa barra
  (visible desde `lg`). `RetributivoInnerNav` pierde la variante vertical.
- Corregido el hydration mismatch de la sidebar global (`tabindex="0"` y
  estilos de motion distintos entre SSR y cliente) con movimiento reducido
  activo en el sistema. Nuevo hook `src/hooks/use-reduced-motion.ts`
  (`useSyncExternalStore`, snapshot de servidor `false`) que sustituye a
  `useReducedMotion` de `motion/react` en los 42 componentes que lo usaban.

### Verificación

- `npm run typecheck` — correcto.
- `npm test` — 94 archivos correctos y 1 omitido; 456 pruebas correctas y
  36 omitidas.
- `npm run build` — correcto.
- `git diff --check` — correcto.
- `npm run lint` — `oxlint` sin errores (2 warnings preexistentes en
  `exportExcel.ts`). `oxfmt --check` falla sin configuración también sobre
  el árbol sin cambios. Preexistente.
- Recarga en navegador para confirmar que el issue desaparece: pendiente.

## 2026-09-23 - beUI para Claude Code (proyecto)

### Cambios

- Skill `beui` disponible solo en este proyecto:
  `.claude/skills/beui/SKILL.md`, con el contenido upstream de beUI
  (registro `@beui` y MCP público).
- MCP `beui` declarado solo en este proyecto en `.mcp.json` como servidor
  remoto `https://mcp.beui.dev/mcp`, sin claves. Claude Code lo propone
  para aprobación al abrir el proyecto.

### Verificación

- `npm run typecheck` — correcto.
- `npm test` — 95 archivos correctos; 490 pruebas correctas y 2 omitidas.
- `npm run build` — correcto.
- `git diff --check` — correcto en ficheros tracked (los dos ficheros
  nuevos quedan untracked).
- `npm run lint` — `oxlint` sin errores (7 warnings preexistentes de
  Registro y del nombre Hire). `oxfmt --check` falla sin configuración en
  306 archivos, incluidos no tocados y el nuevo `SKILL.md`. Preexistente.
- Conexión MCP en Claude Code no comprobada en esta sesión.

## 2026-09-22 - Rediseño visual con beUI

### Cambios

- La capa visual de producto pasa a beUI mediante la fachada
  `src/components/system`. Light y dark se diseñan con tokens oklch en
  `globals.css`. `next-themes` se conserva.
- Shell, login, Inicio, chat, ajustes, usuarios y Registro Retributivo usan
  esa fachada. El chat mantiene `ExternalStoreRuntime`, un Viewport, un
  footer y un composer; no muestra el modelo.
- Se eliminan primitivas shadcn que ya no importa ninguna pantalla y el
  chrome paralelo de Registro (modal, toast, tabs, card, badge, toggle).
  Quedan como infraestructura `dropdown-menu`, `textarea`, `alert`,
  `progress`, `breadcrumb`, `avatar`, `card` y `separator`.

### Verificación

- `npm run typecheck` — correcto.
- `npm test` — 95 archivos correctos; 490 pruebas correctas y 2 omitidas.
- `npm run build` — correcto.
- `git diff --check` — correcto (avisos CRLF de Git en Windows, sin errores
  de espacio).
- `npm run lint` — `oxlint` termina con los warnings previos de Registro y
  del nombre de fichero Hire. `oxfmt --check` falla porque no hay
  configuración y marca 306 archivos, incluidos no tocados. Preexistente.
- Navegador no comprobado: esta sesión no tiene la máquina local donde corre
  la app.

## 2026-09-22 - Nombre del fichero de alta sin "Hire"

### Cambios

- El fichero generado por el alta de personas pasa de
  `Hire_<usuario>_<fecha>.xls` a `AltaPersonas_<usuario>_<fecha>.xls`,
  describiendo la operación en vez de referirse a la plantilla interna.
  `Hire_1_PERSONA.xls` (la plantilla en `fuentes/HIRE/`) no cambia de
  nombre: solo cambia el nombre del fichero que se genera por cada alta.

### Verificación

- `npm run typecheck` — correcto.
- `npm test src/lib/meta4/hire/filename.test.ts src/lib/meta4/hire/service.test.ts src/lib/meta4/hire/soap.test.ts src/app/actions/meta4-hire.test.ts` — correcto.

## 2026-09-22 - Enlace tardío en la edición Excel COM

### Cambios

- El script de PowerShell embebido en `editHireWorkbook` deja de acceder a
  `$excel.Propiedad`/`$obj.Metodo()` por notación de punto y usa
  `InvokeMember` (enlace tardío IDispatch) para toda la automatización de
  Excel. Un Primary Interop Assembly de Excel obsoleto (Office 2013, v15.0)
  registrado en el GAC de la máquina hacía que .NET intentara convertir el
  objeto COM al tipo `_Application` con un GUID de interfaz que ya no
  coincide con el Excel 365 instalado, fallando con `QueryInterface
TYPE_E_ELEMENTNOTFOUND (0x8002802B)` de forma idéntica en PowerShell de
  32 y 64 bits.
- Se corrigen dos efectos del cambio a enlace tardío: las colecciones de
  Excel (`Workbooks`, `Worksheets`...) se desenrollan como `IEnumerable` al
  salir de una función de PowerShell y una colección vacía se convertía en
  `$null` (arreglado con `Write-Output -NoEnumerate`); y los indexadores de
  Excel (`Item`) son propiedades parametrizadas, no métodos puros, por lo
  que `InvokeMethod` solo daba `DISP_E_MEMBERNOTFOUND` (arreglado
  combinando los flags `InvokeMethod | GetProperty`).

### Verificación

- `npm run typecheck` — correcto.
- `npm run lint` — correcto (solo avisos preexistentes ajenos al cambio).
- `npm test` — 94 archivos correctos, 1 omitido; 451 pruebas correctas y 36
  omitidas.
- `npm run build` — correcto.
- Prueba real fuera de la suite: script extraído de `excel.ts` ejecutado
  contra `Hire_1_PERSONA.xls` de principio a fin (`workbook-opened` →
  `sheet-ready` → `edited` → `saved` → `closed`), XLS resultante con
  cabecera OLE2 válida. Sin `EXCEL.EXE` huérfano. Sin alta real a Meta4.

## 2026-09-22 - URL Meta4 única y edición Hire

### Cambios

- Los endpoints SOAP salen de `META4_BASE_URL`: Login, perfil, listado,
  detalle y `SRTC_LAUNCH_IMPORT`.
- La edición de `Hire_1_PERSONA.xls` ya no aborta si el PID de Excel tarda en
  aparecer, quita la marca de descarga de la copia y deja el error técnico
  de PowerShell en el log de desarrollo. Escribir en la carpeta compartida
  tiene un error distinto del de edición.

### Verificación

- `npm run typecheck` — correcto.
- `npm test` — 95 archivos correctos; 485 pruebas correctas y 2 omitidas.
  Incluye `ConvertFrom-Json` real y la edición con Excel COM.
- `npm run build` — correcto.
- `git diff --check` — correcto.
- Prueba local sin SOAP: XLS OLE2 de 33369088 bytes. Plantilla intacta.
  Sin `EXCEL.EXE` huérfano. Sin alta real a Meta4.

## 2026-09-22 - Nombre dinámico del fichero Hire

### Cambios

- `META4_HIRE_FILE_PATH` es el directorio de importación. Cada alta genera
  `Hire_<usuario>_<YYYY-MM-DD_HH-mm-ss>.xls` y usa esa misma ruta para
  escribir, verificar y `ARG_PATH_FILE`.
- El fallo de Excel/PowerShell queda en el log del servidor con código de
  salida, etapa y stderr, sin datos personales. El BOM de los temporales se
  escribe como bytes UTF-8.

### Verificación

- `npm run typecheck` — correcto.
- `npm test` — 94 archivos correctos; 477 pruebas correctas y 2 omitidas.
  Incluye el BOM de los temporales y la edición real con Excel.
- `npm run build` — correcto.
- `git diff --check` — correcto.
- Sin alta real a Meta4. Sin `EXCEL.EXE` huérfano.

## 2026-09-22 - Plantilla Hire intacta y ruta de importación

### Cambios

- `META4_HIRE_FILE_PATH` es la única ruta: escritura, verificación y
  `ARG_PATH_FILE` usan `\\WMETA4PRE2\powermeta4\import_users_excel\Hire.xls`.
- El generador deja de re-serializar el libro con SheetJS. Copia
  `Hire_1_PERSONA.xls` y Excel COM sustituye solo los campos manuales,
  incluidas las columnas duplicadas, y copia la fila plantilla para N personas.

### Verificación

- `npm run typecheck` — correcto.
- `npm test` — 92 archivos correctos; 473 pruebas correctas y 2 omitidas.
  Incluye la comparación real de `Hire_1_PERSONA.xls` contra el fichero
  editado por Excel (1 y 3 personas).
- `npm run build` — correcto.
- `git diff --check` — correcto.
- Sin alta real a Meta4.

## 2026-09-22 - Alta Meta4: tarjetas colapsables y plantilla Hire_1_PERSONA

### Cambios

- El formulario de `/tools/users/new` colapsa personas validadas en tarjetas
  compactas (cliente) y deja una sola expandida.
- El generador clona `Hire_1_PERSONA.xls`, copia la fila 6 para N personas y
  sustituye solo los campos de la UI, incluidas columnas duplicadas (`AY` e
  `IQ` para el correo). Conserva CH/CI y el resto de la plantilla.
- Se elimina el requisito `META4_HIRE_LEGAL_ENTITY_*`.

### Verificación

- `npm run typecheck` — correcto.
- `npx oxlint` — sin errores del cambio.
- `npm test` — 91 archivos correctos; 472 pruebas correctas y 2 omitidas.
- `npm run build` — correcto. `/tools/users/new` aparece en el manifiesto.
- `git diff --check` — correcto.
- Sin alta real a Meta4. SOAP mockeado en tests. Sin commit.

## 2026-09-21 - Alta de personas Meta4

### Cambios

- `/tools/users/new` deja de redirigir y ofrece el alta de 1..N personas.
  `users.create` pasa a «Alta de personas», `implemented: true`.
- El servidor clona `Hire_VACIO.xls`, escribe solo campos manuales y la
  entidad legal de la sociedad activa, guarda `Hire.xls` en
  `META4_HIRE_FILE_PATH` y lanza `SRTC_LAUNCH_IMPORT` con
  `executeAuthenticatedSoap`.
- No se copian fechas, teléfonos, dirección, IBAN, salario ni demás datos
  de las plantillas de ejemplo. `xlsx.write` genera BIFF/OLE2 pero aplana
  fórmulas y nombres definidos de la plantilla Meta4.
- Datos personales no se persisten en SQLite ni se escriben en logs.

### Verificación

- `npm run typecheck` — correcto.
- `npx oxlint` — sin errores del cambio; conserva 7 warnings preexistentes
  de Registro Retributivo.
- `npm test` — 91 archivos correctos; 471 pruebas correctas y 2 omitidas.
- `npm run build` — correcto. `/tools/users/new` aparece en el manifiesto.
- `git diff --check` — correcto.
- `npm run lint` — `oxlint` termina sin errores del cambio; `oxfmt --check`
  falla porque no hay configuración y marca 233 archivos, incluidos no
  tocados (preexistente).
- Sin alta real a Meta4. SOAP mockeado en tests. Sin commit.

## 2026-09-14 - Biblioteca oficial de manuales

### Cambios

- Auditoría individual de los 204 archivos incorporados en `manuales/`:
  contenido extraído, metadatos, hashes binarios y de texto, edición y
  procedencia editorial.
- La biblioteca queda en 74 PDF oficiales organizados por configuración,
  usuario y tecnología. Se eliminan 68 PDF duplicados, sustituidos u obsoletos
  y 62 archivos auxiliares o apuntes no oficiales.
- `manuales/README.md` deja el inventario conservado, los criterios y todas las
  decisiones de descarte agrupadas para futuras revisiones.
- El manual oficial SOAP/REST de 2024 recibe una capa OCR en español: mantiene
  134 páginas y la misma representación visual, pero pasa de cero a 27.612
  palabras extraíbles.
- La ingesta de conocimiento recorre `KB_SOURCE_DIR` de forma recursiva y la
  configuración de ejemplo apunta a `./manuales/oficiales`.

### Verificación

- Auditoría documental — 74/74 PDF con texto extraíble y marca Meta4/Cegid;
  cero duplicados binarios o textuales.
- `tsc --noEmit` — correcto.
- `vitest run` — 79 archivos correctos y 1 omitido; 399 pruebas correctas y
  37 omitidas.
- `next build` — correcto.
- `oxlint` — sin errores; conserva 7 warnings preexistentes.
- `oxfmt --check` — fallo global preexistente: no tiene configuración y marca
  117 archivos. La comprobación dirigida pasa para el código, el inventario y
  el changelog tocados; `spec/todo.md` vuelve a quedar marcado justo después de
  que el propio formateador lo reescriba.
- `git diff --check` — correcto.

Las entradas fechadas antes del 2026-09-11 describen decisiones históricas;
las referencias a las migraciones 006/007, Agent Runtime y proveedores no
representan la arquitectura vigente.

## 2026-09-11 - Chat global OpenAI-compatible

### Cambios

- El chat usa `POST /api/chat/run` y una configuración única server-side:
  `AI_BASE_URL`, `AI_API_KEY` y `AI_MODEL`. Se normaliza la URL a
  `/chat/completions`, se envía únicamente `{ model, messages, stream: true }`
  y se procesan deltas textuales SSE.
- La rama se reconstruye desde `parentMessageId`; el placeholder asistente,
  partes no textuales, system prompts, tools, function calling y datos Meta4
  quedan fuera de la petición. Se mantienen SQLite, ExternalStoreRuntime,
  streaming, persistencia incremental, cancelación, edición, regeneración,
  ramas y estados terminales.
- La UI elimina picker, CRUD y preferencias de proveedores, disambiguación,
  renderers de tools y aprobaciones. El composer muestra solo `IA · <modelo>`
  o `IA no configurada`.
- La migración `009_remove_agent_and_provider_configs.sql` sube el esquema a
  9 y elimina `agent_pending_disambiguation`, `agent_turn_projections`,
  `agent_privacy_bindings`, `ai_provider_configs` y la preferencia legacy,
  preservando el historial de chats. Las migraciones 006/007 permanecen como
  historia, no como arquitectura vigente.
- Backups y documentación quedan alineados con el esquema 9. Se conserva
  `@google/genai` únicamente por Registro Retributivo; se elimina la
  dependencia `tw-shimmer` al desaparecer el renderer de tools.

### Verificación

- `npm run setup` — correcto; la base local queda en `user_version = 9`,
  `integrity_check` es `ok`, `foreign_key_check` está vacío y no existen las
  tablas ni la preferencia legacy.
- `npm run typecheck` — correcto.
- `npm test` — 70 archivos, 363 pruebas correctas y 2 omitidas.
- `npm run build` — correcto; incluye `POST /api/chat/run` y no incluye la
  ruta antigua del agente.
- `git diff --check` — correcto.
- `npm run lint` — `oxlint` termina sin errores del cambio, con warnings
  preexistentes de Registro Retributivo; `oxfmt --check` falla porque no hay
  configuración y detecta formato en archivos preexistentes.
- La verificación manual con un endpoint real sigue pendiente de que el
  usuario configure las tres variables en `.env.local`.

## 2026-08-19 - Buscar de sidebar: contexto cmdk

### Cambios

- El botón Buscar de la sidebar abre `CommandDialog` con un raíz
  `Command shouldFilter={false}` alrededor de input y lista, el mismo
  patrón que la paleta de Inicio. Sin ese contexto, cmdk lanzaba
  `Cannot read properties of undefined (reading 'subscribe')`.
- El filtrado sigue en `filterChats`; no se restaura un `Command`
  interno en `CommandDialog` para no anidar raíces.

### Verificación automática

- `npm run typecheck` — correcto.
- `npx oxlint` — sin errores del cambio; warnings preexistentes en
  Registro Retributivo.
- `npm test` — 79 archivos, 408 pruebas correctas y 2 omitidas.
- `npm run build` — correcto; Next.js 16.3.0 incluye `POST /api/agent/run`.
- `git diff --check` — correcto.
- `npm run lint` — `oxlint` termina sin errores del cambio; `oxfmt --check`
  no tiene configuración y detecta formato en archivos no tocados.

## 2026-08-19 - Workspaces Meta4 multi-sociedad

### Cambios

- El login SOAP sigue siendo una sola sesión (`JSESSIONID` +
  `refreshSessionId`). El probe recorre siempre `CYC` → `IBER` → `COLL`
  y persiste todas las coincidencias; un fallo de infraestructura a
  mitad de secuencia aborta el login para no presentar una lista
  incompleta.
- Cada sociedad detectada es un workspace read-only (`companyId` +
  `ARG_SOCIEDAD`). El selector de SocietyHeader no crea ni elimina
  sociedades; con una sola el header no es interactivo; DEBUG no inventa
  CYC/IBER/COLL.
- Migración `008_meta4_multi_society`: PK de `meta4_user_profile` por
  `society`. Las huellas de `schema_migrations` normalizan CRLF a LF
  para que `npm run setup` coincida con bases aplicadas desde Git.

### Verificación automática

- `npm run setup` — correcto; `PRAGMA user_version` = 8,
  `integrity_check` ok, `foreign_key_check` vacío.
- `npm run typecheck` — correcto.
- `npx oxlint` — sin errores del cambio; warnings preexistentes en
  Registro Retributivo.
- `npm test` — 79 archivos, 407 pruebas correctas y 2 omitidas.
- `npm run build` — correcto; Next.js 16.3.0 incluye `POST /api/agent/run`.
- `git diff --check` — correcto.
- `npm run lint` — `oxlint` termina sin errores del cambio; `oxfmt --check`
  no tiene configuración y detecta formato en archivos no tocados.

## 2026-08-17 - Probe Gemini alineado con el curl oficial

### Cambios

- El probe de Gemini envía el mismo JSON que la documentación
  (`contents[].parts[].text`, sin `role` ni `systemInstruction`) y la
  cabecera `X-goog-api-key`.
- Si el chat nativo responde 200 y el POST de tools falla, el error es
  «el modelo no admite las herramientas», no «API key no válida».

### Verificación automática

- `npm run typecheck` — correcto.
- `npx oxlint` — sin errores del cambio; warnings preexistentes en Registro
  Retributivo.
- `npm test` — 78 archivos, 397 pruebas correctas y 2 omitidas.
- `npm run build` — correcto; Next.js 16.3.0 incluye `POST /api/agent/run`.
- `git diff --check` — correcto.
- `npm run lint` — `oxlint` termina sin errores del cambio; `oxfmt --check`
  no tiene configuración y detecta formato en archivos no tocados.

## 2026-08-17 - Auth nativo de Gemini (keys AQ. y 3.1 Flash Lite)

### Cambios

- El probe y el runtime detectan `generativelanguage.googleapis.com` y
  llaman a `models/{model}:generateContent` con `x-goog-api-key`, sin
  `Authorization: Bearer` ni `?key=` en la URL.
- Así se pueden guardar y usar keys nuevas de AI Studio (`AQ.`) y
  `gemini-3.1-flash-lite`. El resto de proveedores no cambia.
- El body nativo sigue pasando por `assertOutboundPayload` antes del
  `fetch`. Un 403 nativo sigue siendo «API key no válida».

### Verificación automática

- `npm run typecheck` — correcto.
- `npx oxlint` — sin errores del cambio; warnings preexistentes en Registro
  Retributivo.
- `npm test` — 78 archivos, 395 pruebas correctas y 2 omitidas.
- `npm run build` — correcto; Next.js 16.3.0 incluye `POST /api/agent/run`.
- `git diff --check` — correcto.
- `npm run lint` — `oxlint` termina sin errores del cambio; `oxfmt --check`
  no tiene configuración y detecta formato en archivos no tocados.

## 2026-08-17 - Errores de chat legibles y grafo padre/hijo

### Cambios

- Un fallo del asistente ya no pinta `[object Object]`: el status de
  assistant-ui lleva un string, y el turno `failed` guarda el mensaje
  real en el bubble.
- El `ExportedMessageRepository` sale en orden topológico (padres antes
  que hijos) y sin aristas a padres inexistentes, para no tumbar el
  Thread con `Parent message not found` al hidratar tras un error.
- El contrato 1013 no cambia: el modelo sigue viendo `EMP_*` y
  `employee.get_field`; el transcript visible conserva matrícula y puesto.

### Verificación automática

- `npm run typecheck` — correcto.
- `npx oxlint` — sin errores del cambio; warnings preexistentes en Registro
  Retributivo.
- `npm test` — 76 archivos, 384 pruebas correctas y 2 omitidas.
- `npm run build` — correcto; Next.js 16.3.0 incluye `POST /api/agent/run`.
- `git diff --check` — correcto.
- `npm run lint` — `oxlint` termina sin errores del cambio; `oxfmt --check`
  no tiene configuración y detecta formato en archivos no tocados.

## 2026-08-17 - Picker de modelo, validación de proveedor y wrap de `hola`

### Cambios

- El selector del composer y el Agent Runner comparten
  `selectedProviderConfigId`. Un fallback visual ya no deja Gemini
  seleccionado en UI y ausente en el runtime; si la lectura de la API
  key falla, el error deja de disfrazarse como «no hay modelo».
- Guardar una configuración prueba de verdad el contrato
  OpenAI-compatible (mensaje sintético y una tool `test_tool`) y solo
  entonces cifra la API key. Las Base URL se normalizan con `URL`.
- El bubble de usuario deja la columna grid `auto` que partía `hola` en
  `ho` / `la`; el texto persistido sigue siendo exactamente `"hola"`.

### Verificación automática

- `npm run typecheck` — correcto.
- `npx oxlint` — sin errores del cambio; warnings preexistentes en Registro
  Retributivo.
- `npm test` — 75 archivos, 376 pruebas correctas y 2 omitidas.
- `npm run build` — correcto; Next.js 16.3.0 incluye `POST /api/agent/run`.
- `git diff --check` — correcto.
- `npm run lint` — `oxlint` termina sin errores del cambio; `oxfmt --check`
  no tiene configuración y detecta formato en 195 archivos, incluidos
  archivos no tocados.

## 2026-08-17 - Login Meta4 en VM / DPAPI crypt32

### Cambios

- El login SOAP y el lookup de perfil CYC ya autenticaban en la VM, pero
  el fallo posterior (DPAPI vía PowerShell o persistencia local) se
  mostraba como error de usuario, contraseña o conexión.
- DPAPI CurrentUser deja de spawnar `powershell.exe` y llama a
  `CryptProtectData` / `CryptUnprotectData` in-process con `koffi`.
  `koffi` queda como `serverExternalPackages` y su script de prebuild
  está permitido.
- Si Meta4 ya autenticó y falla el cifrado, SQLite o la cookie, la UI
  informa de sesión local y el servidor registra
  `[meta4-auth] session creation failed` con nombre/`code` sanitizados.
  Un esquema ausente añade el hint `npm run setup` en ese log.

### Verificación automática

- `npm run typecheck` — correcto.
- `npx oxlint` — sin errores del cambio; warnings preexistentes en Registro
  Retributivo.
- `npm test` — 68 archivos, 346 pruebas correctas y 2 omitidas.
- `npm run build` — correcto; Next.js 16.3.0.
- `git diff --check` — correcto.
- `npm run lint` — `oxlint` termina sin errores del cambio; `oxfmt --check`
  no tiene configuración y detecta formato en 191 archivos, incluidos
  archivos no tocados. Sin commit.

## 2026-08-14 - Fix 1013 / employee.get_field

### Cambios

- El mensaje visible `"1013"` se conserva exacto en SQLite y al hidratar.
  El wrap `10` / `13` era CSS: el bubble de usuario usa ahora `break-words`
  y `word-break: normal`, no `wrap-break-word`.
- Tras resolver una matrícula, el leftover ya no usa `.includes()` sobre
  todo el directorio (IDs cortos y partículas como `El` no marcan el
  mensaje como no identificado). El LLM recibe `EMP_*`; la tool no acepta
  `1013` crudo; SOAP se llama con el `employeeId` exacto.
- El vault reminta el token si el hex contiene una matrícula del
  directorio y resuelve `emp_*` en minúsculas. Nombre y matrícula del
  mismo empleado reutilizan el mismo `EMP_*` en la conversación.

### Verificación automática

- `npm run typecheck` — correcto.
- `npx oxlint` — sin errores del cambio; warnings preexistentes en Registro
  Retributivo.
- `npm test` — 67 archivos, 338 pruebas correctas y 2 omitidas.
- `npm run build` — correcto; Next.js 16.3.0 incluye `POST /api/agent/run`.
- `git diff --check` — correcto.
- `npm run lint` — `oxlint` termina sin errores del cambio; `oxfmt --check`
  no tiene configuración y detecta formato en 186 archivos, incluidos
  archivos no tocados. Sin commit.

## 2026-08-14 - Agent runtime y Privacy Gateway

### Cambios

- El chat deja el mock y usa `POST /api/agent/run` (SSE, Node.js) con un
  proveedor OpenAI-compatible configurado en Ajustes. El composer lista
  configs usables (`model` + API key); el servidor valida empresa, sesión y
  config antes de descifrar la clave.
- El transcript visible en SQLite sigue siendo el historial real. La historia
  hacia el LLM es una proyección (`EMP_*` y semántica de tools). Si falta la
  proyección de un turno con datos protegidos, no se llama al proveedor y no
  se reescribe ni se borra el chat.
- Primera herramienta SOAP: `employee.get_field` (plantilla local). Las
  menciones ambiguas se resuelven en servidor con botones; modo debug no
  llama a Meta4 ni al modelo para preguntas de empleado.

### Verificación automática

- `npm run typecheck` — correcto.
- `npx oxlint` — sin errores del cambio; warnings preexistentes en Registro
  Retributivo.
- `npm test` — 62 archivos, 300 pruebas correctas y 2 omitidas.
- `npm run build` — correcto; Next.js 16.3.0 incluye `POST /api/agent/run`.
- `git diff --check` — correcto.
- `npm run lint` — `oxlint` termina sin errores del cambio; `oxfmt --check`
  no tiene configuración y detecta formato en 178 archivos, incluidos
  archivos no tocados. Sin commit.

## 2026-08-14 - Ajustes: datos de la persona e inteligencia artificial

### Cambios

- Ajustes se reduce a tres opciones: `Datos de la persona`, `Inteligencia
artificial` y `Datos y copias`. El perfil Meta4 conserva todas sus secciones
  en una única vista y el aviso de modo debug permanece disponible.
- Se añade la tabla SQLite `ai_provider_configs`, aislada por `activeCompanyId`,
  con repositorio y Server Actions de listado, alta y borrado. El nombre y la
  Base URL se devuelven al cliente; las API keys se cifran con DPAPI CurrentUser
  y se exponen únicamente como `hasApiKey`.
- La nueva vista usa componentes shadcn existentes (`Card`, `Label`, `Input`,
  `Button`, `AlertDialog`, `Empty`, `Separator` y `Skeleton`), limpia el
  formulario tras el alta y muestra el borrado enmascarado con confirmación.
- Los backups conservan los metadatos de cada configuración, pero sustituyen
  `api_key_encrypted` por `null` durante el saneado.

### Verificación automática

- `npm run typecheck` — correcto.
- `npm test` — 61 archivos, 290 pruebas correctas y 2 omitidas.
- `npm run build` — correcto; Next.js 16.3.0 compiló las rutas privadas
  existentes, incluida `/settings`.
- `git diff --check` — correcto.
- `npm run lint` — `oxlint` terminó sin errores del cambio y dejó 7 avisos
  preexistentes; `oxfmt --check` no tiene configuración en este repositorio y
  detectó formato en 156 archivos, incluidos archivos no tocados.

## 2026-08-13 - Personas: viewport, modal y periodos

### Cambios

- La tabla de Personas ocupa el alto restante del `main` (flex) en lugar
  de `max-h-[70dvh]`, para que la última fila visible no quede cortada
  por el borde de la ventana. El scroll de las filas es interno.
- El modal de detalle usa ancho explícito `min(64rem, 100vw - 2rem)` y
  un body con overflow vertical; los chips de periodo ya no se encogen
  (`shrink-0`) y envuelven de línea.
- `sortPeriodLabels` ordena periodos por año y de enero a diciembre.
  Se aplica al comparar PDFs y al pintar chips (análisis ya guardados).

### Verificación automática

- `npm run typecheck`
- `npx oxlint` — warning preexistente `ConceptosTable`
- `npx vitest run` page.test + `spanish-dates.test`
- `npm test` — 59 archivos y 281 pruebas correctas (2 skipped)
- `git diff --check`

### Comprobación en página

- `http://localhost:3000/tools/registro-retributivo` está en marcha; sin
  cookie de sesión la petición anónima redirige a `/login`. El flujo
  Personas → detalle → chips ordenados se cubre en `page.test.tsx`.

## 2026-08-13 - Layout Registro Retributivo

### Cambios

- El modal de detalle de persona cabe en pantalla: ancho
  `max-w-[min(64rem,calc(100vw-2rem))]`, viewport del ScrollArea con
  `overflow-x: hidden`, chips de periodo con wrap y tablas internas con
  scroll horizontal. Se eliminó «Copiar resumen» en Personas y Cuadre.
- Cada pestaña deja de repetir el `h1` del encabezado interno. Inicio
  conserva el título de la comparativa.
- La tarjeta «Análisis activo» pasa al pie de la sidebar local (y del
  Sheet móvil). Sin análisis muestra «Sin análisis activo».

### Verificación automática

- `npm run typecheck`
- `npx oxlint` — warnings preexistentes (`ConceptosTable` y helpers de export)
- `npx vitest run src/app/(app)/tools/registro-retributivo/page.test.tsx`
  — 1 archivo / 2 pruebas
- `npm test` — 58 archivos y 278 pruebas correctas (2 skipped)
- `npm run build`
- `git diff --check`

## 2026-08-13 - Registro Retributivo nativo en powermeta4

### Cambios

- `/tools/registro-retributivo` pasa de placeholder a herramienta nativa
  con Inicio, Personas, Cuadre Reg., Agrupaciones, Historial y Ajustes.
  Se eliminó por completo el asistente conversacional retributivo (nav,
  provider, PersonDetail, tab IA, API `/assistant/models` y tabla
  `retributivo_assistant_records` vía migración `005`).
- Causa FormData: el análisis local de `./fuentes` envía 13 051 814 bytes
  (21 PDFs 12 920 361 + Excel 131 453 = 12,45 MiB). El Proxy de Next clona
  el body con `DEFAULT_BODY_CLONE_SIZE_LIMIT` = 10 MB y trunca el
  multipart (`Failed to parse body as FormData.`). Arreglo A: el matcher
  de `proxy.ts` excluye solo `/api/registro-retributivo/analyze` con
  string estática compilable. No se subió `proxyClientMaxBodySize`. El
  Route Handler sigue validando la sesión. El handler aislado (Vitest,
  sin Proxy) ya parseaba FormData.
- Persistencia en `data/powermeta4.db` con repositorios explícitos de
  análisis, settings y state; PATCH atómico; backup/restore con un
  análisis. `/fuentes/` ignorado (PII). Suite con sintéticos; e2e local
  `describe.skipIf(!existsSync("fuentes"))`.
- `STANDALONE_TOOLS.registro-retributivo.implemented = true`. Se
  conservan explain/`AiExplanationPanel` en Personas y Cuadre. Se
  eliminaron `mammoth`, `rehype-sanitize` y `undici` al no tener imports.

### Verificación automática

- `npm run setup` (migrate + `integrity_check` / `foreign_key_check` + bootstrap)
- `npm run typecheck`
- `npx oxlint` (warnings preexistentes de helpers no usados en export/tablas;
  `oxfmt --check` con hallazgos preexistentes — entorno sin config de oxfmt)
- `npm test` — 58 archivos y 278 pruebas correctas (2 skipped)
- `npm run build` — incluye `/tools/registro-retributivo` y
  `/api/registro-retributivo/analyze`; no incluye `/assistant/models`
- `git diff --check`
- rama: `feat/integrate-registro-retributivo` (sin commit)
- origen `../reg_retrib_cyc` HEAD `57fdf4366c6e30bdfdb98c97ebf3563199d18d9b`

### Comprobación manual

- Analyze real con `./fuentes` (21 PDFs + Excel IBER) vía
  `runRetributivoAnalyze`: `people.length > 0`, métricas agregadas y
  persistencia SQLite en test, sin aserciones PII.
- `source-parity.domain.test.ts` ya no afirma nombres, matrículas ni
  importes identificables de recibos reales; usa agregados y exclusiones
  derivadas en runtime.
- Navegación de las 6 vistas cubierta por Testing Library. No se recorrió
  el upload de 12,45 MiB en navegador en este entorno.

## 2026-08-13 - Logo oficial, Acciones en Inicio y Herramientas standalone

### Cambios

- El isotipo untracked `powermeta4-mark.svg` se movió a
  `public/brand/powermeta4-mark.svg` (`Move-Item`, sin `git mv` ni cambios
  al SVG). `PowermetaLogo` es la única API de branding: compact muestra el
  isotipo; el modo normal añade el wordmark textual `powermeta4`. Se eliminó
  el mark geométrico inline y el recuadro cyan.
- Acciones (ERP/Meta4: Usuarios, Empresas, Nóminas, Informes, Procesos) se
  muestran solo en Inicio. Herramientas (standalone) se muestran solo en la
  sidebar. `searchTools` ya no incluye standalone. `SIDEBAR_TOOL_ITEMS`
  consume únicamente `STANDALONE_TOOLS` (`Reg. Retrib.`).
- Breadcrumb de workspaces ERP: Acciones → `/home`. `/tools` permanece como
  redirect de compatibilidad.

### Verificación automática

- `npm run typecheck`
- `npx oxlint` (limpio; `oxfmt --check` con hallazgos preexistentes en
  archivos no introducidos por este cambio — entorno sin config de oxfmt,
  no atribuible a este cambio)
- `npm test` — 47 archivos y 183 pruebas correctas
- `npm run build` — incluye `/home` y `/tools/registro-retributivo`
- `git diff --check`
- rama: `feat/sidebar-branding-reg-retrib` (sin commit)

### Comprobación manual

- El SVG se movió desde la raíz untracked a `public/brand/powermeta4-mark.svg`;
  no queda copia en `./powermeta4-mark.svg`. Las referencias runtime del
  asset están en `PowermetaLogo`.
- No se recorrió la UI en navegador (temas, sociedades y viewport) en este
  entorno. Home/Acciones, sidebar/Herramientas, branding y collapsible
  quedan cubiertos por pruebas de Testing Library.

## 2026-08-13 - Branding de sidebar, Herramientas colapsable y Registro Retributivo

### Cambios

- `PowermetaLogo` permanece como único punto de branding. La ruta oficial
  `/brand/powermeta4-logo.svg` queda documentada; el mark geométrico actual se
  conserva como fallback de desarrollo porque `public/brand/` aún no existe.
  SocietyHeader y login no renderizan el asset por su cuenta.
- Herramientas deja de ser un enlace a `/tools`. Todo el row es el
  `CollapsibleTrigger` (sin `SidebarMenuAction`). No toma estado de página
  activa. En desktop con sidebar colapsada, pulsar el icono Wrench llama a
  `setOpen(true)`, deja `toolsOpen=true` y muestra el submenu; no hay Popover
  ni DropdownMenu. En móvil el grupo abre/cierra sin cerrar el Sheet; los
  hijos sí cierran la sidebar al navegar.
- El registry admite herramientas standalone. `Reg. Retrib.` (`Registro
Retributivo`) es la primera entrada del submenu, con icono `TableProperties`
  y ruta `/tools/registro-retributivo`. `implemented` sigue en `false`; la
  ruta placeholder es navegable desde sidebar, Home y Command Palette sin
  registrar visita. Las 20 acciones ERP no cambian de semántica.
- Nueva pantalla vacía en `/tools/registro-retributivo` con badge
  `Próximamente` y el copy de estado. `/tools` sigue redirigiendo a `/home`.

### Verificación automática

- `npm run typecheck`
- `npx oxlint` (limpio; `oxfmt --check` con hallazgos preexistentes en 30
  archivos no tocados en este cambio — entorno sin config de oxfmt, no
  atribuible a este cambio)
- `npm test` — 45 archivos y 177 pruebas correctas
- `npm run build` — incluye `/tools/registro-retributivo`
- `git diff --check`
- rama: `feat/sidebar-branding-reg-retrib` (sin commit)

### Comprobación manual

- No se colocó el SVG oficial; el fallback de desarrollo es el mark visible.
- No se recorrió la UI en navegador (sociedades Meta4, temas y móvil) en este
  entorno. El comportamiento de Herramientas colapsada/expandida y la ruta
  placeholder quedan cubiertos por pruebas de Testing Library.

## 2026-08-12 - Columna «Usuario Meta4» (clave_Self) en el listado de usuarios

### Cambios

- `CSP_POWER4_USER_ALL` ya traía `clave_Self` en cada `Csp_Carga_UsersRecordSet`
  pero el parser lo descartaba. `Meta4UserListItem` gana un campo `claveSelf`
  (vacío si el registro no lo trae, sin invalidar la fila) y
  `/tools/users/list` muestra una tercera columna «Usuario Meta4» (ID →
  Usuario Meta4 → Nombre y apellidos), ordenable y con búsqueda por `clave_Self`
  además de por ID y nombre, reutilizando el placeholder/aria-label ya
  actualizados del campo de búsqueda.
- Misma etiqueta «Usuario Meta4» que ya usan Ajustes y el diálogo de detalle
  de empleado para `clave_Self`, por consistencia.

### Verificación automática

- `npm run typecheck`, `npx oxlint` (limpio; `oxfmt --check` con el mismo
  problema de entorno preexistente ya documentado, no atribuible a este
  cambio), `npm test` — 41 archivos y 166 pruebas correctas, `npm run build`.

### Comprobación manual

- Con la sesión Meta4 real de `JORGE.SALVADOR`, `/tools/users/list` muestra
  la columna «Usuario Meta4» con datos reales, incluido el registro de
  ejemplo aportado (id `1746`, `clave_Self` `vcruzt`, «Víctor Cruz Trueba»).

## 2026-08-12 - Corrección: entidades XML numéricas sin decodificar en el listado de usuarios

### Cambios

- Los parsers SOAP usan `processEntities: false` en `fast-xml-parser` como
  defensa contra inyección de `DOCTYPE`/`ENTITY`, pero eso también dejaba sin
  decodificar las referencias numéricas de carácter que Meta4 mezcla con
  UTF-8 literal en la misma respuesta (p. ej. `&#xF3;` para «ó»), por lo que
  nombres como «Antonio Ram&#xF3;n S&#xE1;nchez Cort&#xE9;s Rodr&#xED;guez»
  aparecían sin decodificar en `/tools/users/list`.
- `decodeXmlEntities` (en `src/lib/meta4/format-profile-field.ts`) ahora
  decodifica también referencias numéricas hexadecimales (`&#xHH;`) y
  decimales (`&#NN;`) además de las cinco entidades XML predefinidas: se
  aplica en el punto único de extracción de texto (`toText`) de
  `src/lib/meta4/users/parser.ts` (listado) y
  `src/lib/meta4/users/employee-detail-parser.ts` (detalle de empleado,
  mismo defecto latente antes de mostrar ningún dato real). El diálogo de
  Ajustes/perfil se beneficia igual sin tocarlo, ya que reutiliza la misma
  función compartida.

### Verificación automática

- `npm run typecheck`
- `npm test` — 41 archivos y 164 pruebas correctas (sin cambios de fixtures:
  las pruebas existentes no usaban referencias numéricas, así que no había
  ningún caso que se rompiera al empezar a decodificarlas).

### Comprobación manual

- Con la sesión Meta4 real de `JORGE.SALVADOR` ya activa, `/tools/users/list`
  mostró correctamente «Antonio Ramón Sánchez Cortés Rodríguez» y otros
  nombres con acentos/ñ antes garbled; cero apariciones de `&#x` atribuibles
  a datos de Meta4 en el HTML servido (la única aparición restante es
  `&#x27;` del propio escapado HTML de React dentro de un atributo `class`,
  no relacionada).

## 2026-08-12 - Detalle de empleado Meta4 (CSP_POWER4_CONSULTA_ORO)

### Cambios

- Nueva operación SOAP autenticada `CSP_POWER4_CONSULTA_ORO` (`ARG_EMP`
  únicamente): módulo `employee-detail-{soap,parser,service,types,errors}.ts`
  en `src/lib/meta4/users/`, sin pasar por `getMeta4OperationalContext`
  (no hace falta sociedad). Parser separa el RecordSet anidado de correos
  (`Csp_Power4_Std_Email` → `Csp_Power4_Std_EmailRecordSet`, 1|N|0 vía
  `normalizeRecordSets` ya existente) de los ~50 campos planos del empleado,
  y distingue nodos estructurales ausentes de un RecordSet vacío
  (`META4_CONSULTA_ORO_NOT_FOUND`, a diferencia del listado que trata vacío
  como resultado válido).
- Pulsar una fila de `/tools/users/list` abre un `Dialog` grande
  (`UserDetailDialog`) con el detalle: secciones `dl` de dos columnas (mismo
  patrón que Ajustes) y un bloque de correos aparte, sin inventar una
  etiqueta para el código no documentado `std_Id_Location_Type`. La fecha
  centinela de Meta4 (`4000-01-01`) se muestra como «Vigente». La fila
  conserva su rol nativo `row` (no se sustituye por `role="button"`, lo que
  habría roto la semántica de tabla y las consultas de accesibilidad
  existentes) y añade `tabIndex`, `aria-label` y manejo de Enter/Espacio.
- Server Action `getMeta4EmployeeDetailViewAction` valida en servidor que el
  `employeeId` pertenece al listado de la sociedad activa
  (`listMeta4Users`) antes de consultar el detalle, como defensa en
  profundidad: la operación SOAP no lleva sociedad como argumento y la
  acción es invocable con cualquier id desde el cliente.
- `formatFieldValue`/`humanizeKey` se extrajeron de `meta4-profile.ts`
  (archivo `"use server"`) a `src/lib/meta4/format-profile-field.ts`, ya
  que ningún export de un módulo de Server Actions puede ser una función
  síncrona; se reutilizan sin cambio de comportamiento.
- `.env.example`: nueva `META4_USERS_DETAIL_URL`; se corrigieron los
  comentarios desactualizados de `META4_USER_PROFILE_URL` y
  `META4_USERS_LIST_URL` que aún decían «omit SOAPAction» pese a que ambos
  la requieren (`SOAPAction: ""`, ya gestionada por
  `executeAuthenticatedSoap` desde una corrección anterior de esta misma
  sesión). Docs en `AGENTS.md`/`DESIGN.md` actualizadas.

### Verificación automática

Se ejecutaron correctamente:

- `npm run typecheck`
- `npm test` — 41 archivos y 164 pruebas correctas.
- `npm run build`
- `git diff --check`
- `git status --short`

`npm run lint`: `oxlint` (el linter real) pasó limpio. `oxfmt --check`
reportó hallazgos en 219 archivos del repositorio, incluidos archivos no
tocados en este cambio (confirmado con `src/lib/meta4/societies.ts` sin
modificar) — el entorno no tiene configuración de `oxfmt` («No config
found, using defaults»), por lo que no es atribuible a este cambio; no se
reformateó el repositorio completo para no introducir un diff no
relacionado.

### Comprobación manual

- Con sesión Meta4 real (`JORGE.SALVADOR`), una llamada SOAP real contra
  `CSP_POWER4_CONSULTA_ORO` con `ARG_EMP=1013` (script `tsx` desechable,
  eliminado tras la comprobación) devolvió 71 campos y los 3 correos reales
  en el orden esperado, con la fecha centinela `4000-01-01` intacta sin
  transformar y sin fuga de las claves contenedoras de correo hacia los
  campos planos.
- `/tools/users/list` con la sesión real renderizó 25 filas reales de la
  sociedad CYC con `aria-label` de detalle correcto por fila y sin errores
  en el log del servidor de desarrollo.
- No se realizó un clic real en una fila desde un navegador: no hay
  Playwright ni un navegador headless instalado en este entorno. La
  apertura del diálogo por clic y por teclado (Enter/Espacio) sí está
  cubierta por pruebas automatizadas con Testing Library sobre el
  componente real (acción de servidor simulada), pero falta una
  comprobación visual en navegador real.

## 2026-08-12 - Listado Meta4 de usuarios

### Cambios

- Primera herramienta funcional de usuarios Meta4: operación
  `CSP_POWER4_USER_ALL` con `META4_USERS_LIST_URL`, sociedad solo desde
  `getMeta4OperationalContext()` y cookie vía `executeAuthenticatedSoap`.
- Parser con normalización 1|N|0 de `Csp_Carga_UsersRecordSet`, validación de
  estructura vs lista vacía, dedupe por `id_Empleado`, `id` como string con
  ceros y ordenación numérica-digit sin `Number()`.
- Ruta `/tools/users/list` con Data Table shadcn + TanStack Table v8: búsqueda
  sin acentos, ordenación, paginación 25 y estados debug/error/vacío.
- Registro `users.consult` pasa a implementado (`Listado de usuarios`).

### Verificación automática

Se ejecutaron correctamente:

- `npm run lint`
- `npm run typecheck`
- `npm test` — 36 archivos y 137 pruebas correctas.
- `npm run build`
- `git diff --check`
- `git status --short`

Corrección post-review: `compareEmployeeIds` movido a
`employee-id.ts` (sin deps SOAP); `parser.ts` marcado `server-only`; cabecera
«Nombre y apellidos». Revalidación focalizada: lint, typecheck y
`npm test -- src/lib/meta4/users src/components/tools/users` (5 archivos /
25 pruebas).

No se realizó una llamada Meta4 real ni inspección WSDL en la VM.

## 2026-08-12 - Meta4 society profile + Settings dialog

### Cambios

- Tras login Meta4 real se consulta `CSP_CONSULTA_ORO_INTRAN_NEW` (endpoint
  provisional `META4_USER_PROFILE_URL`) en secuencia CYC→IBER→COLL, se cifra el
  perfil con DPAPI y se persiste de forma atómica junto con SoapSession,
  company de sociedad y LocalBrowserSession.
- La sociedad operativa se resuelve solo en servidor con
  `getMeta4OperationalContext()`; el cliente no puede sustituirla.
- Migración `003_meta4_user_profile.sql` y esquema 3; los backups eliminan el
  perfil cifrado además de sesiones e imports.
- La sidebar muestra la sociedad o `Modo desarrollo` sin selector de empresas.
  Ajustes pasa a un Dialog grande con secciones de perfil Meta4; `/settings`
  reutiliza el mismo contenido.

### Verificación automática

Se ejecutaron correctamente:

- `npm run setup`
- `npm run lint`
- `npm run typecheck`
- `npm test` — 32 archivos y 110 pruebas correctas.
- `npm run build`
- `git diff --check`
- `git status --short`
- Migraciones 001/002/003 en SQLite temporal: `user_version=3`,
  `integrity_check=ok`, `foreign_key_check` vacío, tabla
  `meta4_user_profile` y columna `companies.society_code` presentes.

No se realizó una llamada Meta4 real ni inspección WSDL en la VM; el
endpoint CSP permanece provisional.

## 2026-08-12 - Nova + Home Command Center

### Cambios

- Migración de shadcn/ui de `radix-luma` a `radix-nova` mediante
  `npx shadcn@latest apply nova -y`; tokens cian del preset `b1temovYm`,
  Inter y `registries.@assistant-ui` restaurados tras el apply.
- Nuevos componentes shadcn: `empty`, `scroll-area`.
- Inicio (`/home`) rediseñado como command center: trigger de búsqueda,
  paleta con `CommandDialog` y filtrado vía `searchTools`, dock de módulos con
  `Tabs` + `ScrollArea`, tarjetas compactas (`ToolCard`) y actividad reciente
  desde `workspace.recentTools`.
- `Ctrl+K` en `/home` abre la paleta de herramientas; en otras rutas mantiene
  la búsqueda de conversaciones en sidebar.
- Registro: `searchTools` incluye nombre de módulo; eliminados `QUICK_TOOL_IDS`
  y `getQuickTools`; añadido `getModuleTools`.

### Verificación automática

Se ejecutaron correctamente:

- `npm run lint`
- `npm run typecheck`
- `npm test`
- `npm run build`
- `git diff --check`
- `git status --short`

## 2026-08-11 - Autenticación DEBUG aislada para desarrollo

### Cambios

- Se añadió un modo `debug` server-only habilitable exclusivamente con
  `NODE_ENV=development` y `POWERMETA4_DEBUG_AUTH=true`, con usuario de
  desarrollo configurable y errores saneados para estado deshabilitado o no
  permitido.
- La migración `002_debug_auth_mode.sql` incorpora `auth_mode` restringido a
  `meta4`/`debug`; las sesiones anteriores migran a `meta4` y el esquema local
  pasa a la versión 2 sin cambiar el formato de backup (versión 1).
- La cookie conserva solo un nonce opaco; SQLite guarda un hash y un ID interno
  independiente. Las sesiones debug no crean ni restauran SoapSession, no usan
  DPAPI y no pueden caer a una sesión Meta4 antigua.
- El logout debug revoca solo la sesión local presentada. El logout Meta4
  mantiene el cierre global: elimina SoapSession, sesiones locales asociadas y
  cache de restauración.
- Se separaron el contexto resuelto server-only y `AuthView`; snapshots,
  Zustand, sidebar y Ajustes no serializan IDs, hashes, nonce, cookies,
  expiraciones ni tokens. Las rutas de workspace y backups resuelven el
  contexto central y los imports conservan el hash solo en servidor.
- El cliente SOAP exige `mode === 'meta4'` antes de cualquier acceso
  operacional, DPAPI, renovación o red, y devuelve `META4_SESSION_REQUIRED`
  en debug.
- `/login` muestra un segundo formulario sin campos y el botón de debug solo
  cuando el servidor lo autoriza. Sidebar y Ajustes muestran el estado de
  desarrollo, y los ZIP siguen eliminando todas las sesiones.
- Se corrigió el falso rechazo del login debug cuando la base activa todavía
  estaba en esquema 1: página, Server Action y servicio usan ahora la misma
  evaluación `isDebugAuthEnabled()`. Los errores reales de configuración
  conservan sus códigos exclusivos; SQLite e infraestructura devuelven un
  mensaje cliente distinto y registran solo nombre/código saneados en servidor.

### Verificación automática

Se ejecutaron correctamente:

- `POWERMETA4_DATA_DIR=<directorio temporal> npm run setup`
- `npm run setup` sobre la base activa, seguido de comprobación explícita de
  migraciones 001/002, columna `auth_mode`, integridad `ok` y cero errores de
  foreign keys.
- `npm run lint`
- `npm run typecheck`
- `npm test` — 27 archivos y 97 pruebas correctas.
- `POWERMETA4_DEBUG_AUTH=true npm run build`
- `git diff --check`

### Comprobación controlada

- Con desarrollo y flag `false`, `/login` devolvió 200 sin botón debug.
- Con desarrollo y flag `true`, `/login` devolvió 200 con el botón debug.
- Tras aplicar la migración 002 a la base activa, el formulario debug real
  creó la sesión local y navegó a `/home`; workspace respondió 200.
- En una SQLite temporal se creó una sesión debug y, al desactivar el flag, se
  revocó y resolvió a `null` aun con una SoapSession antigua presente, sin
  utilizarla.
- Con `POWERMETA4_DEBUG_AUTH=true`, `npm run start` devolvió `/login` 200 sin
  botón debug; producción no habilita el bypass.
- No se realizó una llamada Meta4 real ni una prueba E2E visual con credenciales
  reales; esas comprobaciones siguen fuera de alcance sin VM/credenciales.

## 2026-08-06 - Corte definitivo a node:sqlite

### Cambios

- Se reemplazó la persistencia SQLite por `node:sqlite`/`DatabaseSync` y se
  fijó Node `>=24.15 <25`; se eliminaron la configuración, migraciones y
  artefactos generados del ORM anterior.
- Se centralizaron `BACKUP_VERSION`, `DATABASE_SCHEMA_VERSION` y
  `BACKUP_DATABASE_PATH`; el manifest y la validación usan exclusivamente las
  cinco claves aprobadas.
- Se añadieron migraciones SQL propias con huellas SHA-256, bootstrap vacío,
  transición única segura, repositorios explícitos, ramas persistentes,
  idempotencia y recuperación de mensajes interrumpidos.
- La exportación mantiene el lock de escrituras únicamente durante
  `backup()`; la restauración exige compatibilidad exacta, no ejecuta
  migraciones y conserva rollback conjunto de base y uploads.
- SOAP, DPAPI, cookies HttpOnly y límites de las rutas locales se conservaron
  funcionalmente.

### Verificación automática

Se ejecutaron correctamente:

- `npm install`
- `npm run setup`
- `npm run lint`
- `npm run typecheck`
- `npm test` — 19 archivos y 65 pruebas correctas.
- `npm run build`
- `git diff --check`
- `git status --short`

## 2026-08-05 - Persistencia local, autenticacion SOAP y copias seguras

### Cambios

- Se verifico Node.js 24.18.0, TypeScript 7.0.2, Next.js 16.3.0, React
  19.2.8, assistant-ui 0.15.4, module esnext, moduleResolution bundler y la
  ausencia de type: module antes de preparar la persistencia local.
- Se añadió el esquema local inicial con migraciones SQL propias y setup
  idempotente bajo `POWERMETA4_DATA_DIR`; la persistencia anterior quedó
  sustituida por la implementación definitiva con `node:sqlite`.
- El bootstrap crea Empresa local solo si no hay empresas y usa un UUID
  generado. El codigo no depende de company-local ni recrea la empresa tras
  renombrarla.
- El workspace y el chat son server-authoritative. Zustand ya no persiste datos
  funcionales en localStorage; el cliente mantiene solo el snapshot temporal.
  Los mensajes usan contenido JSON, IDs idempotentes y estados no ambiguos.
- Se implementaron SOAP Meta4, XML escapado, Faults, cookies, DPAPI
  CurrentUser, cookie local opaca, single-flight de restauracion y renovacion
  de sesion para operaciones autenticadas.
- Se mantuvo src/proxy.ts por la convencion real de Next.js 16.3; no ejecuta
  la persistencia, DPAPI ni SOAP.
- Se creo /settings con Tabs, Card, Button, Badge, Alert, AlertDialog,
  Progress, Separator, Skeleton e Input oficiales de shadcn.
- Se implementaron exportacion SQLite consistente e importacion validate/
  confirm/cancel con manifest, checksum, limites, proteccion Zip Slip y
  symlinks, importId opaco asociado a sesion, expiracion, consumo atomico,
  maintenance lock, reemplazo atomico y rollback.

### Verificacion automatica

Se ejecutaron al finalizar:

- npm run setup
- npm test
- npm run lint
- npm run typecheck
- npm run build
- git diff --check
- git status --short

Resultado de la ejecucion: 14 archivos de prueba y 43 pruebas correctas.

### Comprobacion manual

- Se verifico el bootstrap local idempotente y la base SQLite creada bajo un
  directorio de datos controlado.
- Se verifico exportar, validar, rechazar una sesion distinta, detectar un
  checksum alterado, expirar un import, restaurar una vez y limpiar temporales.
- No se realizo una llamada Meta4 real: faltan credenciales y una salida
  verificable del proveedor.

## 2026-08-04 — Corrección de workspaces locales y herramientas ERP

### Cambios

- `CompanyId` ahora admite empresas locales dinámicas. El store v3 persiste
  `companies`, crea workspaces vacíos, selecciona nuevas empresas y protege la
  última al eliminar.
- La cabecera de la sidebar integra logo, producto y empresa activa en un único
  selector, con creación, submenús de selección/eliminación y confirmaciones.
- Herramientas separa el enlace de navegación del control de expansión y abre
  automáticamente el grupo al entrar en un módulo.
- `ModuleWorkspace` es la plantilla común de los cinco módulos. Usuarios dejó
  de tener CRUD local; sus rutas antiguas redirigen al catálogo y sus cuatro
  acciones están preparadas para sistemas ERP externos.
- Las tarjetas no implementadas no navegan ni registran actividad y anuncian
  `Esta herramienta estará disponible próximamente.`. Las recomendaciones ERP
  siguen usando el registro central y `send={false}`.
- Se eliminaron los tipos, componentes, validación y pruebas del CRUD local de
  usuarios. La migración v2→v3 conserva chats y elimina únicamente `users`.

### Verificación real

- `npm install` — correcto; dependencias al día y sin cambios de dependencias.
- `npm run lint` — correcto.
- `npm run typecheck` — correcto.
- `npm test` — correcto: 4 archivos y 18 pruebas.
- `npm run build` — correcto; se generaron las rutas privadas previstas y no existe
  `/inbox`.
- `git diff --check` — correcto.
- Revisión funcional — correcta: creación/eliminación de workspace local,
  selector integrado, expansión de Herramientas sin cambiar la URL, catálogo de
  Usuarios sin CRUD, redirección de rutas antiguas, 404 de `/inbox`,
  recomendaciones sin envío automático y consola sin errores ni avisos.

## 2026-08-04 — Iteración multiempresa, autenticación y herramientas

### Cambios

- Se añadió autenticación local con Server Actions, cookie HttpOnly HMAC,
  expiración, `src/proxy.ts`, `requireSession`, login, logout y variables de
  desarrollo en `.env.example`.
- Se integró `next-themes` para Claro, Oscuro y Sistema.
- Se creó `workspaceStore` persistido bajo
  `powermeta4-workspace-store`, indexado por `activeCompanyId`, con migración
  única y segura desde `powermeta4-chat-store`.
- Se añadieron Empresa Principal, CyC Quality y Nexo Operativo, con aislamiento
  de chats, favoritos, usuarios, modelo y actividad.
- Se compuso la sidebar con selector de empresa, herramientas, favoritos,
  chats, menú de usuario y Sheet móvil, sin rail ni controles duplicados.
- Se eliminó completamente Inbox y se creó el launchpad de Herramientas,
  catálogos ERP y el workspace funcional de Usuarios.
- Se centralizaron cinco módulos y veinte acciones en
  `src/lib/tools/registry.ts`; las recomendaciones ERP consumen ese registro y
  solo rellenan el composer sin ejecutar acciones.
- Se añadieron `/chat/new`, `/chat/[chatId]`, creación/consulta/detalle de
  usuarios y páginas de catálogo para los demás módulos.

### Verificación real

- `npm install` — correcto; añadió únicamente `next-themes@0.4.6` y actualizó
  `package-lock.json`.
- `npm run lint` — correcto.
- `npm run typecheck` — correcto.
- `npm test` — correcto: 5 archivos y 16 pruebas.
- `npm run build` — correcto; generó `/`, `/chat/[chatId]`, `/chat/new`,
  `/home`, `/login`, `/tools`, `/tools/[moduleId]` y las rutas de Usuarios; no
  generó `/inbox`.
- `git diff --check` — correcto.

### Revisión manual realizada

Se comprobó login incorrecto y correcto, logout, protección de rutas, selector
de empresa, aislamiento de CyC, creación y consulta de un usuario, validación
de campos, menú de temas, sidebar expandida/colapsada, Sheet móvil, creación
de chat vacío, recomendaciones sin selección inicial, rellenado editable sin
envío, streaming, `/inbox` como 404, consola sin errores, ausencia de rail y
ausencia de overflow horizontal a 1440, 1024, 768 y 390 px.

## Entradas anteriores

Las entradas históricas de las iteraciones anteriores se conservan en el
historial Git. La eliminación de Inbox y los límites actuales descritos arriba
son la referencia vigente.
