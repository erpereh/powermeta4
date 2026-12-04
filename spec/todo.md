# powermeta4 - estado de tareas

## Cierre de la revisión de reutilización del RAG — 2026-12-04

- [x] Resolver los 31 originales pendientes por SHA-256. Incorporar 22 a la recuperación ordinaria y cuatro a la consulta local. Conservar una edición equivalente y documentar cuatro exclusiones. Dejar los tres originales restringidos fuera de la distribución actual.
- [x] Confirmar 18/18 casos públicos léxicos y 18/18 híbridos, las cuatro abstenciones, los calendarios por territorio y año y la recuperación local de ITSS.
- [x] Verificar los 439 PDF, pasajes y vectores de PeopleNet y la misma evidencia y citas en las 20 consultas. Registrar el límite del proveedor de chat y la respuesta local comprobada en el acta de equivalencia.
- [x] Ensayar la reversión en una raíz aislada y activar `sealed-ecd9496603d4f0edfd3c7603572e0f6f29c2b42456fcd648f79f1e679f8ee777` con cero originales públicos pendientes.
- [x] Reconstruir e instalar el paquete portátil en una raíz vacía. Verificar los 22 objetos de Git LFS y la coincidencia del SHA-256 restaurado con el índice activo.

## Ajustes de recuperación e instalación portátil del RAG — 2026-12-04

- [x] Conservar los pasajes distintos de una misma página en el planificador. Resolver las consultas explícitas de identificadores desde la tabla de PeopleNet mediante su fila y cita cuando la correspondencia es inequívoca.
- [x] Cargar en el worker los vectores de la colección consultada. Comprobar la respuesta de los idiomas Brasileño y Genérico con la tabla de la página 11 del manual.
- [x] Interpretar fechas escritas y numéricas en formato español y reconocer consultas de convenios sectoriales. Añadir a la evaluación pública una fecha histórica en la propia pregunta y comprobar la versión del artículo.
- [x] Empaquetar el índice validado con los 439 PDF de PeopleNet y probar su instalación en una raíz vacía. La copia mantiene el SHA-256 del índice y pasa 12/12 casos públicos léxicos y 12/12 híbridos.

## Integración del RAG público — 2026-12-04

- [x] Actualizar `davidev` a la publicación de la biblioteca y verificar con Git LFS y SHA-256 los 2.312 originales publicados.
- [x] Exportar el índice activo de PeopleNet e importarlo en una raíz separada. El candidato conserva 439 PDF y la misma evidencia léxica de PeopleNet en las 20 consultas de control.
- [x] Contabilizar 2.395 archivos y 1.919 documentos y ediciones. El índice léxico admite 1.901 archivos, incluidos 23 de consulta solo local, cubre 380 mediante otra representación, excluye 83 y deja 31 pendientes de verificar sus condiciones de reutilización.
- [x] Validar 12 casos de recuperación léxica, incluidas cuatro abstenciones, los enlaces oficiales y los filtros por vigencia, derogación, edición fiscal y territorio.
- [x] Implementar el progreso atómico por lote, la clasificación de cuota y la reversión de generaciones. Probar con respuestas simuladas la rotación por límite propio, una credencial revocada, la pausa compartida y la reanudación. La prueba de publicación desde raíces separadas comprueba el regreso al índice previo.
- [x] Completar la ingesta con el mismo modelo de 4.096 dimensiones. La clave 2 tenía cuota propia disponible cuando se agotó la clave 1. Se confirmaron 114.937 vectores públicos y un pasaje filtrado por el proveedor.
- [x] Evaluar la copia sellada. La recuperación pública pasó 12/12 casos en modo léxico y 12/12 en modo híbrido, con cuatro abstenciones en cada modo. PeopleNet acertó 19/20, incluidas las cinco abstenciones esperadas.
- [x] Comprobar las citas autenticadas y ensayar la reversión con el candidato real. Después del ensayo, activar `sealed-341062afed3841cdbc3d7934b7a2f9c32a0b46d13fa3728d7de9900f61be778e` y verificar en la raíz activa los 439 PDF, el inventario público y la recuperación de ambos orígenes.

## Publicación de la biblioteca en GitHub — 2026-12-04

- [x] Versionar el inventario y la cobertura completos y preparar 2.312
      originales para Git LFS, con las 83 excepciones documentadas por fuente.
- [x] Permitir la verificación de una copia de GitHub mediante el inventario,
      sin el estado de recopilación ni descargas adicionales de las fuentes.

## Integración de ramas y biblioteca — 2026-12-04

- [x] Conservar los cambios pendientes de la biblioteca y los cambios de
      `davidev` en el chat, el workspace y el espejo DEBUG.
- [x] Respaldar y verificar los archivos del worktree de `davidev` y comprobar
      la integridad de sus dos bases SQLite en la copia.
- [x] Verificar la compilación, el tipado, el chat con datos ficticios, los
      2.395 originales del corpus y el paquete RAG versionado en una copia temporal.
- [x] Ejecutar la suite completa con datos aislados. Pasan 1.971 pruebas y
      quedan 38 omitidas por la configuración de la suite.
- [x] Actualizar el prompt de integración con la ingesta reanudable, las cinco
      credenciales autorizadas y el tratamiento de los límites compartidos.

## Biblioteca documental pública — 2026-12-04

- [x] Recopilador local con descubrimiento por fuente, descarga reanudable, validación de formatos, deduplicación y verificación por SHA-256.
- [x] Inventario jurídico-laboral ampliado a 1.919 documentos y ediciones, con 2.395 archivos únicos y 2.267.773.226 bytes.
- [x] Ampliar la selección a 187 publicaciones sobre convenios estatales y territoriales y 85 publicaciones judiciales. Contrastar el registro provincial de hostelería de Cuenca en REGCON.
- [x] Resolver 47 de las 173 incidencias iniciales mediante descargas directas, el navegador o ediciones oficiales alternativas. Se incorporaron los modelos del SEPE de contrato indefinido y temporal en castellano.
- [x] Recuperar 64 impresos adicionales del SEPE mediante el navegador integrado. Incluyen modelos ordinarios, anexos, prórrogas y los 20 modelos del Plan de Recuperación.
- [x] Recuperar los seis archivos pendientes de Certific@2, los impresos de prestaciones localizados y la plantilla colectiva del Mecanismo RED.
- [x] Cerrar las 32 incidencias restantes del inventario. Incluye las guías vigentes del SEPE y todos sus capítulos en HTML, la NTP 1231 y cinco originales oficiales preservados como copias de archivo históricas.
- [x] Preparar el prompt de continuidad con las entradas, restricciones y criterios de aceptación de la futura integración documental.
- [x] Conservar los manuales PeopleNet y el paquete RAG. Entrada local preparada para el futuro mantenimiento con `--source`.
- [ ] Ampliar los ámbitos territoriales y verificar las condiciones de reutilización del CENDOJ para el uso previsto.
- [ ] Integrar la nueva biblioteca en el RAG en una fase posterior.

## Validación del chat en DEBUG — 2026-12-03

- [x] Sembrar datos ficticios utilizables por las siete lecturas de Inicio,
      incluido un certificado generado en PDF y el cuadre portugués.
- [x] Conservar los filtros del seguimiento, las referencias de la rama y el
      valor cero de un cálculo. Permitir que una suma de una persona sea
      operando de una comparación y que la tarjeta vuelva a cargar el cálculo.
- [x] Abrir en el navegador un resultado mixto con datos de nómina, un
      documento, una imagen y una página del manual LN4.
- [x] Obtener en un turno con el modelo real las siete tarjetas de Inicio,
      incluido Primavera para la sociedad activa y el PDF del certificado.
- [x] Probar cada lectura por separado y cotejar las filas, los importes
      solicitados y el PDF directamente desde el navegador.
- [x] Probar adjuntos de texto, hoja de cálculo y PDF, visión en tres
      formatos, citas LN4, cancelación, edición, recarga y regeneración
      después de un error del proveedor.
- [x] Interrumpir una consulta al cambiar de sociedad y comprobar que el
      turno siguiente solo muestra datos de la sociedad activa.
- [x] Pasar 91 pruebas dirigidas de chat, sesión, workspace y espejo con
      los tiempos de Vitest ampliados en la ejecución.
- [x] Completar la compilación, la comprobación de tipos y la revisión
      del diff. El lint global sigue señalando formato previo.

## Modo DEBUG con espejo local de PeopleNet — 2026-12-02

- [x] Esquema del espejo generado desde los metadatos ya versionados y las
      tablas que cita el código: 330 tablas, 8.513 columnas.
- [x] Traductor de T-SQL a SQLite con las construcciones del repositorio y
      error explícito en lo que no reproduce.
- [x] Pool, petición y transacción compatibles con `mssql` para lecturas y
      escrituras, con secuencias de Meta4 y `INFORMATION_SCHEMA`.
- [x] Población inventada y coherente por nombre de columna, con catálogos,
      plantilla `RECIBO`, pagas, acumulados, seguridad y contador del alta.
- [x] La sesión de DEBUG resuelve perfil, sociedad y workspace con la misma
      lectura que un login real; la interfaz avisa de que los datos son
      locales.
- [x] `npm run peoplenet:offline-check`: lecturas reales, pantallas con sesión
      DEBUG, escrituras con ensayo y las 145 sentencias del portal.
- [ ] Reproducir el cálculo completo del Registro Retributivo
      (`SSP_PROCESS_ACUM`) en el espejo; ahora responde con conceptos de
      muestra.
- [ ] Sembrar los PDF que PeopleNet guarda (recibos, certificados,
      proyecciones) o dejar el aviso definitivo en la descarga.
- [ ] Espejo de los servicios SOAP del portal, si alguna vez hace falta
      probarlos sin la máquina.

## Sincronización de ramas — 2026-12-02

- [x] Integrar `davidev` y `salvadev` con sus avisos globales y el bloqueo de
      cuentas. Comprobar que Git excluye los volcados privados de PeopleNet.
- [x] Pasan typecheck, build y la revisión del diff. La suite completa
      aprueba 1.978 pruebas y omite dos. Pasan las diez pruebas dirigidas
      del bloqueo con datos ficticios.
- [x] Revisar el lint. El checkout local conserva nueve avisos de oxlint y
      oxfmt señala 828 archivos. Con finales LF, la integración no introduce
      incumplimientos de formato.
- [x] Preparar la comprobación de tipos en un checkout nuevo. El primer run
      del PR falló por `RouteContext`, que genera Next.js. Pasaron en local
      `npm exec -- next typegen` y `npm run typecheck` en ese orden.

## Cambio de puesto y avisos globales — 2026-12-01

- [x] Sustituir el contenido apilado por Persona, Cambio y Revisión.
      Conservar el borrador al volver y pedir confirmación antes de grabar.
- [x] Retirar los avisos técnicos de la pantalla y mostrar los resultados
      con el toast global. Mantener las validaciones vinculadas a los campos
      y los controles de recuperación en sus pantallas.
- [x] Revisar el flujo y la posición de los avisos con datos ficticios en
      Chromium, en claro y oscuro, a 1440, 1024, 768 y 390 px.
- [x] Pasan el chequeo de tipos, la compilación, la revisión del diff y la
      suite en cuatro lotes (1.967 aprobadas y dos omitidas). El lint
      mantiene nueve avisos y formato previo en 826 archivos.

## Integración de `salvadev` en `davidev` — 2026-12-01

- [x] Conservar los cambios de ambas ramas y reunir sus entradas de tareas y
      changelog. Los archivos exclusivos coinciden con sus ramas de origen.
- [x] `npm run typecheck`, `npm test` (1.964 aprobadas, dos omitidas),
      `npm run build` y `git diff --check` correctos. `npm run lint` mantiene
      nueve avisos de oxlint y detecta formato heredado en 826 archivos.

## Evaluación del chat con IA — 2026-12-01

- [x] Probar desde el navegador la conversación, el seguimiento, los manuales,
      los adjuntos, la visión y las lecturas encadenadas con el modelo
      configurado y las muestras DEBUG.
- [x] Corregir el login DEBUG sin configuración Meta4, el contexto del
      seguimiento documental, las instrucciones de ejemplos LN4 y
      comparaciones, y la indicación del formulario de alta.
- [x] Pedir la persona en una consulta local de nómina sin matrícula o nombre.
      Conservar el error de saturación del proveedor al recargar.
- [x] Hacer que `chat:evaluate` falle si hay un error o una respuesta vacía
      en cualquier turno. Verificar los códigos de salida con respuestas
      controladas.
- [x] Confirmar con un proveedor controlado la recarga, las ramas, los
      adjuntos, la cancelación y la regeneración tras un fallo.
- [x] Ejecutar typecheck, build y la suite completa. Pasaron 1.883 pruebas
      y se omitieron dos. El lint global sigue señalando el formato
      pendiente en 741 archivos.
- [ ] Repetir con el modelo real los casos de LN4, seguimiento, comparación
      y alta. OpenRouter agotó la cuota diaria durante la repetición.
- [ ] Ejecutar las siete lecturas reales y sus seguimientos en la VM con
      [la guía de pruebas manuales](../docs/pruebas-chat-ia.md).

## «Impersonarse» editable — 2026-12-01

- [x] Resuelto en el diccionario cómo escribe la pantalla: `MULTISELECTION` y
      `VALIDATE` sobre `M4RSC_USERS_TO_IMPERSONATE` (clave doble, solo alta y
      baja), un usuario de depuración por usuario y la identidad en curso con
      su motivo (`NEW_IMPERSONATION`).
- [x] Formulario con las tres secciones, el buscador de cuentas de la sociedad
      activa y la validación repetida en servidor.
- [x] Comprobación de la máscara por objeto y operación en `M4RDC_SEC_LOBJ`.
- [x] Grabación conjunta en una transacción con `META4_APP_USER_MODE`, y aviso
      expreso de que autorizar una suplantación es un permiso de seguridad.
- [x] `tsc`, `oxlint`, `oxfmt` y las pruebas: 11 nuevas entre el plan de la
      suplantación y la pantalla.
- [x] Ensayo contra PeopleNet con la sesión del usuario, siete casos y solo
      recuentos: el alta de un autorizado y el alta del usuario de depuración
      se aceptan por separado; las tres tablas juntas salen como tres
      sentencias de la misma transacción; una identidad cuya cuenta no está
      autorizada y una cuenta que no pertenece a la sociedad activa se rechazan
      antes de llegar a la base; al releer, las tres tablas siguen vacías, así
      que el ROLLBACK no deja nada; y «Grabar» responde que está desactivada
      mientras el servidor esté en ensayo. La cuenta de la prueba no tenía
      ninguna suplantación autorizada, que es lo que guarda esta base.

## «Mantenimiento de usuarios» editable — 2026-12-01

- [x] Resuelto en el diccionario cómo graba la pantalla: la cuenta por el nodo
      raíz, los accesos de `M4RSC_APP_USR_ROLE` con alta y baja de filas y su
      comprobación de duplicados, y los alias de `M4RSC_USER_ALIAS`. Ninguna de
      las tres tablas tiene auditoría.
- [x] Formulario con los campos de la cuenta, los accesos editables y los
      alias, con la validación repetida en servidor y los catálogos de roles,
      sociedades y dominios leídos de PeopleNet.
- [x] Grabación conjunta en una transacción, con el mismo `META4_APP_USER_MODE`
      que «Usuarios de aplicación».
- [x] Ensayo real contra PeopleNet con la sesión del usuario: el alta, el
      cambio de vigencia y la baja de un acceso se aceptan por separado; la
      cuenta y un acceso juntos salen como dos sentencias en la misma
      transacción; un perfil repetido se rechaza antes de llegar a la base; al
      releer la ficha los accesos y el comentario siguen como estaban, y
      «Grabar» responde que está desactivada mientras el servidor esté en
      ensayo.
- [x] Grabación real probada el 2026-12-01 con `META4_APP_USER_MODE=directo`
      sobre la cuenta de aplicación del propio usuario de la sesión: una sola
      transacción con el comentario de la cuenta, el cambio de vigencia de un
      acceso que ya tenía y el alta de un acceso con vigencia ya caducada, que
      no otorga permiso efectivo. Al releer, la ficha traía un acceso más con
      la fila nueva presente, la vigencia cambiada y el comentario nuevo. Una
      segunda grabación con la ficha original dejó el cambio de vuelta y la baja
      de la fila; una lectura posterior de `M4RSC_APP_USR_ROLE` no encontró
      ningún resto y la fila tocada quedó sellada con usuario, rol y fecha, que
      es lo único que registra el cambio porque la tabla no tiene auditoría.
      El servidor de desarrollo sigue en ensayo: el flag no se tocó en
      `.env.local`.

## «Usuarios de aplicación» editable — 2026-12-01

- [x] Resuelto en el diccionario cómo graba Meta4: sin procedimiento, columna a
      columna sobre `M4RSC_APPUSER`, con cuatro obligatorios en el formulario y
      una sola columna `NOT NULL` en la tabla. Sin tabla de auditoría `AUC_*`.
- [x] Formulario editable con los 41 campos, sus catálogos y la validación
      repetida en servidor; contraseña y conmutadores LN4 fuera, explicados.
- [x] Ensayo y grabación con `META4_APP_USER_MODE` (`ensayo` por defecto) y
      comprobación de `M4RDC_SEC_LOBJ.MASK_UPD` antes de escribir.
- [x] Ensayo real contra PeopleNet con la sesión del usuario: el `UPDATE` de
      una columna se acepta, afecta a una sola fila, no se confirma, y al
      releer la cuenta el valor sigue como estaba. La validación rechaza dos
      campos imposibles antes de llegar a la base, y «Grabar» responde que está
      desactivada mientras el servidor esté en ensayo.
- [x] Grabación real probada el 2026-12-01 con `META4_APP_USER_MODE=directo`
      pasado solo a esa ejecución, sin tocar `.env.local`: sobre la cuenta de
      aplicación del propio usuario de la sesión y solo su comentario. El
      `UPDATE` afectó a una fila, se confirmó, una relectura posterior devolvió
      el valor nuevo, y un segundo cambio lo dejó como estaba. La fila quedó
      sellada con usuario, rol y fecha, como hace la LDB. La base es prenómina,
      que se recopia de producción cada día.
- [x] `LOCK_UNLOCK_USER` y `FILL_IS_LOCK_USER` traducidas del LN4
      (`M4RCH_RULES3`, objeto `SRTC_APPUSER_PRG`): «Usuario bloqueado» ya se
      edita. La ficha muestra el valor derivado —bloqueo del administrador o
      intentos agotados— y dice cuál de los dos es; al grabar, bloquear escribe
      `IS_LOCK`, y desbloquear escribe además el contador a cero y el sello de
      `INACTIVITY_RESET`. La regla solo se aplica si el conmutador se ha
      tocado. `IS_LOCK` no está en el catálogo del formulario, así que el
      navegador solo mueve el conmutador.
- [x] Comprobado contra la base que la derivación no da falsos positivos:
      ninguna cuenta tiene los dos contadores a cero, que daría «bloqueado» por
      `0 >= 0`. Hay unas pocas bloqueadas, por el administrador y por intentos.
- [x] Ensayo real del bloqueo con la sesión del usuario: sin tocar el
      conmutador no se escribe ninguna columna; al tocarlo, el cambio llega al
      `UPDATE` como `IS_LOCK` y la transacción acaba en `ROLLBACK` sin dejar
      nada escrito.
- [ ] Sin ensayar contra la base el camino del desbloqueo, que escribe tres
      columnas: no hay ninguna cuenta de persona bloqueada en la sociedad
      activa, y la pantalla no deja abrir cuentas de otra. Cubierto solo por
      pruebas unitarias.
- [x] `SAVE_FORBID_PORTAL_LOGIN` traducida, y resultó no escribir
      `LOGON_TYPES_FORBIDDEN`: crea o borra una fila en
      `M4RSC_LOGON_TYPE_FORBIDDEN`. La casilla sigue sin editarse —sería una
      cuarta tabla, fuera de lo aprobado—, pero ya se lee de esa tabla y la
      ficha muestra su estado real con el motivo corregido. Decisión del
      usuario del 2026-12-01: solo el bloqueo.
- [x] Resueltas las constantes `C_LOGON_TYPE_USR_PWD` y
      `C_CLIENT_TYPE_GRP_PORTAL`: están en `M4RCH_ITEMS` como constantes del
      nodo, las dos con valor `1`. La del portal cuadra con
      `M4RSC_CLIENT_TYPE_GROUP`, que tiene una sola fila. La del tipo de
      conexión no cuadra con su nombre —el `1` de `M4RSC_LOGON_TYPES` es LDAP y
      el repositorio Meta4 es el `0`—, y queda anotado en el código.
- [ ] La contraseña no se podrá editar nunca desde aquí: la cifra Meta4.

## Las tres vistas, como las lee PeopleNet — 2026-12-01

- [x] Resueltas en el diccionario Meta4 las sentencias de los tres objetos
      (`SRTC_APPUSER_PRG`, `SRTC_MT_INTERNAL_APPUSERS` con sus nueve nodos y
      `SRTC_MT_USERS_TO_IMPERSONATE` con `SSC_DEBUG_USERS` y
      `SSC_USER_IMPERSONATION`), sus tablas reales y el tipo extendido de cada
      columna. Documentado en `docs/vistas-usuarios-peoplenet.md`.
- [x] `ID_USER_TYPE` resuelto: valores literales con nombre en
      `M4RSC_USR_TYPES`, no un catálogo de códigos.
- [x] Los enumerados `SSOWEB_TYPE`, `ID_VERIFICATION_METHOD` y
      `LOGON_TYPES_FORBIDDEN` resueltos como tipo: son números y un enumerado
      `0|1|2`, no booleanos, y la ficha muestra su código.
- [x] Las ocho sentencias ejecutadas contra PeopleNet en las tres sociedades.
      Solo recuentos: el listado devuelve cuentas en las tres, la ficha trae sus
      50 columnas con unas dos terceras partes con valor, los perfiles salen con
      su categoría y sociedad, y las tres tablas de suplantación están vacías en
      esta base, así que el panel muestra su mensaje de «sin autorización».
- [x] `npx tsc --noEmit` limpio. `oxlint` y `oxfmt` pasan sobre los 14 archivos
      tocados. Las 51 pruebas de las cuatro carpetas afectadas pasan; el único
      fallo visto fue un `timeout` de 5 s de la prueba DEBUG de «Usuarios de
      aplicación» al ejecutar la suite mientras corrían las consultas a
      PeopleNet, y pasa al ejecutar su fichero aislado.
- [x] Recorrido hecho sobre la sesión Meta4 que dejó el login del usuario en la
      aplicación (2026-12-01). El usuario y las sociedades salen de la sesión
      guardada, no del script, y la sesión SOAP se descifró viva. Resultados,
      solo recuentos: sociedad activa resuelta en servidor; el listado devuelve
      633 cuentas de las 648 filas del `INNER JOIN`, porque 15 personas tienen
      más de una ficha en la sociedad y la cuenta se cuenta una vez (ninguna
      fila se pierde por falta de nombre); la ficha trae tipo, rol y sociedad
      por defecto resueltos, 5 de 7 campos de contraseña y 7 de 10 de acceso con
      valor, cero alias y cero tipos de conexión prohibidos —ambos como «sin
      filas», no como pendiente—, la última conexión con fecha y ninguna nota
      pendiente; la ficha de mantenimiento trae su perfil con el nombre de la
      sociedad resuelto y la única nota pendiente prevista, la del comentario
      por perfil; el panel de suplantación sale con cero autorizados, cero
      usuarios de depuración y ninguna identidad en curso, que es lo que guarda
      esta base. Quince fichas seguidas se abrieron sin un solo fallo.
- [x] Las dos puertas de pertenencia comprobadas contra datos reales: una cuenta
      de otra sociedad y una cuenta que no es de persona se rechazan con
      `APP_USER_FORBIDDEN`.
- [ ] Sin comprobar todavía: el recorrido pinchando en el navegador (resolución
      de la cookie de sesión, foco, temas y anchos). El acceso rápido de
      `.env.local` no sirve para automatizarlo: su contraseña la rechaza el SOAP
      de preproducción con `LOGIN_INVALID_CREDENTIALS` porque el SOAP y la base
      de prenómina son entornos distintos.
- [ ] Siguen abiertos el comentario por perfil (no hay columna), el nombre de
      cada código de los enumerados de acceso y las constantes
      `C_LOGON_TYPE_USR_PWD` y `C_CLIENT_TYPE_GRP_PORTAL`, que viven en el LN4.

## Galería de imágenes del chat — 2026-11-30

- [x] Mostrar miniaturas cuadradas encima del compositor, del editor y del
      mensaje enviado. Abrir un visor que recorre las imágenes del mismo mensaje.
- [x] Quitar imágenes en el borrador o en edición. Confirmar el cambio con
      «Actualizar» y conservar los adjuntos de la rama original.
- [x] Verificar en Chrome las tres miniaturas, el visor, los controles con
      ratón y teclado, y la vista táctil de 320 px. Comprobar la recarga y
      el regreso a la rama original después de editar.
- [x] Ejecutar 134 pruebas del chat, typecheck, build y `git diff --check`.
      El lint global sigue detectando formato pendiente en 741 archivos ajenos
      al cambio.
- [x] Confirmar en Chrome el cambio de la miniatura local a la autenticada
      con el guardado demorado. La suite global pasó con 1.876 pruebas y dos
      omitidas.

## Imágenes en el chat — 2026-11-30

- [x] Adjuntar PNG, JPEG y WebP junto con documentos por el compositor y
      mostrar miniaturas en el borrador y en el historial.
- [x] Enviar las imágenes pertinentes de la rama al modelo global en la
      planificación y la redacción. Combinar visión, archivos, manuales y
      las lecturas autorizadas de PeopleNet.
- [x] Mantener los originales en los adjuntos locales del chat y en las
      copias ZIP. Eliminar sus archivos al borrar la conversación.
- [x] Comprobar en OpenRouter con una captura ficticia que el modelo obtiene
      el código visual en una llamada de herramienta y en streaming.
- [x] Verificar compositor, turno mixto, aislamiento, restauración y borrado
      con 124 pruebas del chat. Typecheck, build y `git diff --check` correctos.
      El lint global detectó formato pendiente en 741 archivos ajenos al cambio.
- [x] Ejecutar la suite completa. Pasaron 1.875 pruebas en 250 archivos, con
      dos pruebas omitidas.

## Informes y relación de informes/conceptos — 2026-11-30

- [x] Añadir ambas vistas después de Usuarios de aplicación en Acciones →
      Vistas. Limitar el catálogo, el buscador, la actividad reciente y las
      rutas directas a sesiones DEBUG.
- [x] Buscar informes ficticios de varias sociedades y empresas. Editar la
      ficha de un informe y validar el nombre y la vigencia al guardar.
- [x] Editar conceptos, validar el orden y la relación entre grupo y subgrupo,
      y heredar los elementos que faltan con confirmación antes de guardar.
- [x] Conservar los cambios guardados al volver al listado. Confirmar el
      descarte del borrador al cambiar de informe. Restaurar los ejemplos
      al salir, recargar, cambiar de vista o de empresa.
- [x] Verificar en Chromium con DEBUG el acceso, la navegación, la búsqueda,
      los IDs repetidos, el teclado y el foco, la validación, el descarte, el
      guardado, la herencia y el reinicio al salir y recargar. Revisar temas
      claro y oscuro a 320, 390, 768, 1024 y 1440 px. Las pruebas automatizadas
      cubren el bloqueo de las rutas para Meta4 y el cambio de empresa.
- [x] Pasaron `npm run typecheck`, `npm run build` y `git diff --check`.
      `npm test` aprobó 1.868 pruebas y omitió dos en 248 archivos.
      Los 19 archivos TypeScript del cambio pasan lint y el formato en Git.
      El lint global conserva los nueve avisos y los 748 archivos con formato
      pendiente. `git status --short` muestra los cambios de las vistas,
      sus pruebas y spec.

## Comprobaciones de las tres vistas de PeopleNet — 2026-11-30

- [x] `npx tsc --noEmit` y `npm run build` pasan. `oxfmt --check` da por correctos
      los 27 archivos tocados y `oxlint` no añade avisos: los que quedan son de
      archivos ajenos a esta tarea. `npm run lint` sigue fallando en global por
      el formato pendiente del resto del repositorio. `git diff --check` limpio.
- [x] `npm test` aprueba 1.860 pruebas y omite 36. Quedan cuatro fallos en
      `hire-path`, `readonly-audit-regression` y `readonly-audit-runner`: son
      inestables por tiempo bajo la suite completa —tres agotan justo los 5 s de
      su límite y el conjunto que falla cambia en cada pasada—, y sus 41 pruebas
      pasan al ejecutar esos tres ficheros aislados. Ninguna toca el código de
      estas vistas.
- [x] El catálogo de `ID_USER_TYPE` y los enumerados de acceso quedaron
      resueltos el 2026-12-01 (ver la entrada de arriba). Falta el recorrido en
      la VM con una cuenta Meta4 autorizada.

## Usuarios de aplicación desde PeopleNet — 2026-11-30

- [x] Abrir la cuenta real en consulta con los 21 campos de la ficha, el alias
      con su dominio y los indicadores de contraseña y acceso, sin leer nunca
      la contraseña.
- [x] Distinguir «Sin alias» de una lectura de alias pendiente y mostrar el
      código de los indicadores enumerados en lugar de afirmar su equivalencia.
- [x] Conservar la maqueta editable en la sesión DEBUG.
- [x] Pasaron `npm run typecheck` y las pruebas de la vista, incluida la que
      comprueba que la ficha real no tiene Guardar ni casillas. `oxlint` y
      `oxfmt` pasan sobre los archivos tocados.
- [x] Resueltos el catálogo de `ID_USER_TYPE` y el tipo de los enumerados
      `SSOWEB_TYPE`, `ID_VERIFICATION_METHOD` y `LOGON_TYPES_FORBIDDEN` leyendo
      el diccionario Meta4 el 2026-12-01. Falta probar la vista con una cuenta
      Meta4 autorizada.

## Mantenimiento de usuarios desde PeopleNet — 2026-11-30

- [x] Listar las cuentas de las personas de la sociedad activa y abrir su ficha
      de consulta con bloqueo, nombre, vigencia, sociedad por defecto,
      comentarios y perfiles con sus accesos por sociedad y sus fechas.
- [x] Agrupar los perfiles por su categoría de Meta4 y marcar el perfil por
      defecto, sin cablear identificadores de SSE o SSM.
- [x] Declarar pendiente el comentario por perfil y conservar la maqueta
      editable en la sesión DEBUG.
- [x] Pasaron `npm run typecheck` y las pruebas de la vista: la ficha real no
      renderiza ningún control de guardado ni casilla, el listado ofrece
      reintentar y la prueba previa de cambio de empresa en DEBUG sigue pasando.
      `oxlint` y `oxfmt` pasan sobre los archivos tocados.
- [ ] Probar en la VM con una cuenta Meta4 autorizada: fichas con y sin
      perfiles, vigencias abiertas y cerradas, y rechazo de una cuenta de otra
      sociedad. Falta la cuenta para hacerlo.

## Impersonarse con personas de PeopleNet — 2026-11-30

- [x] Buscar personas de la sociedad activa por nombre o matrícula con el lector
      de Inicio, acotando a 25 resultados, y revalidar la persona en servidor al
      ejecutar y al reactivarla desde la lista.
- [x] Conservar los marcadores reales durante la visita en el proveedor de
      simulación y el guardado en SQLite solo para la sesión DEBUG.
- [x] Añadir `src/lib/meta4/app-users` como base de las tres vistas: solo
      `SELECT` parametrizados, pertenencia por ficha en `M4ORO_EMPLEADOS` y
      ninguna lectura de contraseña.
- [x] Pasaron `npm run typecheck` y las 22 pruebas nuevas del lector y de la
      pantalla, además de las que ya existían de impersonación y del registro.
      `oxlint` y `oxfmt` pasan sobre los archivos tocados.
- [ ] Probar en la VM con una cuenta Meta4 autorizada: búsqueda, ejecución,
      regreso al operador desde el chat, recarga, cambio de empresa y rechazo de
      una matrícula de otra sociedad. Falta la cuenta para hacerlo.

## Usuarios de aplicación — 2026-11-30

- [x] Abrir la demo en Acciones → Vistas, después de Mantenimiento de
      usuarios. Buscar por nombre, ID de persona o ID de usuario y abrir la ficha.
- [x] Editar datos de usuario, alias y dominio, caducidad y opciones de
      acceso ficticias. Validar fechas e intervalos numéricos al guardar.
- [x] Conservar cada ficha guardada durante la visita, confirmar el descarte
      al cambiar de persona y restaurar los ejemplos al salir, recargar o
      cambiar de empresa.
- [x] Comprobar en el navegador integrado con sesión DEBUG la navegación,
      la búsqueda, el teclado, el alias, la validación, el guardado y el
      descarte. Verificar el reinicio al salir y recargar y la disposición en
      temas claro y oscuro a 320, 390, 768, 1024 y 1440 px.
- [x] Pasaron `npm run typecheck`, `npm run build` y `git diff --check`.
      `npm test` aprobó 1.859 pruebas y omitió dos. La prueba de pantalla
      confirma el reinicio al cambiar de empresa y volver a la anterior.
      Las comprobaciones de código y formato de la vista pasan. El lint
      global sigue señalando los 748 archivos con formato pendiente.
      `git status --short` muestra los cambios de la vista, sus pruebas y spec.

## Mantenimiento de usuarios — 2026-11-30

- [x] Abrir la vista desde Acciones → Vistas. Buscar usuarios de ejemplo
      por nombre, ID de persona o ID de usuario y abrir su ficha.
- [x] Editar bloqueo, nombre de aplicación, vigencia, sociedad por defecto
      y perfiles SSE/SSM y de RRHH. Gestionar comentarios, perfil por defecto
      y fechas de acceso por sociedad desde la ficha.
- [x] Validar rangos y solapamientos. Mantener los cambios guardados
      durante la visita y reiniciar la demo al salir, recargar o cambiar
      de empresa.
- [x] Verificar en Chrome el guardado, el descarte, las fechas, el teclado,
      la recarga y la salida de la vista. Revisar los temas claro y oscuro
      y la disposición en escritorio y a 320, 360 y 768 px.
- [x] Comprobar con una prueba de la pantalla que cambiar de empresa
      reinicia el listado y la ficha incluso al regresar a la anterior.
- [x] Pasaron `npm run typecheck`, `npm run build` y `git diff --check`.
      `npm test` aprobó 1.848 pruebas y omitió dos. Los archivos nuevos
      pasan el chequeo de formato. El lint global sigue fallando por
      formato pendiente en 748 archivos.

## Vistas e Impersonarse — 2026-11-30

- [x] Añadir Vistas después de Procesos en Acciones y abrir Impersonarse
      desde el filtro y la búsqueda.
- [x] Elegir personas ficticias y ejecutar con guardado opcional. La lista
      se conserva en SQLite por cuenta y empresa activa y permite reactivar
      o eliminar personas.
- [x] Mostrar la simulación en la cabecera y permitir volver desde otra
      pantalla. Al recargar se recupera la lista y termina la simulación.
- [x] Verificar el flujo en Chrome con sesión de desarrollo, teclado y
      anchos de 320 y 360 px, incluido el regreso desde el chat.
- [x] Comprobar en Chrome el marcador con teclado, la ejecución temporal de
      una persona nueva o ya guardada, el cierre sin ejecutar y el reintento
      tras un fallo de guardado.
- [x] Pasaron `npm run typecheck`, `npm run build` y `git diff --check`.
      `npm test` aprobó 1.841 pruebas y omitió dos. `npm run lint` sigue
      señalando formato pendiente en 748 archivos.

## Sincronización de ramas — 2026-11-30

- [x] Confirmar que `main` y `davidev` son ancestros de `salvadev` y que el
      avance directo de ambas se admite en la simulación del push atómico.
- [x] Completar con `changeReason` los datos de prueba del formulario de alta.
      Pasaron el typecheck, el build y 1.838 pruebas, con dos omitidas.
- [x] Comprobar que el SHA-256 del puntero LFS coincide con el ZIP del RAG
      disponible en GitHub.

## Distribución del RAG para nuevas instalaciones — 2026-11-30

- [x] Preparar `data/powermeta4-rag.zip` para Git LFS y cotejar el puntero con
      el SHA-256 del ZIP. El resto del directorio de datos queda excluido de Git.
- [x] Importar el paquete en una raíz vacía y comprobar la activación del índice
      con 439 PDF y 24.150 fragmentos.

## Cambiar puesto o categoría (solo plan) — 2026-11-27

- [x] Investigar cómo lo hace PeopleNet: tipo de modificación del empleado `02`
      «Cambio de puesto/posición» (`M4SCO_PM_TYPE`), su cadena de categorías
      (`M4SCO_PM_TYPE_CAT`) y las reglas LN4 `SRCO_PM_SET_PROPS_CHANGE_J_P`,
      `SRCO_PM_VAL_NEW_ROLE_JOB_POS` y `SRCO_VAL_PAYROLL_LOCK`.
- [x] Documentarlo en `docs/cambio-puesto-categoria-peoplenet.md`.
- [x] Reutilizar el modelo de `SAVE_HIRE` del alta en vez de generar otro: ya
      trae las tablas del rol, sus columnas y su auditoría.
- [x] Leer la situación actual con `SELECT` (periodo, rol principal vigente y
      los tramos de cada histórico del rol) con la sociedad del contexto
      operativo.
- [x] Calcular el plan: rol nuevo con cierre del anterior cuando la fecha de
      corte no es el inicio del rol, actualización del rol cuando lo es, y
      cierre más apertura de tramo cuando cambia una columna de la clave.
- [x] Pantalla `/tools/users/cambio-puesto` y acción `users.change-job` en
      Inicio, con «Grabar en PeopleNet» deshabilitado.
- [ ] Contrastar en PRE con una persona a la que Meta4 ya le cambió el puesto:
      los tramos del plan deben coincidir con los reales de
      `M4SCO_H_HR_JOB` y `M4SSP_H_CATEGORIA`.
- [x] Resolver el bloqueo de nómina: se lee su parámetro de aplicación
      (`CONFIGURATION / SCO_PAYROLL / SCO_MNG_LOCKED_PAYS`), que sin fila vale
      `0` y deja el control inactivo —así está hoy—, y solo se avisa cuando
      está activado.
- [ ] Traducir `SCO_GET_LOCKED_DATE` y sus tres lecturas de pagas si alguna vez
      se activa ese parámetro.
- [x] Ensayo en PeopleNet aprobado el 2026-11-30: ejecuta los `INSERT` y
      `UPDATE` del plan en una transacción y la deshace siempre. Contrastado en
      PRE con una persona de CYC: 20 operaciones, 0 rechazadas, y tras el
      `ROLLBACK` la persona y la auditoría quedan igual.
- [x] Grabación aprobada el 2026-11-30 y probada en PRE con una persona de CYC:
      20 operaciones, 0 rechazadas, rol anterior cerrado el día antes, rol nuevo
      con el puesto y la categoría nuevos y auditoría `I`/`U` en una sola
      ejecución. Detrás de `META4_JOB_CHANGE_MODE=directo` (por defecto
      `ensayo`) y de una confirmación expresa en la pantalla.
- [x] Comprobar la máscara del rol (`M4RDC_SEC_LOBJ`) antes de escribir, como
      el alta.
- [ ] Abrir en la aplicación Meta4 la persona cambiada por powermeta4 y
      contrastarla con una cambiada por PeopleNet; ver si hace falta refrescar
      la caché de los Meta4Object.
- [ ] Revisar si Meta4 recalcula algo tras el cambio (nómina, acumulados) que
      powermeta4 no esté tocando.

## Chat: una sola decisión para manuales y acciones — 2026-11-27

- [x] Añadir `consultar_manual` al registro de Function Calling para que el
      modelo pueda combinar manuales y lecturas de PeopleNet en un mismo turno.
- [x] Retirar las puertas previas por expresiones regulares
      (`keepDocumentary`, el `localOnly` documental) y dejar que el
      planificador decida el turno. El lenguaje local conserva la consulta
      cuando el modelo ignora las herramientas, pero sus aclaraciones ya no
      contradicen una decisión del planificador.
- [x] Incluir la pregunta en curso en el historial de la redacción. Antes se
      excluía cuando el lenguaje local la clasificaba como operativa y el
      camino general recibía solo las instrucciones del sistema, lo que hacía
      fallar el turno con `CHAT_INVALID_RESPONSE`.
- [x] Redactar en streaming las respuestas con datos o pasajes, con los
      importes mínimos que el servidor ya entrega al planificador. Un fallo de
      la redacción conserva el texto del servidor y las tarjetas.
- [x] Abstenerse cuando el modelo consulta los manuales y no obtiene ningún
      pasaje, en lugar de completar con conocimiento propio.
- [x] Aplicar el corte estricto por citas solo a los turnos puramente
      documentales; un turno con datos ya no se trunca por falta de marcas.
- [x] Abrir todas las tarjetas del turno recién terminado, escalonar sus
      lecturas, mostrar el recuento de registros en la cabecera y destacar los
      resultados calculados.
- [x] Añadir `npm run chat:evaluate`, un banco de casos que ejecuta ramas
      completas contra el servidor de desarrollo y el modelo real e imprime el
      enrutado de cada turno.
- [ ] Publicar el índice de manuales. La ingesta léxica dejó 439 documentos y
      24.305 pasajes como candidato, pero `assertComplete` exige embeddings
      (`vectorized > 0`) y cero páginas en revisión (hay 174), y las consultas
      filtran `documents.approved = 1`. Sin índice activo toda pregunta
      documental se abstiene.
- [ ] Verificar el chat con una sesión Meta4 real y datos de la matrícula
      1683: hasta ahora solo se ha comprobado con el acceso DEBUG y sus
      muestras ficticias.

## Sincronización de ramas — 2026-11-27

- [x] Verificar que `davidev` contiene el historial de `salvadev` y `main`
      y comprobar el avance directo en una simulación del push atómico.
- [x] Validar el código común con typecheck, build y `git diff --check`.
      Pasaron 1.809 pruebas en 237 archivos y se omitieron dos. El lint
      previo al cambio documental registró nueve avisos y 721 archivos con
      problemas de formato.

## Fecha del análisis de Desglose Retributivo — 2026-11-26

- [x] Mantener la fecha y la hora del análisis activo en una sola línea.

## Acciones del historial de Desglose Retributivo — 2026-11-26

- [x] Alinear el menú de acciones al borde derecho y centrarlo
      verticalmente en cada fila del historial.
- [x] Comprobar la alineación en Chromium a 1.440 y 390 px, la apertura por
      teclado, la descarga y el diálogo de eliminación con datos ficticios.
- [x] Ejecutar typecheck, build, formato del código cambiado y revisión del
      diff. El lint global conserva los fallos de formato existentes.
- [x] Ejecutar la suite completa. Pasaron 1.804 pruebas y se omitieron dos.
      Cinco pruebas de auditoría del portal agotaron el límite de 5 s.
      Los tres archivos de auditoría y las pruebas dirigidas del Desglose
      pasaron en la repetición por separado (58 pruebas).

## Historial vacío de Desglose Retributivo — 2026-11-26

- [x] Comprobar que la base habitual seguía en el esquema 12. Crear una
      copia SQLite verificada y aplicar la migración 013 con `npm run setup`.
- [x] Mantener Resumen sin alertas de carga. Mostrar un historial vacío
      como estado normal y los fallos de carga en Historial con reintento.
- [x] Distinguir una migración pendiente y conservar los cinco Excel
      seleccionados cuando falle el guardado. Pasaron 22 pruebas dirigidas.
- [x] Verificar en Chromium con DEBUG en `localhost:3000` el historial
      vacío, la carga real de los cinco Excel IBER 2025, la recarga, las
      siete descargas, el borrado individual y el reintento ante un 503
      simulado. Contrastar seis hojas y 41.712 valores.
- [x] Ejecutar la suite completa (237 archivos, 1.809 pruebas aprobadas y
      dos omitidas), typecheck, build y revisión del diff. El lint global
      conserva nueve avisos y 690 archivos con problemas de formato.
      Los cinco Excel privados siguen ignorados y fuera del índice.

## Interfaz e historial de Desglose Retributivo — 2026-11-26

- [x] Reutilizar la carga, la navegación, las cifras y los componentes
      del historial del Registro Retributivo. Usar una zona de carga
      para los cinco Excel con retirada individual.
- [x] Guardar en SQLite por workspace el resultado y los cinco Excel
      generados. Reabrir el análisis activo, ofrecer las siete descargas
      desde el historial y confirmar el borrado individual o completo.
- [x] Probar el historial, el aislamiento, el borrado y la exportación
      con datos ficticios. Probar la restauración con historial y la
      compatibilidad con copias de los esquemas 11 y 12.
- [x] Verificar en Chromium con DEBUG la carga por selector y arrastre,
      reapertura tras recarga, teclado, siete descargas y borrado a 390 px.
      Contrastar seis hojas y 41.712 valores con los cinco Excel de IBER 2025.
- [x] Pasar la suite completa (237 archivos, 1.805 pruebas aprobadas y
      dos omitidas), typecheck, build y formato de los archivos TypeScript
      modificados o nuevos. El lint global mantiene nueve avisos y 690
      archivos con problemas de formato.
- [x] Revisar el diff y confirmar que los cinco originales privados están
      ignorados y fuera del índice de Git.

## Resultados de Desglose Retributivo — 2026-11-26

- [x] Añadir las vistas Resumen y Agrupaciones con filtro por concepto y
      búsqueda de grupos tras analizar los cinco originales.
- [x] Exportar el libro completo con Empleados y las cinco agrupaciones,
      los Excel individuales y el ZIP de los cinco libros separados.
- [x] Probar en Chromium con DEBUG los filtros, el reinicio, la vista a
      390 px y las siete descargas. Abrir el completo en Excel y contrastar
      las seis hojas y 41.712 valores del desglose.
- [x] Repetir `npm test` en `davidev`. Los 237 archivos pasaron con 1.802
      pruebas aprobadas y dos omitidas. Typecheck, build y formato de los
      12 archivos de código del desglose correctos. `npm run lint` señaló
      nueve avisos y falló en el chequeo global de formato (690 archivos).
- [x] Revisar el diff, incluidos los cuatro archivos nuevos, y comprobar que
      Git ignora los cinco Excel privados y que ninguno está en el índice.

## Acceso a Desglose Retributivo — 2026-11-26

- [x] Mostrar el formulario y generar el ZIP con cualquier sesión válida,
      incluido DEBUG. Usar mensajes de validación sobre los archivos.
- [x] Entrar en DEBUG desde Chromium, abrir la herramienta desde la barra
      lateral y descargar y comprobar el ZIP con los cinco libros de 2025.
- [x] Probar la descarga con otra sociedad activa, el rechazo sin sesión y
      los archivos incompatibles. Suite completa con 1.794 pruebas aprobadas
      y dos omitidas, tipos y build correctos. El lint global conserva
      los fallos de formato existentes.

## Desglose Retributivo — 2026-11-26

- [x] Herramienta de la barra lateral para IBER en
      `/tools/desglose-retributivo`. Subida de los cinco Excel de un mismo
      periodo y descarga de cinco libros calculados en ZIP.
- [x] Copiar los cinco originales a `fuentes/desglose-retributivo-iber-2025/`,
      comprobar SHA-256 y excluirlos de Git.
- [x] Contrastar 41.712 resultados de los cinco libros de IBER 2025, abrirlos
      con Excel 16.0 y comprobar el formato numérico, la conservación de
      Empleados y el resumen de PeopleNet.
- [x] Probar otro ejercicio, la descarga, los rechazos del endpoint y el
      acceso desde Herramientas. Suite completa con 1.791 pruebas aprobadas
      y dos omitidas, tipos y build correctos.
- [x] Ejecutar lint y revisar el diff. El código nuevo pasa su comprobación
      de formato. Lint global sigue fallando por formato previo y finales de
      línea de la copia de trabajo.
- [ ] CYC pendiente de un Excel original de PeopleNet para validar sus
      agrupaciones.

## Diferencias del Registro Retributivo — 2026-11-26

- [x] Simplificar el detalle de Personas, quitar la columna de causas y el
      borde del acordeón. Mostrar solo explicaciones respaldadas por los
      importes y aplicarlas también al Excel exportado.
- [x] Mostrar los pendientes por persona y considerar bloques y total en
      Cuadre Reg. con la tolerancia del análisis.
- [x] Repetir el análisis IBER con 21 PDF, 953 recibos, 70 personas en ambos
      orígenes, nueve solo con recibo y cinco hojas agrupadas. Reproducir
      2.574,47 EUR al desactivar teletrabajo y dos diferencias internas de
      0,01 EUR con tolerancia cero. Verificar el Excel exportado.
- [x] Suite completa (1.784 aprobadas, dos omitidas), comprobación de tipos
      y compilación de producción correctas. `npm run lint` sigue fallando
      en el chequeo global de formato.
- [x] Verificar en Chromium a 1.440 y 375 px la apertura con teclado, el
      foco visible, el retorno de foco al cerrar y las cuatro columnas del
      desglose completas, sin desplazamiento horizontal. Tras el ajuste
      móvil, repetir las pruebas dirigidas (154 aprobadas, dos omitidas),
      typecheck y build.

## Perfil del usuario sin SOAP — 2026-11-25

- [x] Leer el perfil y las sociedades de PeopleNet (`M4RSC_APPUSER`,
      `M4ORO_EMPLEADOS`, centro de coste) y retirar
      `CSP_CONSULTA_ORO_INTRAN_NEW`, dejando `/services/Login` como único SOAP.
- [ ] Iniciar sesión en el navegador con un usuario válido y comprobar el
      perfil de `/settings`, el portal y las proyecciones. Las credenciales de
      acceso rápido de `.env.local` ya no sirven
      (`LOGIN_INVALID_CREDENTIALS`).
- [ ] Comprobar un usuario con ficha en dos sociedades (CYC e IBER) para ver
      el selector de workspace con el perfil leído por SQL.

## Identidad del portal — 2026-11-25

- [x] Resolver la identidad cuando el usuario de aplicación no es la
      `clave_Self` del autoservicio (`SOFIA.ELICES` / `selicesm`), con el
      contraste perfil↔`M4ORO_EMPLEADOS` por matrícula y clave.
- [ ] Abrir `/tools/reports/proyecciones?employee=1013` con la sesión real de
      CYC y confirmar el informe en pantalla y sus descargas.
- [x] Aclarado por qué `npm test` parecía no arrancar: vitest falla si el
      directorio de trabajo llega como `c:\Users\…` en minúscula; desde
      `C:/Users/...` la suite se ejecuta con normalidad.
## Function Calling de PeopleNet — 2026-11-25

- [x] Registrar las siete lecturas de Inicio, implementar el encadenamiento,
      los cálculos y cruces en servidor, y mostrar sus tarjetas en el chat.
- [x] Usar la configuración global del chat para Function Calling, volver a
      validar sesión y sociedad durante la lectura y guardar la receta cifrada.
- [x] Ejecutar 98 pruebas dirigidas en ocho archivos. Las nuevas usan PeopleNet
      DEBUG y un proveedor simulado. Pasaron typecheck, build y formato de los
      archivos TypeScript modificados. El lint global mantiene incidencias
      preexistentes de formato en el repositorio.
- [x] Verificar que el chat vuelve al flujo anterior si el proveedor rechaza
      las herramientas con HTTP 404 o responde con texto sin llamadas.
- [ ] En la VM, con DEBUG desactivado, contrastar las siete lecturas con Inicio,
      encadenar consultas con el proveedor autorizado y comprobar aislamiento
      por sociedad, reapertura de tarjetas, DPAPI y enlaces a documentos.

## Integración de ramas — 2026-11-25

- [x] Integrar el alta directa de `salvadev` y el chatbot de `davidev`
      sobre el historial compartido con `main`.
- [x] Probar la instalación aislada con SQLite recién preparada y el ZIP
      del RAG. Se conservaron la huella del índice y las citas se abrieron
      con sesión. El proveedor local de prueba cubrió el chat general y
      documental durante los errores de capacidad de Gemini.
- [x] Actualizar la verificación de las pull requests para el alta directa y
      la evidencia Git LFS.
- [x] Ejecutar setup, typecheck, build y las pruebas del alta directa con
      dobles de prueba. Pasaron 1.737 pruebas en aislamiento y 36 adicionales
      con los archivos locales. Quedaron dos omisiones preexistentes.

## Bloques de código del chat — 2026-11-25

- [x] Unir la cabecera y el cuerpo del bloque Markdown, también cuando
      aparece dentro de una lista. Chrome confirmó un hueco de 0 px a
      1280 y 390 px y desplazamiento horizontal dentro del bloque.
- [x] Aplicar fondo y relleno de código en línea solo fuera de los bloques.
      Chrome confirmó tabulaciones y líneas vacías sobre el fondo continuo
      del bloque a 1280 y 390 px.

## Conversación general y consultas documentales — 2026-11-25

- [x] Identificar al asistente general y documental como el asistente de
      PowerMeta4. Comprobar que preguntar por su identidad, incluso citando
      PowerMeta4 por su nombre, usa el chat general. Con Gemini se verificaron
      la presentación, una pregunta general y una consulta de Préstamos con
      cita que abre el PDF. Pasaron 39 pruebas dirigidas, typecheck y build.
      La suite completa aprobó 1.781 pruebas y omitió dos. El lint mantiene
      los 673 archivos con formato pendiente.
- [x] Enviar saludos, redacción y preguntas generales al asistente conversacional
      sin consultar manuales ni generar embeddings de búsqueda.
- [x] Conservar la recuperación y las citas del alta y de sus seguimientos
      en la rama activa. Distinguir los cambios de tema y las lecturas
      operativas de PeopleNet.
- [x] Acotar el contexto de los adjuntos a los turnos que los usan y mantener
      sus instrucciones fuera del prompt del sistema.
- [x] Probar con Gemini en el chat habitual un saludo, el alta, su seguimiento,
      un cambio de tema y consultas generales. Abren los PDF citados. El
      identificador del motor de Búsqueda se responde con el flujo correcto.
- [x] Repetir el saludo en una rama que contiene la respuesta errónea sobre
      correo y verificar la despedida justo después de una consulta al RAG.
      Pasaron los seis casos de la segunda prueba HTTP.
- [x] Suite completa con 1.776 pruebas aprobadas y dos omitidas. Tras los
      últimos ajustes se repitió la suite unitaria con 1.481 aprobadas, dos
      omitidas y 50 comprobaciones dirigidas aprobadas. Typecheck, build y
      comprobación del diff correctos. El lint conserva los mismos 673
      archivos con formato pendiente.

## Reconstrucción del RAG — 2026-11-24

- [x] Generación candidata en almacenamiento SQLite independiente. Cotejados
      los 440 archivos (439 PDF y el catálogo), sus SHA-256 y las 13.598
      páginas. El índice contiene 24.150 fragmentos y el inventario no tiene
      páginas con contenido sin representar ni revisiones pendientes.
- [x] Ingesta por lotes reanudables con Nemotron de 4096 dimensiones, paso
      secuencial por las cinco claves al agotarse su cuota diaria y tratamiento
      local de rechazos de contenido.
- [x] Exportación e importación independiente verificadas con una generación
      de prueba. Los vectores y el PDF original sobreviven al traslado.
- [x] Evaluación iterativa del candidato parcial desde el chat autenticado
      con Gemini. 28/30 respuestas documentales correctas con fuentes y
      9/10 casos de insuficiencia reconocidos (37/40). Las referencias
      abrieron el PDF con sesión y quedaron protegidas sin ella.
      Los casos fallidos cubren el puerto del ejemplo LDAP, los ejemplos
      de la introducción de SSE y la aclaración ante un dato de nómina real.
- [x] Recuperación local con vectores de consulta en caché, p50 86 ms y
      p95 116 ms. En la evaluación HTTP, primer texto p50 9,31 s y
      p95 27,62 s. Respuesta completa p50 9,56 s y p95 28,32 s.
- [x] Suite completa con 1.757 pruebas aprobadas y dos omitidas. Al
      finalizar los ajustes del chat pasaron 27 pruebas dirigidas,
      typecheck, build y `git diff --check`. Lint global con 673 archivos
      de formato pendiente.
- [x] Verificada la rotación real de las claves 1 a 2, 2 a 3 y 3 a 4 sin perder
      progreso. La suite de esa revisión obtuvo 1.760 pruebas aprobadas
      y dos omitidas. Las siete pruebas dirigidas, typecheck y build
      pasaron tras el ajuste de OCR.
- [x] La aceptación sella el SHA-256 de la SQLite evaluada. Una prueba
      reproduce la preparación sin activar, el rechazo por huella incorrecta
      y la exportación e importación manteniendo los bytes del índice.
- [x] Restaurada una copia local de la instalación en una raíz aislada.
      Recuperados 19 chats, 65 mensajes y 7 adjuntos. La base reconciliada
      se validó en esquema 12 con esos tres recuentos a cero y los registros
      ajenos al chat cotejados. La copia conserva los 81 archivos gestionados.
- [x] Probada la importación de un backup de esquema 11 de `davidev`.
      Mantiene las citas, sus PDF y la versión del documento tras aplicar
      la migración 012 en la copia en preparación.
- [x] Comprobaciones de la preparación. Pasaron 1.763 pruebas y se
      omitieron dos. Typecheck, build y comprobación del diff correctos.
      El lint encontró los mismos 673 archivos de formato que la
      ejecución anterior.
- [x] Aplicado el OCR de Préstamos en el candidato. La pasada reparó diez
      páginas y dejó 738 páginas con OCR o mixtas.
- [x] Vectorización completa tras reanudar el 25 de noviembre. Hay 24.057
      fragmentos vectorizados y 83 reservados para búsqueda local, con
      cero pendientes, páginas en revisión o contenido sin fragmento.
- [x] Evaluación HTTP de los 20 casos independientes con Gemini. Tras
      reintentar dos errores de transporte y cotejar manuales y fuentes
      se obtuvieron 15/20, con 11/15 documentales y 4/5 abstenciones.
- [x] Ajustar el enrutamiento documental, las citas agrupadas y la recuperación
      de variantes léxicas. El índice sellado superó la nueva muestra
      independiente con Gemini. 19/20, 14/15 documentales fundamentadas y
      5/5 abstenciones. El acta guarda el SHA-256 del SQLite evaluado.
- [x] Exportar e importar el ZIP completo en una raíz vacía. La importación
      conserva el SHA-256 del índice evaluado y abre los PDF desde el chat
      autenticado de la instalación aislada.
- [x] Cambiar la base activa y el puntero del RAG en la misma ventana de
      mantenimiento. El chat habitual respondió con Gemini y abrió fuentes
      nuevas e históricas. Se verificaron cero conversaciones, mensajes y
      adjuntos activos y se recuperaron 74 referencias históricas por huella.
      El respaldo conserva el historial, los archivos gestionados y el
      índice anterior. La copia reconciliada conserva los datos ajenos al chat.
- [x] Comprobaciones de la publicación. Pasaron 1.765 pruebas con dos omisiones,
      typecheck, build, validación SQLite y comprobación del diff. El lint
      sigue señalando los mismos 673 archivos de formato de la revisión previa.
- [ ] Retirar el índice, los archivos y el código del RAG anterior cuando el
      usuario dé el visto bueno. Mantener las referencias históricas y la
      importación de backups de esquema 11.

## Consultas de PeopleNet desde el chat — 2026-11-23

- [x] Resolver en local las siete acciones de lectura de Inicio con filtros,
      cálculos, seguimiento por rama, tablas paginadas y reapertura autenticada.
- [x] Mantener las consultas operativas fuera de la generación y recuperación
      externas. Guardar la referencia del turno en el historial.
- [x] Probar las siete acciones en Chrome DEBUG, el seguimiento, la paginación,
      la reapertura con teclado y el ancho de 320 px.
- [x] Suite completa con 1.750 aprobadas y dos omitidas. Pasaron 100 pruebas
      del chat y repositorio en la comprobación específica y 30 del
      enrutamiento y las consultas tras el ajuste final. Typecheck, build
      y diff correctos. Lint general con 673 archivos pendientes de formato.
- [ ] Contrastar las consultas con las pantallas de Inicio en la máquina con
      acceso a PeopleNet y una sesión Meta4 real.

## Edición de mensajes del chat — 2026-11-23

- [x] Lápiz en el margen derecho de la burbuja del usuario, con la alineación
      original del mensaje. Comprobado en Chrome a 1360, 820, 390 y 320 px
      con mensajes cortos y largos. La edición se abre con Enter.

## Chat, RAG y fuentes — 2026-11-23

- [x] Índice FTS5 local con 74 manuales y 17.782 fragmentos. Embeddings de
      Gemini a 768 dimensiones, en lotes reanudables con prioridad para LN4 y nómina.
- [x] Recuperación híbrida, códigos exactos, referencias por turno y seguimiento
      de la rama. Evaluación con 480 vectores: de 4/10 a 10/10 referencias
      válidas entre las seis primeras y de 2/4 a 0/4 falsos positivos.
- [x] Adjuntar y descargar PDF con texto, TXT, Markdown, CSV y XLSX.
      Fuentes por respuesta, panel de escritorio y Drawer beUI en móvil.
- [x] Loader beUI, foco neutro y posición estable del composer al abrir
      categorías o seleccionar una sugerencia.
- [x] DEBUG en Chrome: carga y retirada local de la nómina real, lectura
      local con proveedor simulado, nómina ficticia y XLSX ficticio con Gemini.
      Verificados descarga, apertura del manual, recarga, aislamiento de empresa,
      ramas, edición, regeneración y cancelación.
- [ ] Completar los embeddings del corpus aprovechando la reanudación por lotes.
      Quedaron 840 vectores, incluido el manual completo de LN4, antes de
      alcanzar la cuota de Gemini.
- [x] `npm test` con 1.734 pruebas correctas y dos omitidas. Revisión final
      de las áreas modificadas con 127 pruebas correctas.
- [x] Typecheck, build, formato de los archivos TypeScript cambiados y
      `git diff --check` correctos. El lint global sigue señalando 676
      archivos con formato previo pendiente.

## Alta de personas: documentos repetidos y carga desde Excel — 2026-11-23

- [x] Causa de «los siguientes se escriben sobre los anteriores»: Meta4 busca la
      persona por documento y modifica la existente. Las altas 109997, 109999 y
      110000 modificaron la misma persona (1815, documento `90000001N`), porque el
      relleno de prueba repetía `90000001…` tras recargar.
- [x] El relleno de prueba genera un DNI distinto en cada pulsación.
- [x] Antes de escribir el Excel se bloquea un documento repetido en el lote o
      que ya existe en `STD_PERSON` (SELECT), con el aviso por persona.
- [x] Excel de dos lotes de 3 personas generado con Excel COM en local: 537/537
      celdas correctas por lote y sin restos del anterior (sin enviar a Meta4).
- [x] ~~Plantilla «Descargar plantilla» y carga «Cargar Excel»~~: retiradas el
      2026-11-24 a petición del usuario, porque ese Excel ya no se usa. Estaban
      en `bulk-template.ts`, `bulk-import.ts`, `bulk-places.ts`,
      `bulk-controls.tsx`, `bulk-columns.ts` y las rutas
      `/api/hire/bulk-template` y `/api/hire/bulk-import`; se recuperan del
      historial de git si vuelven a hacer falta.
- [x] Prueba en PRE (tarea 110001, 3 personas, 0 errores): las tres se escribieron
      en la persona 1815. Causa real: el contador `M4CSP_BLOCK_SEQ` (CYC,
      `STD_PERSON`) está en 1814 desde el 2026-09-30 y no avanza con la
      importación; Meta4 da siempre la 1815, que ya existe, y la sobrescribe.
- [x] powermeta4 calcula los ID que daría Meta4 (contador + 1 por persona, «BC»
      en becarios, 4 dígitos en COLL) y bloquea el alta si alguno ya existe.
      Contra PRE: planificados 1815–1817, ocupados 1815 y 1817 → bloqueado.
- [x] Contador de CYC subido a 1817 por el usuario (comprobado: 1818–1820 libres).
- [x] Prueba en PRE (tarea 110002): las 3 filas de un mismo Excel acabaron en la
      persona 1818 (periodos 1, 2 y 3 en `M4SSP_ALTA_MASIVA_LOG`): Meta4 calcula el
      ID solo en la primera fila y reutiliza `SRCO_ARG_ID_PERSON` en las demás.
- [x] Una importación por persona (`_01`, `_02`…): antes de cada una se comprueba
      el ID libre y se espera a que el planificador la termine (`M4RJS_*`,
      `M4RCH_HIST_IMP_EXP`); el motivo de un rechazo sale de la traza. Si una
      falla se para el resto y se dice quién quedó dado de alta.
- [x] Prueba en PRE con una importación por persona: tareas 110003 y 110004
      crearon 1819 y 1820 (1 fila, 0 errores, un periodo), pero el contador se
      quedó en 1818 y 1819; la persona 2 se paró sin enviarse.
- [x] El fichero lleva el ID en «ID PERSONA» (G, `SRCO_ARG_ID_PERSON`): primer ID
      libre desde el contador + 1, comprobado después en `STD_PERSON`; aviso para
      subir el contador al terminar.
- [ ] Probar en PRE 3 personas con el ID en el fichero (contador en 1819: se
      esperan 1821, 1822 y 1823).
- [ ] Meta4: traza de `SRCO_SAVE_HIRE` para confirmar la resta FADRAO tras un
      alta correcta, corregirla y limpiar las personas 1815 y 1818 de PRE.

## Alta de personas con `INSERT` directo — análisis 2026-11-24

- [x] Modelo del alta de Meta4 en [docs/alta-modelo-peoplenet.md](../docs/alta-modelo-peoplenet.md):
      categoría `SAVE_HIRE` (108 grupos, 24 métodos LN4), tabla y columna de
      cada ítem, perfil agregado de 69 altas CYC de 2026 y auditoría `AUC_*`
      (`M4RDC_SEQUENCE`). Solo `SELECT`, sin datos personales.
- [x] Traducidas las reglas de persona, periodo y rol. Las columnas sin mapeo
      salen de los tipos extendidos de Meta4 (fechas de fin, indicadores,
      ordinales `MAX + 1`, auditoría con `M4RDC_SEQUENCE`), de la clave del
      nodo padre, de la fecha de alta o de diez reglas LN4 (nombre, dirección,
      banco, rol, estructura, agrupación, experiencia). Todas comprobadas con
      recuentos sobre 69 altas; ninguna queda sin explicar.
- [x] Validaciones traducidas con la configuración real de Meta4
      (`M4RAV_APP_VAL_LG1`): fecha de nacimiento, duplicidad por
      `SCO_GB_NAME` (aviso), dirección española, IBAN (formato, ISO 13616 y
      descomposición), BIC obligatorio desde `M4SSP_BANK_BIC_CODES`, cuenta
      repetida, contacto principal, datos de pago y familia. powermeta4 ya
      cubre fecha, dirección, IBAN, documento e ID.
- [x] Alta directa (`META4_HIRE_MODE=direct`, `src/lib/meta4/hire/direct`):
      modelo generado del diccionario y la plantilla (`npm run hire:model`),
      plan puro, consultas previas, escritura en una transacción con
      auditoría y contador, y enrutado desde `launchMeta4Hire`. Deduce y
      exige el BIC, avisa de nombre duplicado y deriva el IBAN, la cuenta y
      los ordinales.
- [x] Plan contrastado con el perfil de las 69 altas CYC de 2026: mismas
      tablas, mismas filas por persona y mismas columnas, salvo los campos
      que la persona de prueba deja vacíos.
- [x] Usuario de escritura: el de `PEOPLENET_DB_USER` ya puede escribir (el
      mismo de DBeaver); `PEOPLENET_DB_WRITE_USE_READ_USER=true` lo reutiliza.
- [x] Prueba en prenómina con `META4_HIRE_MODE=direct` (2026-11-24): persona
      1829 grabada en 34 tablas y 4 de auditoría; columnas como las altas de
      Meta4 y contador subido.
- [x] `ID_SECUSER`/`ID_APPROLE` como Meta4 (usuario de `M4RSC_APPUSER` y rol de
      la conexión) y seguridad de inserción del rol (`M4RDC_SEC_LOBJ`): con
      `M4EMPLOYEE` se rechaza antes de grabar, como Meta4.
- [x] Usuario de pruebas con rol de máscara `M4ADM` en prenómina:
      `SOFIA.ELICES` (rol `M4_USER`). Alta 1830 correcta (2026-11-24).
- [x] Comprobado que el modelo y las validaciones valen para las tres
      sociedades: `SAVE_HIRE`, el diccionario y la configuración no dependen de
      la organización, y la sociedad del contexto ya elige catálogos, contador
      y entidad legal.
- [ ] **Aplazado hasta que se aborde IBER** (decisión del usuario del
      2026-11-24). El alta está contrastada solo con CYC; para IBER faltan tres
      campos y para COLL falta el contraste. Lo necesario para retomarlo: - Añadir al formulario, en la pestaña Organización, los items de
      `SRCO_PA_HIRE_WIZ_ORG`: `CSP_ID_CAT_PER_CYC`, `ID_CAT_TEORICA`
      («ID Categoría Teórica») y `CSP_ID_EQUIV_CAT_JOB_CYC`. Sus catálogos
      son `M4CSP_CAT_PER_CYC`, `M4CSP_CAT_TEORICA` y
      `M4CSP_EQUIV_CAT_JOB_CYC`, filtrados por `ID_ORGANIZATION`. - Mostrarlos solo cuando la sociedad activa tenga valores: CYC tiene 0, 1
      y 0; IBER 11, 49 y 8; COLL 9, 6 y 8. Así en CYC no aparecen. - Los grupos ya están en `model.generated.json`
      (`GRP_CSP_H_CAT_PER_CYC`, `GRP_CSP_H_HR_CAT_TEORICA`,
      `CSP_EQUIV_CAT_JOB_CYC`): basta con que el item traiga valor para que
      `plan.ts` escriba la fila, no hace falta tocar el plan. - Después, un alta de prueba en IBER contrastada como la 1830 de CYC, y
      el mismo contraste para COLL (14 altas, perfil más ligero:
      `M4SCO_H_SAL_DATA` 14 %, la mayoría de tablas de nómina al 50 %). - El detalle y los porcentajes, en «Las tres sociedades» de
      [docs/alta-modelo-peoplenet.md](../docs/alta-modelo-peoplenet.md).
- [x] La 1830 abierta **y editada** en Meta4 (prenómina, 2026-11-24): la
      aplicación la muestra y guarda cambios sobre ella sin refrescar su caché,
      así que las filas que escribe el alta le valen a la lógica de Meta4, no
      solo a la base de datos.
- [ ] Prueba en PRE: alta directa de una persona, comparada fila a fila con
      una dada de alta desde Meta4; comprobar la caché de Meta4.
- [x] Quitado el camino SOAP/Excel (2026-11-24, a petición del usuario):
      `excel.ts`, `excel-lifecycle.ts`, `soap.ts`, `parser.ts`,
      `import-status.ts`, `import-log.ts`, `filename.ts`, `write-file.ts`, sus
      tests y el proyecto `excel-native` de Vitest. El alta directa es el único
      camino; `META4_HIRE_FILE_PATH`, `META4_HIRE_TEMPLATE_PATH` y
      `META4_HIRE_MODE=direct` ya no se usan.
- [x] `CALCULA_VACIOS` traducido (2026-11-24): el alta escribe
      `M4CSP_H_HR_JOB_AGRUPA_CAT` con la agrupación de la categoría del puesto,
      leída en `lookups.ts`. Reproduce 359/366 filas reales (98 %) y 227/233 de
      las creadas en el alta. Detalle en `docs/alta-modelo-peoplenet.md`.
- [ ] Localizar la máscara de `STD_PERSON` (`CSP_MASCARA`), menor: los IDs de
      CYC tienen 4 cifras y el alta ya los genera así.
- [ ] Aprobar la excepción a «solo `SELECT`», con un usuario de escritura
      limitado a las tablas del alta.
- [ ] Probar en PRE la caché de Meta4 y comparar una persona grabada por Meta4
      con otra grabada por powermeta4.

## Alta de personas: Fusion ID, ID Atradius, nombre y rol — 2026-11-19

- [x] Diagnóstico en PRE (solo SELECT): todas las importaciones desde el 2026-10-01
      se rechazaban por «Fusion ID» vacío (`SRCO_VAL_STEP_COMPLETE`, C24-012133);
      IM se limpiaba en la copia.
- [x] Campo obligatorio «Fusion ID» (numérico) en Información Atradius → IM
      (`CSP_FUSION_ID`). Lo escribe RRHH.
- [x] ID Atradius (IS) alfanumérico y obligatorio salvo contrato interno BEC/BEC1
      (CYC/IBER/COLL), como la regla de PeopleNet.
- [x] «Rellenar datos de prueba» visible en desarrollo (ya no se oculta con los
      textos de desarrollo), con teléfono, móvil e ID Atradius y sin Fusion ID.
- [x] Nombre `AltaPersonas_<fecha>.xls` sin usuario: la planificación guarda 50
      caracteres y cortaba `.xls` en `.xl`.
- [x] Con error del envío se cierra la confirmación para que el mensaje se vea;
      el log del servidor serializa código y mensaje.
- [x] Alta de prueba en PRE correcta (tarea 109997, `M4_USER_RRHH`, 0 errores).
      Con `M4EMPLOYEE` falla por seguridad de `CYC_H_ESTRUCTURA`: el usuario que
      lanza el alta necesita un rol con modelo de seguridad `M4ADM` como rol por
      defecto (`M4_USER_RRHH`, `M4_USER`, `M4DRRHH` o `M4ADM`).
- [x] `ARG_LIST_EMAIL` vacío: con «0» Meta4 enviaba el aviso a «0» (`550 No such
user`, subtarea con error). Comprobado en PRE: tarea 109999 sin error.
- [ ] Borrar en PRE la persona ficticia de la prueba si RRHH lo pide.

## Cuadre: vacíos y motivos breves — 2026-11-19

- [x] Vacíos conservados en Excel, parámetros y datos; cero explícito conservado.
      «Pendiente» solo en esperado/diferencia por fuente o ejecución anterior ausente.
- [x] Filas coincidentes sin motivo visible; diferencias sin motivo con una frase
      descriptiva de hasta 100 caracteres, sin inferir causas laborales.
- [x] Presentación compartida por tabla, revisión, búsqueda y Excel; cálculos,
      huellas, evidencias, recuentos y anotaciones almacenadas conservados.
- [x] Anticipos conserva el pendiente por documento de cuotas/calendario no aportado,
      confirmado por el usuario; sin cambios de cálculo en C12.
- [x] Referencia real revisada en solo lectura: 420 motivos nuevos, cero motivos
      visibles en coincidencias, pendientes numéricos solo en C12; original intacto.
      Datos personales y archivo de referencia fuera del repositorio.
- [x] 437 pruebas dirigidas correctas en 16 archivos y typecheck correcto.
- [x] Suite completa: 235 archivos, 1.736 pruebas correctas y 2 omitidas, sin fallos.
- [x] Compilación correcta (47 páginas); diff sin errores y estado revisado en davidev.
- [x] Lint global ejecutado: 7 avisos y formato pendiente en 676 archivos anteriores.
      Los 7 TypeScript modificados pasan lint y formato; sin reformateo general.

## Cuadre: tolerancia única y revisiones — 2026-11-18

- [x] «Tolerancia EUR» sin propuesta, aplicada a importes, IRPF y comprobaciones
      de extras; un único umbral en el Excel y alias antiguo sincronizado al guardar.
- [x] Parámetros necesarios conservados; ajustes antiguos de teletrabajo y
      devengo completo visibles solo sin la captura automática correspondiente.
- [x] Motivo igual al Excel o ausente; comentario opcional con máximo de 2.000 caracteres.
- [x] Lápiz y papelera accesibles; borrado solo de la anotación, con validación de
      sesión, sociedad y revisión, incluidos hallazgos anteriores o invalidados.
- [x] Typecheck y 356 pruebas dirigidas correctas en 15 archivos.
- [x] Suite completa: 234 archivos, 1.655 pruebas correctas y 2 omitidas;
      build correcto (47 páginas), `git diff --check` y formato de los 14 TypeScript
      modificados correctos. Lint global conserva 7 avisos y formato anterior pendiente.
- [x] Navegador en debug con base temporal: 1440/1024/768/390 px sin overflow de
      página ni errores de consola; guardar sin comentario, edición por teclado,
      borrado, persistencia tras recargar y resultado original conservado.

## Informe «Primavera» (Portugal) — 2026-11-18

- [x] Acción «Primavera» en Informes (`/tools/reports/primavera`) con la consulta de
      `cuadres-portugal.mjs`: sociedad activa y su entidad portuguesa, año entero,
      un mes o un rango.
- [x] Resumen por mes (OK / MAL / sin nómina) y detalle por empleado con totales.
- [x] Separado de «Cuadre de nómina» (España): no aparece al buscar «cuadre».
- [ ] Futuro: que RRHH pueda ver CYC, IBER y COLL a la vez (como el script).
      Decisión del usuario del 2026-11-18: por ahora cada usuario ve solo la
      sociedad con la que inicia sesión.
- [ ] Probar en la aplicación contra PeopleNet (prenómina) y contrastar con el
      Excel de `Cuadres Portugal.cmd`.
- [x] Exportación a Excel como el script (`POST /api/reports/primavera/export`):
      hoja «Resumen», una hoja por mes, verde/rojo y fila TOTAL; base leída en el nombre.

## Cuadre: C04 junio, diciembre, IBER y COLL — 2026-11-18

- [x] 1.ª y 2.ª extra con el precio medio del semestre (`SSP_PAGA_EXTRA_1/2` RULE111).
- [x] Precio de IBER y COLL = Salario Base + Antigüedad (indicadores `CSP_IPE_*`
      verificados) contrastado con `SSP_TOTAL_P_PAGAS`.
- [x] Cambio a prorrateada en el semestre, importe fijado a 0 (`SSP_PAGA_EXTRA_n`),
      baja en el mes y regularización al cierre del devengo.
- [ ] Altas de febrero en la extra de junio: el importe no es unidades × precio
      medio; Meta4 aplica un tratamiento propio que no se reproduce.
- [ ] Extras 4.ª/5.ª de IBER (porcentajes 50/150 %) y finiquitos: sin regla verificada.
- [ ] Repetir el recorrido en el navegador con el motor 1.4.0.

## Cuadre: C04 con precio medio y precio fijado a 0 — 2026-11-17

- [x] 3.ª extra con la regla `SSP_PAGA_EXTRA_3` de 10/2026 (precio medio del año).
- [x] Precio de extras fijado a 0 (`SSP_P_PAGA_EX_n`) y cambio a prorrateada en el año.
- [x] Parámetro «Acepto las unidades de devengo de Meta4» (desactivado por defecto).
- [ ] RRHH: decidir si acepta las unidades de devengo de Meta4 en extras parciales.
- [x] 1.ª/2.ª extra e IBER/COLL: resuelto el 2026-11-18 (motor 1.4.0).

## Cuadre: C05 y C11 desde PeopleNet — 2026-11-17

- [x] Análisis de los diez Excel y del libro de RRHH: origen y fórmula de cada hoja.
- [x] C05 con la regla Meta4 de teletrabajo (precio por entidad × indicador) y el
      colectivo 80-20 como contraste. CYC octubre 553/3/4 (antes 143/1/416).
- [x] C11 con `SCO_EXC_PREV_PAYMENT` (líquido negativo + pagos − órdenes). 560/0/0.
- [x] C04: motivo de extras parciales con fórmula × unidades de Meta4.
- [ ] C12 fuera de alcance (sin cartas ni calendario de anticipos).

## Cuadre: C04 y C13 con Calculos.txt — 2026-11-17

- [x] C04 «12» y «14 meses» operativos en CYC (agosto–octubre) con corroboración Meta4.
- [x] C13 con regla confirmada sin listado; septiembre y octubre en la aplicación.
- [ ] Excel originales de las fuentes externas (C03, C05–C07, C09–C11, C14, C16)
      y del listado 25/40: no están en la VM.
- [ ] Regla proporcional de extras con devengo parcial o porcentaje ≠ 100 %.

## Cuadre: validación real en M4PRENOMINA y conexiones — 2026-11-16

- [x] SQLite reparada con copia previa (catálogos vacíos de commits sin rama);
      `npm run setup` correcto y API del Cuadre operativa.
- [x] Pool PeopleNet ligado a la configuración efectiva; `.env.local`
      (`M4PRENOMINA`) prevalece y el origen queda en cada instantánea/Excel.
- [x] Meta4/SOAP y sesión: WSDL con CA del sistema y acceso rápido verificados.
- [x] C13 antigüedad datetime, C02 aviso numérico, C04 acumulado recalculado y
      configuración posterior al cálculo; hora de ejecución del Excel.
- [x] Contraste real: CYC jul–oct, IBER oct, COLL sep (Excel identificado);
      recálculo independiente de C01/C02/C08/C15; flujo completo en la aplicación.
- [x] Calculos.txt contrastado y ambigüedades documentadas (14 meses, base C13).
- [x] C04 desbloqueado sin nueva ejecución (2026-11-17): corroboración Meta4;
      ver sección superior.
- [ ] RRHH: base aplicable de las pagas de aniversario (relación 1,883 en 6 de
      10), significado de «14 meses» y tolerancias (Q03/Q06/Q12).
- [ ] Originales externos (Mercer, Gimnasio, Eurest, etc.) y cartas de anticipos
      no están en la VM: C03, C05–C07, C09–C12, C14, C16 siguen sin fuente real.
- [ ] Login SQL con `INSERT` en la base: pedir a sistemas un usuario solo lectura.
- [ ] Selector de sociedad retirado en `db40ebca`: decidir si se recupera para
      abrir IBER/COLL desde la aplicación.

## C04: vigencia real de PeopleNet — 2026-11-16

- [x] Causa confirmada por diagnóstico VM: código histórico coincidente con
      fin 4000-01-01 rechazado por exigir literalmente 2026-07-31.
- [x] Identificación por código, TI, prioridad, orden y condición; cobertura
      del mes con fechas reales válidas, conservadas en JSON y evidencia.
      Perfiles sin límites de calendario fijos y sin modificar PeopleNet.
- [x] Rechazos por campo para vigencia, código, TI, condición, prioridad, orden
      e identificador; conflictos/duplicados pendientes. Fórmulas, C12 y
      revisiones ajenas conservadas; autenticación y acceso rápido/debug intactos.
- [x] Regresión de metadatos exactos VM, ambas fórmulas con fin 4000, fechas
      parciales/inválidas, comportamientos por código, lectura, recarga y Excel:
      211 pruebas dirigidas correctas en cinco archivos. Typecheck correcto.
- [x] Guía/contratos actualizados; VM con npm run dev, selección JSON opcional
      solo para consola y distinción entre regla acreditada y devengo pendiente.
- [x] Lint global ejecutado: siete avisos y formato pendiente en los mismos
      619 archivos previos; sin reformateo general.
- [x] Suite completa: 1.523 pruebas correctas y dos omitidas en 218 archivos;
      build correcto con 44 páginas. Formato acotado correcto en 39 archivos,
      diff sin errores y estado revisado en davidev, sin commits ni push.
- [ ] Actualizar instantáneas en VM y contrastar configuración, devengo e importes
      reales tras superar la validación de R1. Sin más consultas para aislar esta causa.

## C04: R1 histórica de julio acreditada — 2026-11-16

- [x] Incorporado el código SQL aportado de R1 1800–31/07/2026, prioridad 2,
      orden 100 y condición 0; coexistencia con la regla autogenerada de prioridad 3.
- [x] PE1–PE5 también para IBER en la versión histórica; excepciones IBER solo
      agosto–octubre. Prioridades de regla y asignaciones resueltas por separado.
- [x] Mismo lector agrupado con RULE_ORDER añadido; procedencia JSON opcional
      con variante, prioridad y orden, conservada ante un fallo de lectura posterior.
      Sin migración, nueva pantalla/API ni cambios en C12 o las otras categorías.
- [x] Ambas fórmulas, NULL, versiones, límite julio–agosto, fallos, recarga,
      exportación y revisiones cubiertos; 190 pruebas dirigidas correctas en cinco
      archivos. Typecheck correcto. Documentación y pasos VM actualizados.
- [x] Lint global ejecutado: siete avisos y formato pendiente en los mismos
      619 archivos preexistentes; sin reformateo general.
- [x] Suite completa correcta: 218 archivos, 1.502 pruebas superadas y dos omisiones
      preexistentes (447,50 s). Build correcto (44 páginas), formato dirigido de
      39 archivos y diff sin errores. Estado Git revisado; davidev conservada,
      sin ramas nuevas, commits ni push.
- [ ] Actualizar las instantáneas en VM y contrastar asignaciones, devengo e
      importes reales. La regla histórica sí está acreditada por la salida SQL;
      la paridad económica del lector corregido continúa pendiente.

## C04: configuración del mes sin bloqueo por R1 — 2026-11-16

- [x] Retirado el rechazo anticipado por fecha; lectura de la regla vigente en
      cualquier mes y reconocimiento de la regla conocida que conserva la definición.
- [x] Cálculo desde las definiciones del convenio sin indicadores ni excepciones
      R1 ajenos al periodo; cuatro lecturas agrupadas, frente a ocho con R1.
- [x] R1 conserva código/vigencia agosto–octubre de 2026; reglas desconocidas,
      ausentes, duplicadas o cambiantes pendientes con motivo concreto.
- [x] Procedencia opcional de la regla en JSON y en el verificador, sin migración;
      fórmulas, interfaz y C12 conservados. Casos sintéticos de julio, recarga,
      exportación y revisiones ampliados; guía y contratos actualizados.
- [x] Typecheck y formato dirigido correctos. Lint global ejecutado: siete avisos
      y formato pendiente en los mismos 619 archivos anteriores.
- [x] Suite completa correcta: 218 archivos, 1.476 pruebas superadas y dos omisiones
      preexistentes. Build correcto (44 páginas), diff sin errores y estado Git
      revisado; rama davidev, sin ramas nuevas, commits ni push.
- [ ] Validar el recorrido corregido en VM con las instantáneas de julio y
      contrastar definición, unidades e importes con PeopleNet. La captura recibida
      acredita el bloqueo anterior, no la paridad económica del recorrido nuevo.

## C04 automático desde PeopleNet — 2026-11-13

- [x] Lectura SELECT agrupada al crear/actualizar instantáneas; mismo pool y
      guardas existentes, sin recibos por empleado, nuevas APIs ni migración.
- [x] Indicadores numéricos/NULL, prioridades, vigencias y R1 confirmada de
      agosto a octubre de 2026; tratamiento específico IBER fiel al código aportado.
- [x] Fórmulas automáticas condicionadas a configuración/devengo acreditados,
      importes coherentes con el informe y ámbito empresa/matrícula/alta.
- [x] Casos sin regla, herencia desconocida, parciales, errores de lectura y
      periodos posteriores pendientes; C12 y revisiones ajenas conservados.
- [x] Pruebas sintéticas de cálculo, lector, servidor, recarga y Excel ampliadas;
      guía y contratos con límites reales y pasos VM actualizados.
- [x] Comprobaciones ejecutadas: suite completa con 218 archivos correctos,
      1.447 pruebas superadas y dos omisiones preexistentes; comprobación final
      de Cuadre con 205 pruebas en 13 archivos. Typecheck, build (44 páginas),
      formato de los 41 archivos comprobados y diff sin errores.
- [ ] Lint global conserva siete avisos y formato pendiente en 619 archivos
      preexistentes; sin reformateo general ni avisos nuevos en el cambio.
- [ ] Validar lector/configuración/devengo con PeopleNet real en VM, incluyendo
      salidas 01–05 ya solicitadas; las pruebas locales no sustituyen ese contraste.

## Cuadre de nómina: correcciones de cálculo — 2026-11-12

- [x] C01/C02/C08/C15 limitadas al mes inmediato mediante validación compartida;
      códigos estables y tipo normalizado, sin bloquear por nombres descriptivos.
- [x] C04 conserva extra completa y añade base × 3 / 12 con acreditación individual
      y vigencia; sin contrato SQL suficiente, modalidad real pendiente.
- [x] C13 agrega y cruza por empresa/matrícula, conserva antigüedad laboral,
      detecta pagos faltantes y separa cobertura parcial/exhaustiva sin ceros ficticios.
- [x] C12 y revisiones ajenas conservadas; regresión contra huellas anteriores.
      Expedientes anteriores recalculados sin refresco SQL ni migración.
- [x] Contratos y pasos VM documentados en la guía de Cuadre.
- [x] Verificación ejecutada: `npm test` con 216 archivos correctos,
      1.388 pruebas superadas y dos omisiones preexistentes; tras los últimos
      casos límite, 148 pruebas dirigidas correctas en once archivos.
      Typecheck y build (44 páginas) correctos; formato del módulo y diff sin errores.
- [ ] Lint global conserva siete avisos y formato pendiente en 619 archivos
      preexistentes; no se ha ejecutado un reformateo general.
- [ ] Validar en VM población e informes de meses consecutivos y casos C04/C13.
- [ ] Acreditar contrato PeopleNet de modalidad individual, «14 meses», vigencias,
      devengos parciales, transiciones y elegibilidad/base de aniversarios con RRHH.

## Cierre local sin nueva ejecución VM — 2026-11-11

Este cierre sustituye las instrucciones históricas de repetir la auditoría VM.

- [x] Captura parcial running 539b018e-7e10-4ac3-9549-84299856cf09 revisada:
      LFS completo de 283.170.405 bytes, hashes coherentes, 1.990 contratos,
      nueve WSDL GET, 8.537 referencias pendientes y cero sondeos actuales.
      Los seis archivos originales permanecen intactos.
- [x] Certificado corregido con SSP_LG_ENT_ADDRESS → M4SSP_LG_ENT_ADD,
      STD_N_GEO_PLACESP y orden SSP_FEC_FIN; alias y sociedad conservados.
- [x] Contraste estático de 97 sentencias, con referencias ambiguas/no verificables
      explícitas. Procedencia histórica desde Git por generación, revisión,
      sociedad, apartado y huella de sentencia/alcance; sin copiar sondeos actuales.
- [x] Saneamiento léxico SQL/LN4 idempotente y compartido, símbolos autocontenidos,
      compatibilidad de evidencias antiguas y alcance limitado de métodos compartidos.
- [x] Publicación única asíncrona por fragmentos, hashes incrementales, solicitudes
      agrupadas, comprobación de espacio y reserva de 64 MiB; recuperación y diario
      por fragmentos sin cargar el archivo completo; códigos técnicos de fallo.
- [x] DEBUG actualizado al conjunto ficticio vigente y rechazos de personas
      inexistentes, producción y activación incompleta; PDF/Excel reales.
- [x] Borrador de Cuadre aislado de las tablas, conservando cancelación,
      invalidación, revisión/fingerprint y recuperación de errores 409/500. Tablas
      montadas al visitarlas y pestañas estables que conservan filtros al ocultarse.
- [x] Excel y fixtures comparten Hwnd/PID/instante de creación, espera y cierre
      exclusivo de la instancia propia. Casos nativos en serie, presupuesto de
      180 s compartido y reserva de cierre, sin ampliar el timeout de interfaz.
      Suite por grupos consecutivos: general, interfaz en serie y Excel en serie.
      Edición por rangos contiguos solo de celdas autorizadas, sin fórmulas intermedias.
- [x] Suite completa correcta: 215 archivos, 1.339 pruebas correctas y dos
      omisiones preexistentes, sin fallos. Diez casos nativos Excel y ocho de
      Cuadre incluidos; sin aumentar el límite de interfaz ni ejecutar alta Meta4.
- [x] Revisión final: 101 pruebas dirigidas correctas en diez archivos, typecheck,
      build (44 páginas), documentación, diff y estado Git comprobados. 97 sentencias
      contrastadas, cero nombres físicos ausentes y siete con referencias no verificables.
- [x] Lint ejecutado: siete avisos previos y formato pendiente en 619 archivos;
      sin avisos nuevos ni reformateos generales. Rama davidev, 37 archivos en el
      inventario, seis evidencias intactas, sin commits/push ni otra auditoría VM.
- [ ] Límites que la captura no acredita: SQL corregido en vivo, permisos efectivos,
      paridad visual y contratos completos de experiencia, criterios, GAP,
      presupuesto y cálculos virtuales. Dependencias visibles, sin conjeturas.

## Nueva evidencia VM y corrección de contratos — 2026-11-11 (histórico)

- [x] Verificado el contenido completo Git LFS de dictionary.json (111.792.981
      bytes, tamaño y SHA-256 del objeto coincidentes), los cinco hashes y la generación.
- [x] Revisados los resultados: 98,2 s, 2.740 consultas, 819 contratos, nueve WSDL;
      276 combinaciones SQL correctas, cinco fallidas y diez diferidas de 291.
- [x] Corregidos los campos físicos de contratos, preferencias y las dos lecturas
      de objetivos. Alias, filtros, identidad y jerarquía ORO conservados.
- [x] Localidad del certificado corregida; correspondencia SSP_LG_ENT_ADDRESS
      priorizada para la VM, sin inventar una tabla física ni marcarla validada.
- [x] Eliminado el descarte a 5.000 referencias; cobertura y reanudación bajo los
      presupuestos temporales existentes. Sondeos diferidos como incomplete.
- [x] Revisión histórica sin alterar evidencias: pendientes desconocidos por recorte,
      tareas diferidas separadas de fallos y nuevas sentencias pendientes de sondeo.
- [x] Carga del diccionario sin análisis/clonado repetidos, índice reutilizado y
      detección explícita de punteros LFS. Fixtures pequeños y comprobación real separada.
- [x] 82 pruebas dirigidas en ocho archivos, typecheck y portal:docs correctos.
- [x] Build correcto (44 páginas), diff y estado revisados. Suite completa con
      dos procesos: 1.303 correctas, nueve fallidas, dos omitidas en 213 archivos.
      Lint conserva siete avisos y 620 archivos con formato pendiente; sin reformateos generales.
- [ ] Revisar las incidencias de comprobaciones ajenas al diagnóstico: tres fallos
      DEBUG ya documentados, cuatro timeouts de Cuadre y dos casos nativos Excel.
      Cuadre aislado con 15 s: seis correctas y un timeout; configuración sin cambios.
- [ ] Recibir otra generación VM con la misma orden; revisar nuevos sondeos,
      direcciones y cierre de referencias. Sin borrar cachés manualmente.
- [ ] Contratos completos de experiencia, criterios, competencias/GAP y presupuesto;
      permisos efectivos y paridad visual siguen pendientes por funcionalidad.

## Primera corrección tras evidencias VM — 2026-11-11 (histórico)

- [x] Verificada la generación recibida: fallo `UNSAFE_CHECKPOINT` tras 24,3 s;
      271 consultas, 7.541 apartados, 3.383 referencias pendientes y cero sondeos.
      Hashes coherentes con LF; seis salidas originales conservadas.
- [x] Reproducido el rechazo de símbolos globales ausentes del lote. Saneamiento
      y validación compartidos, símbolos usados autocontenidos y validación antes
      de publicar. Lotes rechazados aislados; referencias pendientes y resto continúa.
- [x] Comprobación de tipos, longitudes y rangos antes del adaptador; heurísticos
      incompatibles contados, contratos incompatibles pendientes. Sin truncamientos.
- [x] Esquema publicado al leerlo, inventario WSDL completo aun al fallar y LF
      fijado para evidencias. Verificación de generaciones sin regenerar hashes.
- [x] Nodo/TI de experiencia corregido; fragmentos originales de conocimientos
      y criterios incorporados como fuentes. Generador y matriz distinguen
      metadatos, sondeos, fuentes locales y verificaciones anteriores.
- [x] 86 pruebas dirigidas correctas en ocho archivos de auditoría/registro.
- [x] Suite completa ejecutada: 1.295 correctas, tres fallos previos de expectativas
      DEBUG y dos omitidas; 211 archivos. Typecheck correcto; sin cambios en esos lectores.
- [x] Build correcto (44 páginas), documentación regenerada y diff/estado revisados.
      Lint conserva siete avisos previos y formato en 624 archivos, incluidos los
      seis resultados VM preservados; sin avisos nuevos de código ni reformateo global.
- [ ] Repetir el diagnóstico corregido en la VM y revisar columnas, sondeos y
      dependencias restantes antes de cerrar integraciones del portal.

## Diagnóstico de lectura observable y reanudable — 2026-11-10

- [x] Separar planificación por lotes, ejecución cancelable y almacenamiento seguro.
      Índice de esquema único, lotes de 150 claves tipadas, páginas de 2.000 filas,
      deduplicación de referencias/reglas y eliminación del índice inverso de nodos.
- [x] Prueba simulada de 71 referencias/40 tablas: 118 consultas de diccionario
      frente a 2.840 (120 con esquema, dentro del máximo de 150);
      sondeos agrupados de 145 a 97 por sociedad, con todas sus pantallas atribuidas.
- [x] Inicio inmediato, progreso cada 5 s, consultas lentas desde 5 s, esperas propias
      opcionales y resumen con duración, consultas, cobertura, errores y ruta.
- [x] Presupuesto total de 30 min; diccionario 20 min y sondeos 8 min. Timeouts
      nativos, cancelación real, corte tras cancelación no confirmada, circuitos por
      familia y cierre acotado. Ctrl+C/SIGTERM guardan el avance.
- [x] Diario saneado por lote bajo data ignorado, seis salidas de formato 2 por
      generaciones y recuperación de publicación interrumpida. Reanudación <24 h
      con huellas de código/fuentes, esquema y contexto/permisos; sondeos/WSDL nuevos.
- [x] 43 pruebas dirigidas correctas en cinco archivos, sin conexión corporativa.
      Typecheck correcto. Comprobaciones generales y detalle de fallos ajenos en
      docs/portal/implementacion/continuidad-solo-lectura.md.
- [x] Build correcto (44 páginas). Suite general ejecutada; saneamiento corregido
      y repetido. Pase posterior sin Excel COM: 1.256 correctas, seis fallos ajenos
      al diagnóstico y dos omitidas. Lint conserva siete avisos previos y formato
      global pendiente; TypeScript del diagnóstico sin avisos ni errores de formato.
- [ ] Revisar fuera de esta corrección las expectativas antiguas de certificados/
      proyecciones DEBUG y los tres fallos intermitentes de la segunda corrida.
- [x] Ejecutado el diagnóstico del 2026-11-10 en la VM; recibidos sus seis resultados
      parciales. Repetición con la corrección del 2026-11-11 pendiente arriba.

## Consultas del portal y continuidad con la VM — 2026-11-10

- [x] Proveedores real/DEBUG separados, resultado ficticio identificado y activación
      restringida por sesión, desarrollo y flag. Selector de persona, variante y
      escenario por URL; aviso visible y navegación conservada, sin persistencia nueva.
- [x] Consultas tipadas separadas de escrituras, filtros combinados y descargas
      PDF/Excel con relectura/autorización en servidor. Equipo ORO revalidado en
      pantalla, enlaces directos y exportaciones. Revisión salarial cerrada cuando
      falta acreditar sus responsabilidades específicas.
- [x] Lectores preparados de conocimientos, preferencias pendientes/registradas,
      objetivos pendientes/vigentes, presencia calculada y apartados del dossier
      del responsable; modos actual/retroactivo/combinado de nómina propia.
      Beneficios consulta opciones/costes guardados; no inventa reglas de simulación.
- [x] Guardia SQL reforzada: SELECT INTO, CTE de escritura, lotes, procedimientos
      y referencias externas rechazados. Diagnóstico único `portal:readonly-audit`
      con metadatos saneados, recuentos, GET WSDL, cobertura y fallos independientes.
- [x] Matriz generada de 192 entradas y 154 apartados; menú/URL, controles, fuentes,
      permisos, DEBUG y validación VM separados. Guía de continuidad y seis archivos
      de evidencia previstos dentro del repositorio, sin commit/push automático.
- [x] Playwright/Chrome: 16 medidas a 1440/1024/768/390 sin overflow; filtros,
      escenarios, persona ajena, teclado, descargas de consultas y nómina,
      modos retroactivo/combinado, ficha pública y jerarquía DEBUG: correctos.
- [x] Typecheck y build correctos. Suite general ejecutada: el timeout previo de
      Excel COM se mantiene; dos expectativas afectadas por interfaces nuevas se
      corrigieron. Pase sin ese archivo: 205 archivos, 1.222 pruebas correctas y
      2 omitidas. No se modifica código del alta de personas.
- [x] Lint ejecutado: siete avisos previos; continúa formato global pendiente.
      No se aplica reformateo general. Los archivos nuevos TypeScript se formatean.
- [x] Pruebas posteriores de informes/proveedor: 69 correctas en siete archivos;
      19 de auditoría/proveedor correctas tras los ajustes finales. Diff check
      correcto y estado Git revisado; inventario de 82 archivos en continuidad.
- [x] Recibidos los seis resultados de `docs/portal/implementacion/evidencias-vm/`;
      fallo `UNSAFE_CHECKPOINT` analizado. La nueva ejecución sigue pendiente arriba.
- [ ] Segunda sesión: leer primero manifiesto/errores y cerrar solo contratos
      afectados, permisos y reglas virtuales acreditados; mantener pendientes
      explícitos los destinos sin estructura y las simulaciones sin reglas LN4.
- [x] ~~Repetir la integración Excel COM del alta~~: el alta ya no usa Excel COM.

## Formularios de expedientes simplificados — 2026-11-05

- [x] Nuevo expediente y Actualizar instantáneas sin enlace a Resultados de
      nómina ni casilla de confirmación. El botón principal confirma la selección
      con el contrato `populationConfirmed: true`; parámetros y reglas conservados.
- [x] Actualizar catálogo junto al nombre, a la derecha; Reintentar catálogo
      en caso de error. Bloqueo durante carga u operación y adaptación móvil.
      Se conservan las validaciones de nombre, ejecuciones con datos y periodo.
- [x] Diecisiete pruebas dirigidas del formulario correctas; typecheck y build
      correctos. Lint/formato dirigidos correctos. Lint global ejecutado: siete
      avisos previos y formato pendiente en los mismos 618 archivos.
- [x] Chrome headless con formulario y Modal reales, Inter de la build y catálogo
      ficticio: creación/actualización, carga, error y reintento a cuatro anchuras
      (1440/1024/768/390), sin overflow horizontal ni excepciones JavaScript.
      Es una prueba aislada del formulario, sin conexión corporativa ni persistencia.
- [x] Suite general ejecutada con dos workers y timeout de 20 s: 201 archivos,
      1.192 pruebas correctas, 2 omitidas y un fallo por timeout propio de 180 s
      en la integración Excel COM de fórmulas de moneda del alta de personas.
      Pase sin ese archivo: 200 archivos, 1.183 pruebas correctas y 2 omitidas.
      Diff check correcto y estado Git revisado; solo cinco archivos de la tarea.
- [ ] Repetir la integración Excel COM de fórmulas de moneda del alta; el archivo
      de integración y el código del alta no se modifican en esta tarea.

## Comprobar y aplicar fuentes por separado — 2026-11-05

- [x] Comprobar usa preview automático por ID/revisión, sin guardar ni alterar
      resultados, notas, revisión o fecha. Resultado por archivo: nuevo,
      sustitución con nombres, ya incorporado o error; diagnósticos conservados.
- [x] Aplicar guarda solo los válidos revisados, encadena revisiones y conserva
      los éxitos ante fallos posteriores. Errores globales exigen recargar y
      comprobar de nuevo. Selección y controles bloqueados durante las operaciones.
- [x] Categorías coincidentes quedan pendientes hasta quitar los sobrantes y
      comprobar. Añadir/quitar archivos o cambiar la revisión invalida la revisión
      de fuentes. Los límites conjuntos bloquean Aplicar; sustituciones primero
      (las que reducen celdas antes) para respetar límites intermedios.
- [x] Papelera accesible con tooltip en Expedientes guardados, manteniendo el
      diálogo de confirmación. Sin migración, originales persistidos ni cambios ERP.
- [x] Suite completa: 201 archivos, 1.187 pruebas correctas y 2 omitidas, con
      `--maxWorkers=2 --testTimeout=20000`. Dos pases iniciales dirigidos agotaron
      cinco segundos en distintas pruebas previas de revisión; el pase completo
      con mayor margen y el dirigido final de tres archivos (43 pruebas) pasan.
      Último ajuste de textos: 14 pruebas de Fuentes correctas.
- [x] Setup en SQLite aislada, typecheck y build correctos. Navegador Chrome
      headless con datos ficticios: comprobación sin cambios, lote con errores,
      aplicación parcial, sustitución, invalidación de selección, conflicto,
      duplicado, recarga persistida y confirmación de papelera. Cuatro anchuras
      (1440/1024/768/390), sin overflow de página ni excepciones JavaScript.
- [x] Lint global ejecutado: siete avisos anteriores y formato pendiente en
      618 archivos. Los 13 archivos de código/guía modificados pasan formato
      dirigido; todo/changelog mantienen su formato histórico. Diff y estado Git
      revisados. Base, muestras, capturas y script de navegador quedan en data
      ignorado. Guía de uso y contratos actualizada.

## Carga múltiple automática de Fuentes — 2026-11-03

- [x] Seleccionar o arrastrar varios archivos y pulsar Comprobar incorpora cada
      válido, con errores independientes por archivo y reintento individual.
      Cola secuencial, revisión encadenada, guardado parcial real, omisión de
      duplicados y sustitución automática; prevalece el último válido de cada
      categoría. Errores globales conservan la cola mientras la pantalla siga abierta.
- [x] Registro tipado por hojas/cabeceras para los trece perfiles, sin clasificación
      por nombre. Normal importa solo PPSE. Gimnasio y Apartamentos eligen columnas
      por mes y explican los meses disponibles. Validación de devengo/nómina,
      incluido septiembre para octubre y cambio de año; no se inventa devengo.
- [x] Modalidad automática en analyze con ID/revisión/auto, periodo y categoría
      del servidor; contrato manual compatible. Filename opcional en el JSON
      existente, sin migración. Nuevas fuentes parciales, ausencias pendientes;
      fuentes anteriores intactas hasta sustituirlas. Límites y aislamiento conservados.
- [x] Fuentes sin selectores, casillas, vista previa ni segundo guardado; columnas
      sin Perfil/Cobertura/Huella. Retirar y Expedientes con iconos accesibles y
      tooltip; retirada confirmada. Subtítulo solo con mes/revisión y debug identificado.
- [x] Suite completa: 201 archivos, 1.175 pruebas correctas y 2 omitidas. Tras
      ajustar el diseño móvil, 49 pruebas dirigidas correctas en seis archivos.
      Los diez originales se reconocen renombrados para octubre, sin modificar
      sus hashes; julio rechaza los originales incompatibles con mensajes claros.
- [x] Navegador real con base debug aislada: lote de cinco archivos (tres válidos,
      corrupto y desconocido), duplicado, sustitución, recarga/reapertura, lote
      de julio, recuperación de 503 simulado y confirmación de retirada. Fuentes
      a 1440/1024/768/390 px sin overflow de página ni errores JavaScript.
- [x] Setup aislado, typecheck y build correctos; lint global ejecutado conserva
      siete avisos previos y 618 archivos con formato pendiente. Lint/formato
      dirigido y diff check correctos; estado Git revisado. Guía actualizada,
      originales y artefactos privados fuera de Git; sin acceso remoto ni escrituras ERP.

## Excel de cuadre legible y revisión editable — 2026-11-03

- [x] C01–C16 ordenadas por Con diferencia, Falta fuente, No comparable y
      Coincide, con orden estable dentro del grupo y colores asociados al resultado.
      Motivos automáticos breves solo al exportar; «Fuera del listado» conserva
      cálculos, huellas y revisiones anteriores sin cambios.
- [x] Las 23 hojas omiten hashes, perfiles, versiones e identificadores internos;
      categorías, campos y parámetros legibles, sin parámetros duplicados. Se
      conservan referencias operativas, ceros iniciales y precisión decimal.
      Anchuras por contenido hasta 80 caracteres; nombres/conceptos en una línea
      y comentarios extensos ajustables. Revisión identifica persona y concepto.
- [x] Editar decisión y comentario desde Revisión, cancelar sin guardar,
      comentario obligatorio para decisiones no pendientes, reapertura de
      revisiones invalidadas como Pendiente con comentario anterior y bloqueo
      de hallazgos antiguos. Conflictos conservan el borrador y permiten recargar.
      Corregida la devolución de foco del modal mientras se escribe.
- [x] Setup en base aislada de depuración; navegador real con creación, edición,
      guardado, recarga, invalidación, cancelación y descarga. Modal con nombres
      largos a 1440/1024/768/390 px, sin overflow de página ni errores JavaScript.
      Excel nativo en solo lectura: 23 hojas, nombres/conceptos sin ajuste y fila
      de 20 puntos; comentario de 915 caracteres ajustado a 180 puntos. Fichero intacto.
- [x] Suite completa: 199 archivos, 1.153 pruebas correctas y 2 omitidas.
      Tras la última simplificación de avisos, pase dirigido de tres archivos
      con 27 pruebas correctas. Prueba local de diez originales correcta y
      hashes inalterados. Typecheck y build correctos; lint global ejecutado
      conserva siete avisos y 618 archivos con formato previo pendiente.
      Lint/formato dirigido correcto; diff y estado Git comprobados.
- [x] Guía con los diez archivos, categoría de carga y limitaciones: periodos,
      tarifas, cobertura, identidad inválida de Eurest y fuentes pendientes de
      excesos/anticipos. Originales privados, muestras y logs fuera de Git.
- [ ] Piloto y reglas económicas pendientes de PeopleNet, sin conexión remota
      durante esta entrega. No se modifican motor, esquema ni interfaces HTTP.

## Excel de cuadre simplificado — 2026-10-28

- [x] C01–C16 exportan siete columnas, sin Unidad, Resultado ni Evidencias.
      IRPF identifica % y pp en sus cabeceras. Diferencias en naranja suave;
      falta de fuente/no comparable en gris y coincidencias sin relleno especial.
      El color procede del estado del motor, respetando sus tolerancias.
- [x] Cuatro pruebas nuevas del XLSX reabierto: estructura de dieciséis controles,
      signos/tolerancias EUR y pp, cuatro estados, vacíos y contenido auxiliar.
      Comparación sintética con HEAD: siete hojas auxiliares idénticas en modelo.
      Excel nativo en solo lectura: C01–C04 revisadas, ceros iniciales, cabeceras,
      colores y motivos completos; originales corporativos sin modificar.
- [x] Suite completa: 198 archivos, 1.141 pruebas correctas y 2 omitidas.
      Typecheck, build y diff check correctos. Lint global ejecutado: siete
      avisos previos y 618 archivos con formato pendiente; formato dirigido
      correcto. Guía actualizada; muestras, PDF, vistas y logs excluidos de Git.

## Selección de ejecuciones del cuadre — 2026-10-27

- [x] Corregido el bloqueo del selector: informe y ejecución actual de cualquier
      periodo; mes derivado de acumulación y de solo lectura. Identificadores
      estables, fechas legibles y ejecuciones vacías deshabilitadas; `01` y
      `01_C` siguen separados.
- [x] Propuesta de anterior: última ejecución del mes natural anterior con igual
      informe, frecuencia y tipo de paga conocido. Cambiar la selección exige
      confirmar de nuevo. Carga tardía, error, vacío y reintento dentro del diálogo.
- [x] Actualización de expedientes con el mismo selector y protección de su mes;
      las instantáneas se conservan hasta confirmar. Sin cambios en SQLite,
      lectores SQL, motor ni validaciones de periodo del servidor.
- [x] Doce pruebas del formulario real y tres de creación/validación API nuevas.
      Suite completa: 197 archivos, 1.137 pruebas correctas y 2 omitidas.
      Typecheck, build y diff check correctos. Lint global ejecutado: siete
      avisos previos y 618 archivos con formato pendiente; formato dirigido correcto.
- [x] Navegador con formulario real, catálogo y servidor simulados: selección,
      mes derivado y análisis con dieciséis controles. Formulario aislado sin
      overflow horizontal a 390/768/1024/1440 px; no equivale a validar toda la
      aplicación en esas resoluciones. Guía y flujos actualizados.
- [ ] Confirmar en el catálogo corporativo qué ejecuciones existen, incluido
      septiembre de 2026. No hay conexión PeopleNet configurada en este entorno.

## Cuadre de nómina con expedientes reanudables — 2026-10-27

- [x] Herramienta standalone en sidebar, `/tools/cuadre-nomina`, con selección
      de todos los informes y ejecuciones disponibles, anterior opcional y
      confirmación de población. Los lectores de Resultados de nómina conservan
      su implementación y contrato.
- [x] Motor decimal determinista, C01–C16, perfiles de los diez originales,
      plantillas de excesos/anticipos/excepciones y parámetros por periodo.
      No se inventan reglas proporcionales, causas históricas ni fuentes ausentes.
- [x] Expedientes SQLite por empresa/sociedad, migración 011/esquema 11,
      instantáneas conservadas hasta actualización explícita, carga progresiva,
      revisión optimista, notas invalidadas por cambios y borrado confirmado.
      Integrados en backups; no se guardan originales ni NIF/cuentas bancarias.
- [x] Vista previa, análisis, revisión y libro de 23 hojas; límites de archivo,
      cuerpo y expansión ZIP. Sesión/contexto/origen validados en servidor y
      separación completa respecto al chat y las escrituras ERP.
- [x] Scripts `cuadre:discover`, `cuadre:verify` y `cuadre:verify-local`, guía
      IMPLEMENTATION y actualización de la documentación funcional/técnica.
- [x] `npm run setup` aplicado en un directorio de prueba excluido, sin tocar
      la base de producto del usuario. Typecheck y build correctos. Suite completa:
      196 archivos, 1.121 pruebas correctas y 2 omitidas; tras los últimos ajustes,
      repetición dirigida de siete archivos con 40 pruebas correctas.
- [x] Contraste local con diez originales intactos: Mercer 484 coincidencias
      por métrica; kilómetros 24 por métrica; apartamentos 57/1 diferencias;
      tarjeta 335/1 por métrica; PPSE 239/4; gimnasio 42 coincidencias.
      Navegador: creación, revisión, recarga/reapertura, fuente posterior de
      11.646.303 bytes y descarga real del libro, con tema claro/oscuro.
- [x] Lint global ejecutado: siete avisos previos y 618 archivos con formato
      pendiente; 51 archivos de la entrega pasan el formato dirigido. Se conserva
      el formato histórico de todo/changelog, sin una limpieza ajena a la tarea.
      Originales, derivados, capturas, logs y SQLite de prueba excluidos de Git.
- [ ] Piloto real en PeopleNet, reglas económicas Q pendientes y medición en VM.
- [ ] Completar matriz visual de 1440/1024/768/390 px; revisión ejecutada a
      1305 × 703, sin overflow horizontal de página. No se afirma cobertura móvil
      completa ni un benchmark corporativo.

## Contratos del cuadre con los Excel del cliente — 2026-10-26

- [x] Diez originales excluidos de Git antes de generar derivados; 39 hojas
      inspeccionadas, huellas antes/después idénticas, 42 vistas/rangos nativos
      revisados. Excel en solo lectura, cálculo manual, sin actualizar vínculos
      ni guardar los originales. Scripts, snapshots y logs privados excluidos.
- [x] Siete documentos actualizados y anexos SOURCES, CONTROL_CONTRACTS y
      VALIDATION: dieciséis controles, incluidos Gimnasio y ambos anticipos;
      correspondencias, fórmulas, bloques, ocurrencias, signos y casos sintéticos.
- [x] Decisión del usuario: herramienta standalone `cuadre-nomina` en sidebar,
      como Registro Retributivo; nóminas desde SQL existente. Sin registrar
      herramienta, implementar APIs, cambiar dependencias ni comportamiento.
- [x] Contrastadas fuentes originales y snapshots; conservadas diferencias,
      filas sin identidad y rangos incompletos. PPSE embebido identificado;
      causas automáticas y reglas no demostradas siguen pendientes.
- [x] Suite final sin solapar inspección Excel: 191 archivos, 1.097 pruebas
      correctas y 2 omitidas. Primera ejecución con interferencia de otra
      instancia Excel repetida y superada. Diez documentos con formato y
      enlaces comprobados; typecheck/build siguen fallando por los tres tipos
      obsoletos de `.next/dev/types` ya documentados. Lint global ejecutado:
      siete avisos y formato previo pendiente en 631 archivos; formato
      específico de esta entrega correcto.
- [ ] Cerrar únicamente pendientes concretos de OPEN_QUESTIONS: anterior y
      ejecuciones SQL identificadas, excesos y cuotas de anticipos, vigencias,
      proporcionalidades y discrepancias de los originales. Después, piloto
      en VM y aceptación por control; no declarar paridad completa ahora.

## Especificación del cuadre de nómina desde reunión — 2026-10-26

- [x] Reunión de 70:40 analizada por segmentos: transcripción local íntegra,
      848 capturas periódicas, 169 de cambios y 46 de detalle revisadas;
      manifiesto y notas reanudables privados. `/revision_video/` fuera de Git.
- [x] Siete documentos en `docs/automatizacion-reunion/`: proceso con tiempos,
      SPEC, automatización, flujos, arquitectura, roadmap y dudas. Quince
      controles; hechos, inferencias y propuestas separados. Sin implementar
      la acción ni modificar el comportamiento del producto.
- [x] Suite completa: 191 archivos, 1.097 pruebas correctas y 2 omitidas.
      Formato de los siete documentos y enlaces correctos. Lint global
      ejecutado: siete avisos anteriores y 631 archivos con formato pendiente.
      Typecheck y build ejecutados: fallan por tres referencias obsoletas de
      `.next/dev/types` a rutas IA eliminadas del Registro Retributivo.
- [ ] Recibir originales y validar perfiles, población, reglas económicas y
      acceso (Q01–Q14). No declarar paridad completa sin esos contratos.
- [ ] Implementación futura de «Cuadrar nómina» según SPEC y ROADMAP;
      escrituras ERP e histórico propio quedan fuera de v1.

## Excel del listado de usuarios — 2026-10-22

- [x] Exportación a Excel de `/tools/users/list` con el filtro de búsqueda.
- [x] Hoja «Detalle» con la ficha de cada persona exportada.
- [ ] Medir el tiempo de exportación de los ~650 usuarios con PeopleNet real.
- [ ] Revisión manual en navegador con Meta4 real pendiente.

## Registro Retributivo desde PeopleNet — 2026-10-22

- [x] Origen «Desde PeopleNet» en Inicio (`Tabs segment`), además de subir
      ficheros: meses completos Desde/Hasta (máx. 12) y matrículas opcionales;
      la sociedad sale del servidor. `POST /api/registro-retributivo/analyze-peoplenet`.
- [x] Registro reproducido con `SELECT` como `CYC_IR_CALC_RETRIB`: el LN4 de
      `SSP_PROCESS_ACUM` (versión CYC/IBER) y de las normas se leyó de
      `M4RCH_RULES3`/`M4SSP_IR_X_TIPO_NORMA` (solo diccionario). Registro a
      registro de alta, rol y SS con horas, última paga mensual ordinaria,
      `COEF_A` por meses y columnas de concepto por casilla.
- [x] Contraste `npm run retributivo:verify` con `fuentes/registro retrib/reg.xlsx`
      (CYC, 2025, 1023): 18/18 bloques (normalizado + variables, normalizado,
      no normalizada y periodo completo) y 84/84 conceptos idénticos.
- [x] Cuadre Reg. y comparativa de normalizados disponibles en modo PeopleNet.
- [x] Recibos de toda la sociedad con la plantilla `RECIBO` por meses imputados
      y enlace automático línea↔concepto por columna física (el mapa del usuario
      prevalece).
- [x] CYC completo 2025: 568 personas, ~52 s, resultado 8,8 MB (límite de 9 MiB
      por el proxy de 10 MB; por encima se pide acotar con matrículas).
- [x] Comprobaciones: typecheck, build y `git diff --check` correctos; oxlint
      sin avisos en lo nuevo; `oxfmt` aplicado a los ficheros nuevos (el
      `--check` global sigue fallando como antes). Suite sin `hire/excel.test.ts`
      y dos workers: 1078 pruebas correctas y 2 fallos por tiempo de espera
      (`meta4/config.test.ts`, `hire/hire-path.test.ts`) que pasan aislados (5/5).
- [ ] «Última situación» y Agrupaciones (hojas «Análisis por …») en modo PeopleNet.
- [ ] Contrastar con un Excel de PeopleNet de toda una sociedad, no solo 1023.
- [ ] Revisión manual en navegador del nuevo origen.
- [ ] Limpiar avisos de oxlint: funciones sin usar en `export/exportExcel.ts`
      (`groupingExcelDifferenceCount`, `groupingPdfDifferenceCount`,
      `groupingPdfAffectedCount`, `maxGroupedPdfDifference`).
- [ ] `fuentes/registro retrib/` (`reg.xlsx`, `trazas registro.txt`) sin
      confirmar: contiene datos de personas reales y no debe subirse al repo.

## Registro Retributivo sin IA — 2026-10-22

- [x] Eliminada la IA (Gemini) del Registro Retributivo: panel, etiqueta, rutas,
      ajustes, campos del análisis, filas del Excel y `@google/genai`.
- [x] Eliminada la pestaña Privacidad de sus Ajustes y la fila del Excel.
- [x] Inicio respeta «Ocultar textos de desarrollo»: sin interruptor y solo
      acciones implementadas.
- [ ] Revisión manual en navegador pendiente.

## Lectura real del calendario — 2026-10-21

- [x] Revisado `4ecf5815`: nodos de asignación y reglas principales presentes,
      campos físicos acreditados y componente Calendar `TA001` de DMD_TA.
      Conservadas las advertencias de truncamiento de dependencias adicionales.
- [x] Lectura real con SELECT parametrizadas, sin GTA, SOAP ni persistencia:
      identidad, sociedad y matrícula propias del contexto del servidor;
      asignaciones de rol, centro y país con vigencias y fechas civiles.
- [x] Resolución de cambios de calendario sin solape y duplicados compatibles;
      los conflictos de roles, centros o calendarios devuelven error visible.
      No se ha inventado la prioridad del método nativo APPLYTABLE.
- [x] `portal:verify -- festivos <sociedad> <matrícula>` usa el lector real,
      imprime solo recuentos/estado y cierra su conexión. Verificación de columnas
      de las nueve tablas incorporada a `portal:verify -- sql`.
- [x] 72 pruebas dirigidas correctas (9 archivos): lector, resolución, contrato
      físico contra el volcado, año, debug, estados, tablas y registro. Referencias
      Meta4 conservadas en el contrato SQL y en la documentación generada.
- [x] Navegador con SQLite temporal y sesión debug: sidebar → Mi tiempo de
      trabajo → calendario, recarga, claro/oscuro y 1440/1024/768/390 px;
      doce meses, 4/3/2/1 columnas, sin overflow ni errores/avisos de consola.
      Aviso de muestra visible con textos de desarrollo ocultos.
- [x] Typecheck, build, lint/formato de los archivos modificados y diff correctos;
      documentación regenerada (192 pantallas). Lint global ejecutado: siete
      avisos anteriores y formato del repositorio pendiente. Suite final sin
      `hire/excel.test.ts` (bloqueo Excel COM ya documentado), dos workers y límites
      de 20 s: 189 archivos correctos, 1080 pruebas pasadas y 2 omitidas.
- [x] CLI comprobada con sociedad inválida y sin configuración PeopleNet:
      rechazo controlado, sin consultas ni credenciales. Lector compartido por
      la página y la CLI sin dependencias de Next.js en la verificación.
- [ ] Ejecutar el lector y comparar las fechas con el original en la VM.
      Acreditar la prioridad nativa si aparecen asignaciones incompatibles;
      el contrato conserva `verified: false` hasta ese contraste.

## Descubrimiento de asignación del calendario — 2026-10-21

- [x] Revisado el commit de la VM `4fd97f2d`: CARGA/BUSQUEDA/GENERADIAS/APPLY
      disponibles; faltan los nodos de `SCO_APPLYVAL_CALEN` y los metadatos
      por clave de `DMD_TA`/`DMD_GROUP_TA`.
- [x] Extractor de formato 2: objetos auxiliares, todos sus nodos hermanos,
      TI heredadas/usadas, referencias LN4 y metarreglas nativas como texto.
      Consultas parametrizadas y protegidas, exclusivamente al diccionario
      y al esquema de columnas; sin valores de empleados ni cambios en PeopleNet.
- [x] Detección de ciclos, consultas repetidas, consumidores ajenos, claves
      numéricas, nodos/reglas/columnas/campos ausentes y límites con advertencias.
- [x] Reproducción local con el volcado recibido: detecta la asignación ausente
      y conserva las cuatro reglas principales. CLI con sociedad inválida:
      error de uso antes de abrir una conexión.
- [x] Verificación de la ampliación: 38 pruebas dirigidas correctas (5 archivos),
      typecheck y build correctos; lint y formato dirigidos correctos. Lint
      global ejecutado: siete avisos de oxlint y fallo de formato del repositorio.
      Suite completa detenida sin finalizar con Excel COM incluida; repetición
      excluyendo únicamente `hire/excel.test.ts`, dos workers y límites de 20 s:
      187 archivos correctos, 1056 pruebas pasadas y 2 omitidas. Diff y estado
      Git revisados; sin nueva comprobación de navegador ni acceso real a la VM.
- [x] Recibida la segunda extracción de la VM (`4ecf5815`) e implementada la
      lectura para asignaciones unívocas. Contraste y prioridad nativa pendientes
      según el apartado de lectura real anterior.

## Calendario de festivos — 2026-10-21

- [x] Vista anual `holidays` en «Mi tiempo de trabajo», doce meses de domingo
      a sábado, seis semanas, tokens del tema y etiquetas accesibles.
- [x] Año actual en Europe/Madrid, sin selector; muestra sintética protegida
      por entorno, flag y sesión debug, sin SOAP/PeopleNet ni persistencia.
- [x] Retirada la consulta no acreditada basada en GTA; contrato real pendiente
      explícito y estados distintos de identidad, asignación, vacío y error.
- [x] `portal:holidays-discover -- <CYC|IBER|COLL>`: SELECT de diccionario y
      columnas, código LN4 como texto, herencia y límites advertidos; archivos
      locales sin valores de empleados ni escrituras en la BD.
- [x] 36 pruebas dirigidas correctas en 5 archivos de festivos; calendario
      civil, puerta debug, estados, aislamiento y extracción simulada de solo
      lectura. `portal:docs` regenerado y extractor comprobado sin configuración
      PeopleNet y con sociedad inválida: fallo controlado, sin credenciales.
- [x] Typecheck y build correctos. Lint ejecutado: oxlint sin errores, siete
      avisos previos y fallo global de formato ajeno; formato y lint dirigidos
      de los archivos nuevos correctos. Diff y estado Git revisados.
- [x] Suite completa detenida tras más de seis minutos sin finalizar, con la
      integración Excel COM incluida (bloqueo previo documentado); apareció un
      fallo en el formulario de alta sin cambios. Repetición sin
      `src/lib/meta4/hire/excel.test.ts`, con dos
      workers y margen de 20 s: 187 archivos, 1054 correctas y 2 omitidas.
- [x] Navegador con sesión debug y SQLite temporal: navegación desde la sidebar,
      calendario, recarga, claro/oscuro y 1440/1024/768/390 px. Doce meses
      visibles, sin overflow ni errores/avisos de consola; muestra identificada
      también con textos de desarrollo ocultos. Sin acceso a Meta4/PeopleNet.
- [x] Recibida la primera extracción de la VM (`4fd97f2d`); pendiente completar
      la asignación mediante formato 2, como se detalla arriba.
- [x] Lectura de asignaciones confirmadas conectada a la vista.
- [ ] Contrastar los festivos con el portal real y resolver prioridades nativas
      si los datos contienen asignaciones incompatibles.

## Certificado de retenciones (CYC_RP_CERT_HAB) — 2026-10-20

- [x] Pantalla «Mis certificados de retenciones» compartida por «Certificado de
      Retenciones» (Datos económicos) y «Certificado de Haberes» (Aplicaciones
      internas), misma feature como en el portal original. Selector «Año AAAA»,
      vista previa del PDF y descarga del mismo fichero.
- [x] Ejercicios de `STD_HR_PERIOD` (`CSP_CERTIFICADO_HAB_ANIOS`) desde 2015
      hasta el último cerrado, más los PDF de `CSP_CERT_DOC`, que se prefieren
      al generado del mismo año (vista previa `inline=1`).
- [x] PDF con las plantillas en blanco del original para todos los ejercicios,
      Helvetica 8, título en negrita, ceros en blanco, atrasos, reintegros, lugar,
      fecha de expedición y firmante. Posiciones comparadas con el PDF de
      referencia (±0,6 pt) en pruebas.
- [x] `GET /api/portal/certificates/pdf`: mismos bytes `inline` y con `download=1`.
- [x] Acción de Inicio «Consultar certificado de retenciones» por matrícula
      (`/tools/reports/certificado-retenciones`, regla de sociedad como proyecciones).
- [x] Muestra ficticia en sesión debug para los tres últimos ejercicios.
- [x] Typecheck y build correctos. Lint global: oxlint sin errores con los siete
      avisos previos; formato pendiente previo del repositorio, sin incidencias
      en los archivos de este cambio. Suite sin `src/lib/meta4/hire/excel.test.ts`
      (bloqueo Excel COM documentado), dos workers: 181 archivos, 1003 pruebas
      pasadas y 2 omitidas.
- [x] Navegador local con sesión debug: portal (Datos económicos y Aplicaciones
      internas), cambio de ejercicio, vista previa, mismos bytes inline/descarga,
      acción de Inicio con matrícula y móvil 375 px sin overflow horizontal.
      Sin errores de consola ni de servidor.
- [x] `portal:discover` y `resolver-tablas.ts` ejecutados en la VM (commit
      `256f8404`): ningún nodo con T3 `CSP_RP_CERT_HAB` ni `SSP_RP_C_HABERES`.
- [x] `npm run portal:certificate-discover -- CYC` (`scripts/portal/descubrir-certificado.ts`):
      T3/nodos por nombre o con el ítem `SSE_EJECUCION_CYC`, definición del
      informe `CYC_RP_CERT_HAB*`, resolución de cada nodo y recuentos. Resolución
      de nodos compartida con `resolver-tablas.ts` (`scripts/portal/meta4-dictionary.ts`).
      Typecheck y lint correctos; aquí solo se comprobó que falla limpio sin PeopleNet.
- [x] Descubrimiento ejecutado en la VM (commit `55281715`): desde 2024 el informe
      usa `SRSP_RP_CERT_RET` sobre `M4SSP_REGTIP2_190`; mapa casilla → ítem del
      diseño 2025 y reglas LN4 (`SSP_CALC_EMPLEADOS`, `SSP_CARGA_CAMPOS`,
      `SSP_ULT_EJECUCION`, `SSP_CALC_DATOS_EMPRESA`).
- [x] Lecturas reales en `registry/sql/certificates.ts` (190 del perceptor,
      ejecuciones, pagador, población, claves) y cálculo en
      `certificates/compute.ts`: ejercicio, IL, atrasos (4 por página), reintegros,
      dietas y rentas exentas, irregularidad, actividades, premios, imagen y
      montes; un certificado por clave y página. Firma fija del diseño.
- [x] Pruebas de cálculo con la estructura del certificado de referencia,
      carga, ruta y PDF de varias páginas con firma.
- [ ] En la VM: `npm run portal:verify -- consultas CYC <matrícula>` sin errores
      (confirmar la tabla física `M4SSP_LG_ENT_ADDRESS` de la población) y
      comparar el certificado 2025 de la app con `CYC_RP_CERT_HAB_2025.pdf`.
- [ ] Comprobar con sesión Meta4 y datos reales en la VM.

## Apariencia: ocultar textos de desarrollo — 2026-10-20

- [x] Interruptor compartido por Ajustes en diálogo y `/settings`, activado por
      defecto, persistente por navegador y aplicado antes del primer pintado.
      Sin cambios en SQLite, autenticación, consultas ni operaciones ERP.
- [x] Avisos y detalles de conexión, referencias técnicas, P01–P09, notas de
      implementación, columnas de estado/origen técnico, indicadores futuros
      y controles de prueba ocultables sin borrar sus textos originales.
- [x] Formularios y bloqueos conservados; ayudas funcionales separadas de la
      documentación técnica. Errores, validación, límites de acceso, información
      incompleta y datos ficticios siguen identificados. Descripción de color
      de acento retirada. Ajustes cierra el menú de usuario al abrir el diálogo.
- [x] Pruebas de preferencia, alternancia, teclado, columnas, formularios,
      persistencia, almacenamiento inaccesible, SSR/hidratación y Strict Mode.
- [x] Typecheck y build correctos. Lint global ejecutado: siete avisos previos y
      formato pendiente en el repositorio, incluidos finales CRLF conservados.
- [x] Suite completa ejecutada y detenida al volver a bloquearse en Excel COM.
      Sin `src/lib/meta4/hire/excel.test.ts`, pase final: 177 archivos, 982
      pruebas pasadas y 2 omitidas, incluida la apertura del menú y Ajustes.
- [x] Navegador local con base temporal y sesión debug: certificado con detalles
      originales y ocultos, persistencia tras recarga, Ajustes en diálogo y ruta,
      formulario con error visible/envío bloqueado y proyecciones identificadas
      como datos de ejemplo. Apariencia sin overflow a 390, 768 y 1440 px;
      formulario comprobado a 390 px y certificado en móvil y escritorio.
      Sin errores/avisos de consola en el pase final. Diff/estado Git revisados
      y `git diff --check` correcto. Sin comprobar datos reales en Meta4/VM.

## Proyecciones: descargas y presentación PDF/Excel — 2026-10-19

- [x] Descargas compartidas comprobadas con servidor dev recién iniciado y
      sesión debug: PDF y Excel propios desde el portal y de otra matrícula y
      ejercicio desde Inicio, sin errores de descarga. `pdf-lib` y `exceljs`
      se resuelven en esta instalación; no se reproduce el error de la captura.
      README documenta `npm ci` y reinicio en el equipo de ejecución afectado.
- [x] PDF siempre A4 apaisado, mismas secciones, conceptos e importes; pagas
      en bloques de hasta ocho con total anual, textos completos, cabeceras
      repetidas, numeración y bloques pequeños en huecos de dos columnas.
- [x] Excel con «Resumen» primero y «Desglose» completo, cabeceras contrastadas,
      filas alternas, totales destacados, paneles congelados y formatos
      numéricos. Distingue ceros y ausencias y conserva los totales del servidor.
- [x] 17 pruebas dirigidas correctas: generadores, ruta con mocks y ruta con
      carga debug/generadores reales, selección propia/otra matrícula,
      ejercicio, vacío, parcial, 20 pagas, etiquetas largas y continuaciones.
- [x] Revisadas las 14 páginas PDF de las muestras completa/parcial/20 pagas
      (4/4/6) y renderizadas ambas hojas de sus Excel con datos ficticios.
      Typecheck, build y lint/formato dirigidos correctos. Lint global ejecutado:
      siete avisos previos y formato pendiente fuera del alcance.
- [x] Producción local: arranque correcto, pantallas privadas redirigen al
      login y exportación PDF/Excel con cookie inválida devuelve 401, sin
      errores de resolución de módulos.
- [x] Suite completa ejecutada y detenida al quedar esperando en Excel COM del
      alta de personas (bloqueo ya documentado). Repetición excluyendo solo
      `src/lib/meta4/hire/excel.test.ts`, con dos workers: 177 archivos correctos,
      972 pruebas pasadas y 2 omitidas. `git diff --check` y estado Git revisados.
      En el primer pase de navegador se observó un aviso de hidratación en los
      SVG de los anillos (componentes sin cambios); sin fallos de descarga.
- [ ] Comprobar las descargas con sesión Meta4 y datos reales en la VM.

## Portal: proyecciones por persona y consulta del equipo — 2026-10-19

- [x] El informe agrupa los conceptos por `CSP_ID_GRUPO`/`CSP_ID_SUBGR`
      (RD/SC, RD/CC, RD/CF, RD/RV, RD/RTV, RD/SS, RI/CO, RI/SG, RI/VE, RI/AYD,
      RI/DK, JUB/CJ, PPSE/PPSE, PPSE/APOR, RI/RFX, RI/RFA, FORM/FE, RQ/RA) como
      `CSP_RP_PROYECCIONES.CSP_CARGA`, en el orden de `processTable`. Ya no
      depende de una lista fija de etiquetas.
- [x] Gráficas como `printGrafDoughnut`: compensación total con RQ/RA (TOTAL
      en ejercicio cerrado, paga real en el vigente) y tercera gráfica de
      retribución flexible solo con RI/RFA. PPSE y aportación definida según
      el JSON de `CARGA` (sin el tope del JSP de 2016).
- [x] Inicio muestra, solo a quien tiene equipo en ORO, una búsqueda por
      matrícula (`CARGA_2`). El servidor valida la matrícula contra la
      jerarquía (`withTeamScope`) y no lista PDF de otra persona.
- [x] Acción «Consultar proyecciones» en Inicio (Informes,
      `/tools/reports/proyecciones`): formulario de matrícula y el mismo
      informe; sin matrícula muestra el propio.
- [x] Typecheck, build, oxlint dirigido, `git diff --check` y
      `git status --short`. 25 pruebas dirigidas de proyecciones y 7 del
      registro de acciones correctas.
- [x] `npm test`: cortado a los 15 min con 4 fallos y 2 errores de worker
      (Excel COM y formulario de alta bajo carga, sin cambios). Repetición sin
      `excel.test.ts`: 173 archivos, 918 correctas y 36 omitidas (repetida
      tras añadir la acción, mismo resultado).
- [x] Consulta por matrícula abierta a cualquier persona de la sociedad activa
      (`PROJECTION_LOOKUP.scope = "society"`), a petición del usuario. La
      regla de equipo (`"team"`) queda en el código, probada y desactivada.
      Typecheck, build y 88 pruebas dirigidas correctas.
- [x] Tablas por paga sin columnas comprimidas: ancho mínimo, relleno,
      importes sin partir y «—» para pagas sin importe. 71 pruebas del portal
      correctas; pendiente revisión visual en navegador.
- [x] Igual que el portal: comparativa de 5 años con RQ/RA de cada proyección
      desde 2018 (oculta antes, sin lectura quinquenal), nombre desde la
      cabecera (`STD_N_FIRST_NAME`/`STD_N_FAMILY_NAME_1`), tablas por paga en
      valor absoluto y 0 en pagas vacías, Ayuda Consumo de 100 € y etiquetas
      de `printGrafDoughnut`. Build y suite sin Excel COM: 921 correctas.
- [x] Informe de Inicio a pantalla completa desde xl, igual que en el portal.
- [x] Exportar a PDF y Excel en ambos lados (`POST
/api/portal/projections/export`): PDF apaisado (A3 con más de 14 pagas)
      con gráficas de anillo, comparativa y todas las tablas; Excel con hojas
      «Desglose» y «Gráficas». Carga común `loadProjectionPage`. PDF revisado
      con la muestra; 7 pruebas nuevas; build y suite sin Excel COM: 928.
- [ ] Comprobar en la VM que PeopleNet usa esos códigos de grupo/subgrupo y
      revisar el informe y sus exportaciones con personas reales.

## Portal: botones desplegables en ambos inicios — 2026-10-16

- [x] Apartados de Empleado y Responsable como rejilla adaptable de botones,
      iconos grandes sobre color propio y sin fondo gris envolvente. Registro,
      orden, destinos y variante del servidor conservados; datos serializables.
- [x] Menú Radix no modal de la fachada: hover 150 ms, salida 250 ms,
      clic/toque, teclado, Escape y Tab. Hover sin robo de foco; objetivos
      táctiles de 44 px y menús contenidos con desplazamiento vertical.
- [x] 23 pruebas dirigidas de inicios, destinos por variante y marco del portal;
      typecheck y build correctos. Revisión con sesión debug en ambos perfiles,
      claro/oscuro y 1440/1024/768/390 px: 16 combinaciones sin overflow ni
      errores de consola. Menú largo comprobado también a 390 × 640 px.
- [x] Lint y formato dirigidos correctos en los nueve archivos de código;
      lint global ejecutado: siete avisos previos y formato pendiente en 511
      archivos. `git diff --check` y `git status --short` revisados.
- [x] `npm test` ejecutado y detenido tras más de diez minutos en Excel COM,
      con timeouts bajo carga. Repetición completa sin ese archivo y con dos
      workers: 174 archivos, 947 pruebas correctas, 2 omitidas y 2 timeouts
      de 5 s (buscador y formulario de alta, archivos sin cambios).
      Ambos archivos pasan al repetir con un worker y margen de 20 s:
      31 pruebas correctas, sin modificar tests ni configuración ajenos.
- [ ] Completar la integración Excel COM del alta en un entorno estable;
      el bloqueo local ya estaba documentado y no afecta al diseño del portal.

## Sidebar: Portal dentro de Herramientas — 2026-10-16

- [x] Portal inmediatamente debajo de Reg. Retrib. en la misma lista de
      Herramientas, sin título de sección Portal. Conserva su desplegable,
      iconos, opciones, selección y comportamiento móvil/plegado.
- [x] Diseño actualizado, nueve pruebas de sidebar correctas, typecheck y build
      correctos. Revisión visual con sesión debug y expansión por teclado.
- [x] Lint dirigido correcto en los dos archivos de código; lint global
      ejecutado con siete avisos previos y 515 archivos con formato pendiente.
- [x] Suite completa: 173 archivos, 943 pruebas correctas y 2 omitidas.
      `git diff --check` y `git status --short` revisados.

## Paneles laterales y buscador del portal — 2026-10-16

- [x] Drawer compartido y ficha del organigrama con ancho inicial por contenido,
      redimensionado por puntero/teclado, límites de ventana/contenedor y ajuste
      nuevo al reabrir; móvil a todo el ancho disponible.
- [x] Propiedades con container queries y etiquetas completas; quinquenal sin
      scroll horizontal cuando cabe. Foco circular en Drawer y Escape de la
      ventana anidada sin cerrar el panel exterior.
- [x] Buscador sin callbacks al padre durante render, con reinicio por apertura,
      invalidación al cerrar/cambiar de modo o workspace y respuestas obsoletas
      descartadas. Estado real de indisponibilidad del directorio en debug.
- [x] Referencias de panel/contenedor protegidas contra el desmontaje tardío de
      la ventana ampliada; prueba de redimensionado después de la transición.
- [x] Suite completa: 173 archivos, 941 pruebas correctas y 2 omitidas. Pruebas
      dirigidas finales de paneles, búsqueda, tablas y carga: 44 correctas.
- [x] Navegador con sesión debug, textos sintéticos, claro/oscuro y revisión
      responsive a 1440/1024/768/390px: ancho automático, tabla contenida,
      propiedades apiladas, arrastre, teclado, reapertura y ventana ampliada.
      Buscador real del portal sin errores de consola; muestras temporales
      retiradas, sin consultas Meta4 ni datos ficticios persistidos.
- [x] `npm run typecheck`, `npm run build`, `git diff --check` y
      `git status --short`. Oxlint y formato dirigidos correctos en los 13
      archivos de código modificados/nuevos. `npm run lint` ejecutado: siete
      avisos previos y fallo global de formato preexistente, sin reformateo masivo.

## Portal: tablas de proyecciones como el original - 2026-10-14

- [x] Retribución fija en una sola tabla, con subtítulos de complementos y
      total final; orden original de variable, base, Seguridad Social y
      manutención. Capitales, primas y ayudas juntos a la izquierda; PPSE,
      aportación definida, flexible, Navidad e histórico en sus posiciones.
- [x] Clasificación por conceptos originales y contrato de grupo/subgrupo;
      sin tablas automáticas de G/SG o Retenciones. Conceptos exclusivos de
      gráficos separados y totales completos, sin convertir ausencias en cero.
- [x] `Table getSectionRow` opcional para subtítulos a todo el ancho; las
      tablas existentes conservan su comportamiento por defecto.
- [x] Desde 1280 px, ancho disponible y márgenes de 8 px, sin scroll ni
      cifras partidas; sidebar conservada. Cabeceras sin badges visibles de
      Real/Proyectada. Euros en cabecera y moneda completa accesible.
- [x] Tablet y móvil con scroll contenido, concepto/subtítulos visibles y
      teclado. Histórico con anchos legibles; muestras ficticias de 15 y
      20 pagas, parcial/vacía, únicamente en debug autenticado de desarrollo.
- [x] Revisión visual en 24 combinaciones de escritorio (1280/1440/1920 px,
      claro/oscuro, sidebar abierta/colapsada y 15/20 pagas), más 12 de
      tablet/móvil (1024/768/390 px, ambos temas y ambas muestras). Sin
      overflow de página; ejercicio, recarga y estados parciales comprobados.
- [x] Suite completa: 171 ficheros, 930 correctas y 2 omitidas;
      48 dirigidas finales correctas. Typecheck, build y diff correctos.
      Lint/formato dirigidos del código correctos; lint global conserva siete
      avisos y 526 ficheros con formato previo pendiente.
- [ ] VM: contrastar los pares reales de grupo/subgrupo, datos actuales e
      históricos por variante, totales y descarga original con sesión Meta4.
      La revisión local usa muestras ficticias, sin conexión PeopleNet.

## Portal: informe de proyecciones moderno - 2026-10-14

- [x] Vista `projections` en Aplicaciones Internas y su ruta de Retribución:
      ejercicio, identificación, fecha de cálculo, resumen, dos anillos beUI,
      bloques completos y comparativa de hasta cinco años en euros.
- [x] Fachada del sistema: gráficos donut y composition; escala absoluta
      opcional conservando el modo porcentual, leyendas, teclado, importes
      accesibles y movimiento reducido. Pagas con concepto fijo y scroll
      contenido, estados Real/Proyectada/Sin clasificar y PDF original.
- [x] Modelo serializable y `SELECT` propias actuales/históricas, vinculadas
      al periodo de la cabecera. Ejercicios validados contra los de la persona
      y sociedad resueltas en servidor; rechazo de periodos ambiguos.
- [x] Haberes, objetivos y compensación separados; PPSE según la regla
      original y ayuda de consumo sin constante inventada. Datos desconocidos
      permanecen ausentes. Lectura quinquenal restringida a la matrícula propia.
- [x] Muestras ficticias completa, parcial y vacía con sesión debug y entorno
      de desarrollo; ninguna consulta Meta4 ni persistencia de las muestras.
- [x] Revisión visual a 1440/1024/768/390 px en claro y oscuro, sin overflow
      de página; teclado, columna fija, selector, recarga e historial.
      Corregida la visibilidad de los anillos con movimiento reducido.
- [x] `npm run typecheck`, `npm run build`, `npm run portal:docs` y
      `git diff --check`; suite completa `npm test -- --maxWorkers=2`:
      169 ficheros, 924 correctas y 2 omitidas. Pruebas dirigidas finales:
      40 correctas y una regresión adicional de movimiento reducido correcta.
- [x] `npm run lint` ejecutado: siete avisos previos y `oxfmt --check` falla
      por 529 ficheros del repositorio. Lint y formato dirigidos de los
      archivos nuevos correctos; sin reformateo masivo.
- [ ] VM: verificar contratos actuales/históricos y paridad de importes por
      variante; especialmente proyección frente a cifras quinquenales, años
      archivados fuera del rango económico y descarga con sesión real.
      Este equipo no dispone de `PEOPLENET_DB_*`.

## Inicio: solo disponibles, espaciado y sin alcance - 2026-10-09

- [x] Switch «Solo disponibles» arriba a la derecha de Acciones: oculta las
      acciones «Próximamente» (`implemented: false`); desactivado por defecto.
      Mensaje propio si un módulo queda sin acciones.
- [x] La barra de módulos queda junto a la lista y separada del buscador.
- [x] Retirada la píldora de alcance («CYC») de la cabecera de Acciones.
- [x] Comprobado: tests del launchpad (switch y ausencia del alcance),
      `npm run typecheck`, `npm test`, `npm run build`, oxlint sin errores y
      revisión en modo debug (escritorio oscuro, 375 px claro sin overflow,
      estado vacío en Empresas). `oxfmt --check` sigue fallando por el
      formato preexistente del repo.

## Tablas, cards, isotipo y cabecera de sociedad - 2026-10-09

- [x] `Table` (motion/table): sin marco exterior, cabecera gris redondeada
      sin divisor, texto de cabecera normal y filas con divisor fino. Props,
      virtualización, orden, selección y callbacks sin cambios.
- [x] `Surface` con cabecera: marco suave `bg-muted/50` con título pequeño y
      tarjeta interior; sin cabecera, solo la tarjeta. `PropertyList` con
      etiqueta en primer plano y valor atenuado; `Card` con anillo suave.
- [x] Isotipo «P4» degradado en `public/brand/powermeta4-mark.webp`
      (recortado con sharp); retirado el SVG anterior. Favicon sustituido por
      `src/app/icon.png`. `PowermetaLogo` sigue siendo la única API.
- [x] `SocietyHeader` fijo y no seleccionable: sin «Sociedad Meta4», sin menú
      ni cambio de sociedad desde la sidebar; «Modo desarrollo» en debug.
- [x] Comprobado: `npm run typecheck`, `npm test` (153 ficheros, 838 tests),
      `npm run build`, revisión visual en modo debug (login, sidebar,
      Registro Retributivo: cards y tabla; claro, oscuro y 375 px sin
      overflow). `npm run lint`: oxlint sin errores; `oxfmt --check` falla
      por 492 ficheros sin formato preexistentes en el repo.

## Informes: Resultados de nómina - 2026-10-09

- [x] Acción «Resultados de nómina» en Informes
      (`reports.payroll-results`, `/tools/reports/resultados-nomina`).
- [x] Las cuatro lecturas de «Resultados para Informes» con la sociedad de la
      sesión (CYC, IBER o COLL), solo `SELECT`: lista de `M4CSP_INF_RESULT`,
      resultado con `M4CSP_INF_RESULT1`, catálogo `M4CSP_X_INFORMES` y paga
      de `M4SCO_HT_PAYS`. El BLOB (`~BLOBD\0\0` + texto con tabuladores) se
      decodifica en la hoja «Datos»; las ejecuciones vacías se marcan.
- [x] Detalle con datos de la paga, hojas «Datos» e «Informe» (centro,
      empleado y nombre, total por centro y total general), buscador,
      «Ampliar ventana» y «Descargar Excel» con el nombre de PeopleNet.
- [x] Comparado con el Excel de prueba de COLL (06/10/2026 10:49:34): «Datos»
      con las 20 filas idénticas (una cambia de posición por un orden interno
      de Meta4) e «informe» con 146/146 cabeceras y todas sus celdas iguales.
      Lista, detalle y Excel comprobados también en CYC e IBER.
- [x] Pruebas dirigidas (BLOB, conversión de celdas, informe, clave, Excel,
      ruta, componentes y registro), typecheck, build, oxlint sin avisos en
      los archivos nuevos y formato dirigido.
- [ ] La hoja «informe» se escribe con valores, no como tabla dinámica de
      Excel. Otras plantillas (seguros sociales, reporting) solo llevan «Datos».
- [ ] Revisión visual con sesión Meta4 real.

## Informes: Consultar quinquenal - 2026-10-09

- [x] Acción «Consultar quinquenal» en Informes (`reports.quinquenal`,
      `/tools/reports/quinquenal`); `/tools/reports` tiene página propia.
- [x] Reproduce en solo lectura el Meta4Object `CYC_CONSULTA_QUINQUENAL`
      a partir de la traza LDB: lista de empleados, Atradius, VPT, última
      paga publicada y acumulados actual, de diciembre y de variable, en
      consultas agrupadas por empleado (`runPortalSelect`, solo `SELECT`).
- [x] Fórmulas deducidas de la traza (`src/lib/quinquenal/calc.ts`): ES, PT,
      coeficiente de jornada, variable por porcentaje u objetivo, años sin
      diciembre vacíos, niveles organizativos y grupo/nivel de puesto.
- [x] Todos los empleados computables o una matrícula; tabla con buscador y
      filtro por empresa, ficha con los cinco años y exportación a Excel con
      el formato de PeopleNet (`POST /api/reports/quinquenal/export`).
- [x] Resultados con «Todos los campos» por defecto (las 57 columnas del
      Excel con desplazamiento horizontal) o «Resumen» (identificación, puesto y retribución y variable de los cinco años), y «Ampliar ventana»
      como en el organigrama: Modal a pantalla completa que conserva vista,
      empresa, búsqueda y orden y devuelve el foco al cerrar.
- [x] `npm run quinquenal:verify` contra PeopleNet y el Excel de prueba de
      CYC: 595/595 filas y 57/57 columnas idénticas; también con las
      matrículas de muestra ES, PT y variable porcentual. El Excel generado
      coincide en 34.626 celdas y en los rellenos de cabecera.
- [x] Pruebas dirigidas: cálculo, parámetros, Excel, ruta de exportación,
      componente y registro (43 correctas). Typecheck y build correctos;
      oxlint sin avisos en los archivos nuevos y formato dirigido aplicado.
- [ ] Suite completa: 831 correctas, 36 omitidas y 5 fallos por tiempo
      (4 de Excel COM del alta de personas a 180 s y `config.test.ts` a 5 s
      bajo carga; este último pasa aislado). Revisar Excel COM en la VM.
- [ ] Revisión visual en el navegador con sesión Meta4 real.

## Portal y Registro Retributivo: datos completos y carga compacta - 2026-10-08

- [x] Todas las columnas y valores del portal visibles en su orden, sin
      «Ver detalle» ni Drawer; etiquetas repetidas y campos opcionales
      conservados. Descarga independiente solo cuando hay documentos.
- [x] Textos y cabeceras completos, anchos legibles, espacio sobrante
      repartido y desplazamiento horizontal contenido con foco e indicación.
      Altura natural hasta siete registros y viewport virtualizado de 440 px
      desde ocho, con medición real de filas y cabecera y acceso por teclado.
- [x] Fichas Surface con todos los campos; cuerpo desplazable hasta 440 px
      y descarga fuera del cuerpo. Sin límites de resumen ni panel de detalle.
- [x] Primeros tres PDF y «Ver todos (N)» en ambas presentaciones de carga.
      Modal beUI de hasta 640 px, lista de hasta 65dvh y filas FileUpload
      reutilizadas desde system; todos los seleccionados siguen en el análisis.
- [x] Eliminación y recuento actualizados desde el modal. Escape cierra solo
      el modal superior y restaura el foco al botón o a Seleccionar carpeta.
      Carpeta, Excel, análisis y estado conservan sus manejadores actuales.
- [x] Retirado solo el badge «IA no configurada» del Registro Retributivo;
      fecha, IA disponible, mensajes operativos de IA y chat conservados.
- [x] Matriz visual de componentes compartidos a 1440/1024/768/390 px en
      claro/oscuro: tablas 0/1/3/7/8/80, todas las columnas, alturas variables,
      textos largos, ausencias y estados; PDF 0/1/3/4/50. Sin overflow de página,
      sin scroll vertical en tablas cortas ni recorte horizontal en el modal.
- [x] Teclado en tablas, salto al primer/último registro, foco contenido y
      retorno normal o a carpeta; modal dentro del Drawer comprobado en navegador
      y pruebas con movimiento normal y reducido. Consola sin errores ni avisos.
- [x] Fixtures sintéticas sin BD retiradas; ruta temporal devuelve 404.
      AppShell, sidebar, consultas, permisos, cálculos, rutas y validaciones intactos.
- [x] Suite completa durante la implementación: 834 correctas y 2 omitidas
      en 152 archivos, con dos workers y sin timeout de Excel COM. Tras los
      ajustes finales: 69 pruebas dirigidas correctas en 13 archivos, incluyendo
      la tabla de usuarios fuera del portal, FileUpload y el modal anidado.
- [x] Typecheck, build y formato dirigido de los 13 archivos de código
      correctos. Lint global ejecutado: oxlint sin errores y 7 avisos previos;
      permanece el formato pendiente previo en 396 archivos, sin fallos de
      formato en el código modificado. Diff y estado Git revisados sin fixtures.
- [ ] Comprobar datos y descargas reales en la VM con sesión Meta4/PeopleNet;
      las comprobaciones de presentación usan datos sintéticos.

## Portal: tablas compactas y subsecciones segmentadas - 2026-10-08

- [x] Tablas de hasta siete registros con altura natural, sin scroll interno
      ni espacio vacío; desde ocho, viewport virtualizado de 440 px. Ancho
      corregido para bordes y scrollbar solo cuando hace falta.
- [x] Cabeceras tenues, separadores ligeros, primera columna destacada y
      badges con tonos explícitos mediante metadatos serializables; valores,
      orden, resumen adaptable, Drawer y descargas conservados.
- [x] Navegación principal subrayada y subsecciones segmentadas con enlaces
      beUI. Menú «Más» de 320 px limitado a la ventana, etiquetas completas,
      página activa visible y Select móvil. Destinos duplicados conservados.
- [x] Surface con cabecera tenue en grupos de tareas con registros y fichas
      individuales, título único y filas continuas. Formularios, vacíos y
      motivos de bloqueo conservados. AppShell y sidebar sin cambios.
- [x] Matriz visual de 64 casos: 1440/1024/768/390 px, claro/oscuro,
      empleado/responsable y BASE/CYC/IBER/COLL. Tablas de 0/1/3/7/8/40 filas,
      textos largos, ausencias, badges, detalles y enlace de descarga, sin
      overflow de página ni scroll en tablas cortas. Fixtures sin BD retiradas
      y ruta temporal comprobada como 404 antes del build.
- [x] Teclado, foco contenido y retorno al cerrar el Drawer, etiquetas de
      «Más», recarga e historial revisados. Movimiento reducido cubierto
      por prueba dirigida. Consola de navegador sin errores ni avisos.
- [x] Pruebas dirigidas finales: 47 correctas en 9 archivos, incluidas
      lecturas simuladas de tareas y los nuevos casos de altura y navegación.
- [x] Typecheck y build correctos; formato dirigido correcto en los 15
      archivos de código modificados. `git diff --check` correcto y
      `git status --short` revisado, sin fixtures ni cambios ajenos.
- [x] Suite global con dos workers: 822 correctas, 2 omitidas y 1 timeout
      previo de 180 s en `hire/excel.test.ts` (fórmulas de moneda, archivo sin
      modificar). Las tres pruebas añadidas después pasan en la suite dirigida.
- [x] Lint global ejecutado: oxlint sin errores y 7 avisos existentes;
      permanece el fallo de formato global en 402 archivos ajenos al cambio.
- [ ] Comprobar datos y descargas reales en la VM con sesión Meta4/PeopleNet;
      esta revisión usa datos sintéticos y no se conecta a la BD.

## Portal: tablas y navegación con beUI - 2026-10-08

- [x] Cabecera compacta sin identidad repetida ni metadatos de origen,
      datos o variante; título, breadcrumbs, búsqueda y selector de perfil.
- [x] Tablas beUI en índices, consultas, directorio, equipo, unidades,
      tareas y correos. Resumen de 4/3/2 campos según el ancho del contenedor,
      Drawer con todos los campos y descargas independientes. Fichas de
      hasta seis campos con acceso al resto.
- [x] Formularios sin cards y avisos breves con «Ver detalles» cerrado;
      motivos de bloqueo visibles, validaciones y envío deshabilitado intactos.
- [x] Dos niveles de navegación con página activa visible y menú «Más»;
      Select beUI en móvil o sin espacio. Enlaces, teclado, selección por
      URL e historial conservados. Dock de Acciones centrado cuando cabe.
- [x] Iconos de Herramientas, Portal y submenú sin fondos, con tonos,
      selección y comportamiento originales. AppShell sin cambios.
- [x] Barra del organigrama dentro del marco, ayuda accesible y ficha móvil
      ocupando el marco sin controles de cámara. Geometría, gestos, expansión
      y estado en URL conservados.
- [x] Revisión con fixtures sintéticas y lecturas simuladas temporales a
      1440/1024/768/390 px, claro/oscuro, empleado/responsable y CYC/BASE.
      Sin overflow de página ni navegación cortada; detalle, foco, formularios
      bloqueados y navegación del organigrama revisados. Prueba temporal de
      movimiento reducido correcta. Vista y prueba temporales retiradas.
- [x] Pruebas dirigidas: 36 correctas en 8 archivos del portal y navegación.
- [x] `npm run typecheck`, `npm run build` y `git diff --check` correctos;
      formato dirigido correcto en los 25 archivos de código modificados.
      La referencia obsoleta de la vista temporal en `.next/dev/types` se
      regeneró antes de repetir typecheck/build correctamente.
- [x] Suite completa ejecutada, también con `--maxWorkers=2`: última ejecución
      con 814 correctas, 2 omitidas y 1 timeout de 180 s en `hire/excel.test.ts`
      (fórmulas de moneda, archivo sin modificar; Excel COM ya figuraba como
      pendiente). Las 36 pruebas dirigidas vuelven a pasar tras los ajustes finales.
- [x] Lint global ejecutado: oxlint sin errores y 7 avisos en archivos ajenos;
      falla el formato global previo. No se reformatean archivos ajenos al alcance.
- [ ] Revisión de datos y descargas reales en la VM con sesión Meta4/PeopleNet;
      esta tarea verifica presentación con datos sintéticos, sin conexión a BD.

## Rediseño visual de la interfaz - 2026-10-07

- [x] Fachada `system`: `IconChip` con tonos estáticos (`src/lib/theme/icon-tones.ts`,
      tokens `--tone-*` light/dark), `PageHeader` dentro del contenido (sin
      barra, con `toolbar`, `badge`, `leading` y trigger solo en móvil),
      `SidebarToggle` (con icono visible), `DetailHeader`, `Section`,
      `PropertyList` y `StatTile`.
- [x] Sidebar: fila de cabecera con sociedad, Buscar y plegar; Inicio y Nuevo
      chat; Herramientas como sección siempre visible; Portal plegable con
      chips de color; Favoritos solo si hay; «Sin chats» vacío.
- [x] Inicio centrado, workspaces de módulo con patrón de detalle, chat
      (bienvenida con isotipo y recomendaciones en lista), Ajustes en filas y
      `PropertyList`, Portal (cabecera con persona, pastilla de datos,
      secciones), Usuarios, Alta, Consultar nómina y Registro Retributivo
      (cabecera común e importes en `StatTile`). Sin cambios de rutas ni
      lógica.
- [x] Revisión en navegador local (modo debug) a 1440 px y 390 px: sin
      overflow horizontal y un único trigger visible en Inicio, Usuarios,
      Portal, Ajustes y Registro Retributivo; tema claro y oscuro.
- [ ] Revisar visualmente con sesión Meta4 real (persona del portal,
      listado de usuarios y nómina con datos) y a 768/1024 px.

## DPAPI y arranque en desarrollo - 2026-10-07

- [x] DPAPI se inicializa una vez por proceso (`globalThis`) y deja de
      fallar con `Duplicate type name 'DATA_BLOB'` en rutas del portal.
- [x] Tailwind excluye `clon_portal`, `fuentes`, `docs` y `manuales`; dev y
      build con Turbopack dejan de bloquearse en PostCSS.
- [ ] Revisar las pruebas de Excel COM y backups, bloqueadas en este equipo
      por procesos Excel que no terminan.

## Portal: organigrama interactivo en salvadev - 2026-10-06

- [x] Selector de unidades conservado; lienzo de tarjetas HTML y conectores SVG
      con distribución pura probada, varias ramas y niveles sin solapamientos,
      ciclos ni duplicados. Despliegue independiente de la ficha pública.
- [x] Cámara con arrastre del fondo, zoom anclado al puntero entre 20–200%,
      gestos con dos dedos, flechas, porcentaje, centrado y ajuste del gráfico.
      Modal `viewport` conserva equipos, cámara y panel; Escape, foco contenido
      y retorno al disparador. Ficha lateral y área completa en móvil.
- [x] Lecturas autenticadas de equipo y ficha pública con sociedad e identidad
      del servidor, `COMPUTA = '1'`, SELECT parametrizadas y no-store. Carga,
      vacío y reintento; lecturas reutilizadas durante la visita y cancelación
      de respuestas tardías al cambiar raíz o contexto.
- [x] `equipos` separado de `ramas` en URL; recarga e historial restauran solo
      ramas alcanzables. Contracción conserva expansiones anteriores; nueva
      raíz inicia su equipo directo. Subir y volver conservan el selector.
- [x] Navegador local con datos sintéticos: arrastre, rueda, cuatro niveles,
      ficha, ventana ampliada, Escape, foco, recarga, atrás/adelante y tamaños
      de escritorio, tablet y móvil sin overflow de página. Gestos táctiles,
      errores, vacío, ciclos, autenticación y contexto cubiertos con pruebas.
      La vista temporal se retiró antes del build.
- [x] Diseño, documentación y `portal:docs` actualizados (192 pantallas).
      Suite completa: 803 correctas y 2 omitidas en 148 archivos, con cuatro
      workers. Revisión final dirigida: 31 pruebas correctas en 6 archivos.
      Typecheck y build correctos; oxlint y formato del código cambiado pasan.
      Lint global: 7 avisos previos y 402 archivos con formato pendiente.
      Diff revisado y comprobaciones Git sin errores.
- [ ] Verificar lecturas y fotografías reales en la VM (P08). PeopleNet no
      está configurado aquí; no se comprobó un cambio de sociedad con sesión
      Meta4 viva ni gestos en un dispositivo táctil físico.

## Portal: entrada y organigrama visual en salvadev - 2026-10-06

- [x] Retiradas las dos páginas de Aplicaciones Internas del registro, Inicio
      y búsqueda. Se conserva la sección, que abre Organigrama en todas las
      variantes; ambas URLs antiguas redirigen antes del 404. Retirada la
      excepción `showInPrimaryNav`.
- [x] Árbol de unidades y gráfico de persona/equipo directo en la misma ruta
      con `persona`. Subir, abrir otro equipo y volver conservan filtro y ramas
      en URL. Quién es Quién mantiene sus fichas.
- [x] SELECT parametrizadas de ORO por sociedad del servidor y `COMPUTA = '1'`;
      asignaciones consolidadas, responsables ambiguos, ausencias y
      autorreferencias cubiertos. API de fotos autenticada, contrato físico
      comprobado antes de leer, PNG/JPEG y BLOB Meta4, sin caché ni ficheros.
      Avatar con iniciales ante ausencia o error y recarga al cambiar de sociedad.
- [x] Revisión en navegador local: redirecciones, búsqueda, responsable,
      navegación del gráfico, filtro, expansión, recarga, historial, teclado,
      sidebar/Sheet y tamaños 1440/1024/390 px sin overflow de página. Gráfico
      centrado en la persona al abrir y redimensionar. Vista sintética temporal
      retirada antes de compilar; no se añadieron datos de prueba al producto.
- [x] Documentación y `portal:docs` regenerados (192 pantallas). Typecheck y
      build correctos. Lint global ejecutado: 7 avisos y 404 archivos previos
      con formato pendiente; oxlint y formato del código cambiado pasan.
- [x] Suite completa: 787 correctas y 2 omitidas en 145 archivos, con
      `npm test -- --maxWorkers=4`. Primera ejecución: 784 correctas,
      2 omitidas y 2 timeouts en Registro Retributivo/launchpad; ambas pruebas
      pasan dirigidas y en la repetición completa. Navegación final: 18 pruebas
      correctas en 3 archivos. Diff revisado y comprobación Git sin errores.
- [ ] Verificar jerarquías y fotografías reales en la VM, incluida su
      correspondencia de claves y almacenamiento físico (P08). PeopleNet no
      está configurado aquí. Variantes y cambio de sociedad se prueban con
      contextos sintéticos; no se comprobó un cambio con sesión Meta4 viva.

## Portal: ajuste de pestañas en salvadev - 2026-10-06

- [x] `showInPrimaryNav` opcional, visible por defecto. Solo Aplicaciones
      Internas oculta su pestaña; conserva página, URL, búsqueda y entrada desde
      sidebar, sin seleccionar otra pestaña en esa página.
- [x] Navegación principal subrayada en `PortalShell`; subtabs pill en
      `FeatureHeader`, después del título y descripción y antes de los metadatos.
      Ambos perfiles muestran subtabs solo si hay varias páginas disponibles.
- [x] Enlaces reales, selección por ruta, foco visible y teclado en ambas
      variantes de `SectionNav`. Pruebas dirigidas: 17 correctas en 3 archivos;
      variantes CYC/BASE comprobadas con contexto sintético.
- [x] Revisión local en modo desarrollo: empleado y responsable, acceso directo,
      recarga, atrás/adelante, búsqueda, sidebar y tamaños 1440, 1024 y 390 px.
      Scroll de pestañas contenido y sin overflow horizontal de la página.
      No se ha comprobado una sesión Meta4 viva ni cambio real de sociedad.
- [x] Documentación de navegación y diseño actualizada; `npm run portal:docs`
      regenerado con 194 pantallas. `typecheck`, `build` y `git diff --check`
      correctos; `git status --short` revisado. Suite completa: 758 pruebas
      correctas y 2 omitidas (138 archivos).
- [x] Lint global ejecutado: mantiene 7 avisos y formato pendiente en 406
      archivos previos. Oxlint y formato dirigidos al código y documentación
      de navegación del cambio pasan; se conserva el formato histórico de specs.
- [x] Registrados los avisos observados en desarrollo: el aviso previo de
      actualización durante render en la búsqueda y un aviso de hidratación al
      encadenar recarga/historial en la prueba. La repetición secuencial en ambos
      perfiles mantiene URL, título y selección coherentes.

## Portal: organización del original en salvadev - 2026-10-06

- [x] Registro único con sección, grupo, página, ruta, pantalla y destino
      original. Empleado sigue las trece capturas; responsable sigue el menú
      español y el mapa de la copia local. Sin favoritos del portal.
- [x] Sidebar por perfil con Inicio y seis secciones; pestañas de apartados y
      subpáginas, breadcrumbs, Inicio y búsqueda derivados del registro.
      La raíz de sección resuelve en servidor la primera página disponible
      para la variante. Se conservan las URLs anteriores y los accesos contextuales.
- [x] Separados datos profesionales, consulta/modificación/alta bancaria,
      modalidades de beneficios, carrera, evaluación, formación y validaciones
      del responsable. Los modos y accesos dinámicos distintos conservan rutas
      propias; no se sustituye una función pendiente por otra consulta.
- [x] Formularios reconstruidos desde las fuentes conocidas: contraseña,
      cuenta en otro formato, beneficios y preferencias. Validación local y
      envío deshabilitado. Sociedad, identidad y equipo siguen en servidor;
      ninguna escritura ERP ni cambio al chat.
- [x] `npm run portal:docs`: 194 pantallas registradas; mapa de navegación,
      estado, dependencias y auditoría regenerados. La ficha de navegación
      explica los destinos dinámicos y contratos que aún faltan.
- [x] Pruebas del portal y sidebar: 24 archivos, 102 pruebas correctas.
      Cubren entradas originales, rutas, parámetros, perfiles, selección,
      variantes, filtros, formularios y cambio de sociedad con contexto sintético.
- [x] Suite completa ejecutada: último pase con 753 pruebas correctas, 2
      omitidas y un timeout de 5 s en la exportación de backups. El archivo de
      backups pasa 6/6 al repetirlo solo; también pasó en el primer pase completo.
      Excel COM pasa en ambos pases. Suite sin Excel COM: 137 archivos y 744
      pruebas correctas, 2 omitidas. La expectativa antigua de referencias de
      vacaciones del primer pase se actualizó a su página separada y pasa.
- [x] Navegador local en modo desarrollo: empleado/responsable, enlaces directos,
      recarga, atrás/adelante, búsqueda, teclado, sidebar expandida/colapsada,
      Sheet móvil y ancho de página en escritorio, tablet y móvil. Corregido
      el desbordamiento de textos de catálogos pendientes en tablet.
- [x] `npm run typecheck`, `npm run build` y `git diff --check` correctos.
      Oxlint dirigido al cambio sin avisos. Lint global ejecutado: formato
      pendiente en archivos ajenos al cambio y siete avisos previos.
      Formato dirigido del código y docs del cambio correcto; se conserva el
      formato histórico de todo/changelog para evitar modificaciones ajenas.
- [ ] Comprobar datos y descargas reales con sesión Meta4, incluida la
      sociedad activa: la sesión local de desarrollo no dispone de identidad ERP.
- [ ] Dossiers antiguo/nuevo, documentos a tramitar, RRHH, evaluación nueva,
      continua y accesos GTA dinámicos requieren SCO_MENU o sistemas externos
      (P01/P06). Cuestionarios y catálogos generados por Meta4 conservan su
      dependencia concreta, sin inventar preguntas, opciones ni resultados.
- [ ] Aviso observado al abrir el buscador: actualización de
      AppCommandPaletteProvider durante el render de CommandPalette. El
      callback de apertura compartido ya existía; la búsqueda y navegación
      funcionan. No se amplía este cambio a la implementación común del buscador.

## Portal: lecturas pendientes conectadas a PeopleNet (solo lectura) - 2026-10-05

- [x] Cabecera del portal con acentos: `profileField` decodifica las entidades
      XML del perfil («Gonz&#xE1;lez» → «González», «&amp;» → «&»).
- [x] `scripts/portal/resolver-tablas.ts` resuelve del diccionario Meta4
      (`M4RCH_*`/`M4RDC_*`) la TI, la tabla física, la sentencia original
      (`M4RCH_SENTENCES3.APISQL`) y los conectores de 1.414 nodos de 116
      objetos → `docs/portal/implementacion/lecturas-sql.md`. Solo metadatos.
- [x] Lector genérico `sql` (`sqlConsult` + `registry/sql/*`): cada apartado
      declara su SELECT con alias = items; el servidor pone `@organization`,
      `@today` y la matrícula o el equipo. Tres alcances: `own`, `team`, `society`.
- [x] Conectadas 71/76 pantallas (antes 11) y 87/87 consultas (antes 5) de
      Mis datos, Retribución, Tiempo, Talento, Organización y Responsable.
- [x] Descarga de PDF guardados en PeopleNet (`GET /api/portal/documents/[kind]`):
      recibos (`M4SCO_HR_PAY_DOC1`), certificados (`M4CSP_CERT_DOC`) y
      proyecciones (`M4CSP_PROYEC_DOC`); se quita la cabecera `~BLOB` de Meta4.
- [x] Responsable abierto (`MANAGER_SCOPE_VERIFIED = true`) por decisión del
      usuario: `SNTC_AD_POPULATION` llega vacío por SOAP (`LOAD_PERSONS` no se
      ejecuta fuera del runtime), así que el equipo es la jerarquía de ORO
      (`ID_RESPONSABLE`, 10 niveles, `COMPUTA='1'`) con CTE recursivo en la base.
- [x] `npm run portal:verify -- consultas CYC 1498`: 82 consultas, 0 errores
      (solo recuentos). Validadas además con fichas que sí tienen los datos
      que faltan a jorge.salvador y con un responsable de 248 personas y 5 niveles.
- [x] Tests del portal: 21 archivos, 79 pruebas (registro, consultas, equipo,
      documentos, identidad, componentes). Typecheck correcto. Suite completa:
      134 archivos y 701 pruebas correctas, 36 omitidas; solo fallan 2 pruebas
      reales de Excel COM por tiempo agotado (ajenas al portal, ya fallaban antes).
      Build correcto (incluye `/api/portal/documents/[kind]`); `git diff --check` limpio.
- [ ] Pendiente de revisión visual en el navegador con «Entrar como
      jorge.salvador» (sin navegador disponible en esta sesión).
- [ ] Sin conexión posible solo con lectura: cambio de contraseña (escritura),
      Life events y Aplicaciones internas (sin objeto Meta4), Mi conocimiento
      (KnowNet externo) y Actividad (no existe ninguna tabla de actividades).
- [ ] Sin datos en CYC aunque la consulta funciona: vacaciones (saldos y
      peticiones), GTA (planificación, fichajes, festivos), préstamos,
      beneficios, peticiones de cambio `SSE_*`, revisión salarial (`M4HCO_CR_*`),
      movilidad, plan de carrera, entrevistas y publicaciones de RR. HH.

## Unificación de ramas en main - 2026-10-05

- [x] `davidev` y `salvadev` mergeadas en `main`; conflictos resueltos.
- [x] Portal adaptado a la API de nóminas de `salvadev` sin cambiar su
      comportamiento; descarga opcional en `PayrollReceiptRange`.
- [x] Typecheck y build correctos; backups pasan aislados.
- [ ] La prueba real de Excel COM agota tiempo en este equipo (también
      aislada y antes del merge); revisar Excel colgado.

## Correcciones y lecturas del portal - 2026-10-05

- [x] Directorio y organigrama agrupan por sociedad y matrícula antes de
      límites y contadores; conservan destinos distintos y claves estables.
      Búsquedas con respuestas obsoletas, rechazos y cambio de sociedad cubiertas.
- [x] Identidad lógica única con duplicados equivalentes y matrículas textuales;
      usuarios contradictorios y fallos de PeopleNet configurado bloquean los
      datos propios. Mi ficha rechaza fichas distintas sin elegir una.
- [x] Contratos SOAP regenerados desde Java y WSDD: RPC/encoded y wrapped/literal,
      argumentos ordenados, tipos, nulos, arrays y referencias Axis id/href.
      Se conserva el cliente autenticado. Tareas cargadas por grupo.
- [x] Lectores y resultados tipados por apartado: ficha, correos independientes,
      cuentas de cobro del contrato existente de nómina y estado civil ORO.
      Campos ausentes como «No informado»; estados vacío, dependencia y error.
- [x] Errores clasificados y diagnósticos saneados con operación, etapa y código;
      los fallos inesperados conservan su registro sin valores personales.
- [x] Inventario estático de las 76 pantallas y sus fuentes BASE/CYC/IBER/COLL,
      documentación regenerada e inventario por apartado. `portal:verify`
      comprueba columnas, duplicación agregada y metadatos WSDL sin emitir fichas.
- [x] Regresiones de identidad, aislamiento, duplicación, resultados parciales,
      búsqueda y SOAP con fixtures sintéticas. Navegador en modo debug: mi ficha
      a 375/800/1440 px y cuenta a 375 px sin overflow; envío ERP deshabilitado.
- [x] `npm run typecheck` y `npm run build` correctos. `npm run lint` ejecutado:
      mantiene siete avisos y 360 archivos con formato pendiente preexistentes.
      Los archivos del portal modificados pasan el formato dirigido.
- [x] `npm test -- --maxWorkers=4 --reporter=verbose`: 128 archivos,
      670 pruebas correctas y 2 omitidas; incluye Excel COM real. La primera
      ejecución se interrumpió sin resultado; la segunda terminó correctamente.
      `git diff --check` correcto y `git status --short` revisado en `davidev`.
- [ ] Prueba real en VM: seguir `docs/portal/implementacion/prueba-vm.md` y
      ejecutar `npm run portal:verify -- todo`; no ejecutado contra Meta4/PeopleNet
      aquí. Contrastar cuentas vigentes con la selección principal del original.
- [ ] Beneficiario, familia IRPF, grupo/nivel, direcciones, teléfonos y demás
      consultas sin tablas/filtros/reglas suficientes: dependencias documentadas;
      completar desde `portal:discover` y contratos publicados en la VM.
- [ ] Contrastar población con SSM. `MANAGER_SCOPE_VERIFIED` continúa en `false`;
      escrituras ERP del portal deshabilitadas. Datos aislados del chat y SQLite.

## Portal del empleado y del responsable en /portal - 2026-10-02

- [x] Registro tipado único (`src/lib/portal/registry`): 76 pantallas de
      empleado, responsable y transversales con ruta, fichas y JSP de origen,
      contrato de lectura, escrituras del original, variantes y búsqueda.
      `npm run portal:docs` genera `docs/portal/implementacion/estado.md` y
      `dependencias-servidor.md`.
- [x] Contexto en servidor: sociedad activa, variante `m4custom` homónima
      (P09 cerrada por el usuario), identidad con `clave_Self` estricto y
      verificación cruzada en `M4ORO_EMPLEADOS`; modo debug sin datos.
- [x] Lecturas reales: directorio «Quién es quién», ficha de persona,
      organigrama y mi ficha (`M4ORO_EMPLEADOS`, `STD_EMAIL`), mis recibos
      (servicio de nómina existente con la matrícula del servidor), tareas
      (`PGCO_ES_WS_VALIDATIONS`) y población del responsable
      (`SNTC_AD_POPULATION`), con contratos SOAP generados de las fuentes
      Java de `clon_portal` (`npm run portal:soap-catalog`, 9 servicios).
- [x] Resto de pantallas con formularios completos y validación del original;
      envío deshabilitado con método Meta4 y pendiente (P04). Lecturas sin
      contrato muestran objeto Meta4 y pendientes; nada se simula.
- [x] Shell `/portal` (cabecera, conmutador de perfil, `SectionNav`,
      breadcrumb), grupo «Portal» en la sidebar y modo «portal» de Ctrl+K.
      Revisado en navegador (modo debug) a 800 px y 375 px sin overflow
      horizontal; ajustada la cabecera móvil y el foco al primer error.
- [x] Scripts para la VM: `npm run portal:discover` (diccionario Meta4 →
      `data/portal-discovery/`) y `npm run portal:verify -- [todo|sql|soap]`
      (columnas, recuentos por sociedad y WSDL; sin valores personales).
      Probados aquí solo hasta el error de configuración: esta máquina no
      tiene `PEOPLENET_DB_*`.
- [x] AGENTS.md, DESIGN.md y README actualizados.
- [x] Verificación: `npm run typecheck`, `npm test` (120 archivos; 635 correctas y
      2 omitidas), `npm run build`, `git diff --check` y `git status --short`
      correctos. `npm run lint` mantiene los siete avisos y archivos con
      formato pendiente previos (360); los archivos nuevos y los modificados
      que antes pasaban, formateados y sin avisos.
- [ ] Ejecutar `npm run portal:discover` en la VM y devolver la salida para
      cerrar las consultas SQL por dominio (datos, tiempo, retribución,
      talento, responsable).
- [ ] Ejecutar `npm run portal:verify` en la VM: disponibilidad real de los
      servicios SOAP usados (lecturas SOAP marcadas «por verificar»).
- [ ] Contrastar la población `SNTC_AD_POPULATION` con el SSM real; solo
      entonces `MANAGER_SCOPE_VERIFIED = true`.
- [ ] Escrituras del portal (P04) y documentos/blobs (P08): requieren servicio
      publicado y aprobación expresa; AGENTS.md no las autoriza.

## Copia completa del portal en Git - 2026-10-02

- [x] Incorporada `clon_portal/` íntegra por petición expresa del usuario,
      incluida la publicación de sus fotografías en el repositorio público.
      Sin modificar, mover ni renombrar originales; se conserva `davidev`.
- [x] Comparados los 33.518 archivos y 528.948.252 bytes de la carpeta con
      el índice Git: ninguna omisión ni diferencia de contenido. Git conserva
      bytes y espacios originales con `.gitattributes`; rutas largas habilitadas
      en este checkout y documentadas para Windows.
- [x] Referencia excluida de TypeScript, oxlint y oxfmt; README e índices de
      `docs/portal` actualizados para consultar los originales versionados.
- [x] Typecheck, tests (109 archivos; 603 correctas y 2 omitidas), build y
      `git diff --check` correctos. `git status --short` revisado. Lint mantiene
      los siete avisos y 362 archivos con formato pendiente preexistentes;
      formato dirigido de los archivos modificados que antes pasaban, correcto.

## Especificación del portal para clonación - 2026-10-02

- [x] Entrada única `docs/portal/README.md`, orden de lectura y plantilla de
      implementación para `/portal`, empleado/responsable y CYC/IBER/COLL.
- [x] Guías funcionales, fichas por ruta/variante, campos, controles, contratos,
      validaciones visibles, dependencias, hashes y literales españoles.
- [x] Inventario de fuentes, duplicados comprobados y otras generaciones;
      manuales con páginas físicas y límites de exposición/reglas del servidor.
- [x] Integración documentada con sesión, sociedad server-side, componentes
      existentes y servicios reutilizables sin ampliar permisos/escrituras ERP.
- [x] Verificación: 1.114 fichas técnicas, 40 diccionarios españoles y guías
      por dominio; 37.218 enlaces locales comprobados, sin enlaces/anclas
      inválidos ni fuentes funcionales sin evidencia. SHA-256 de los 2.090
      originales funcionales conservado. Otras generaciones con límites P07.
- [x] `npm run typecheck`, `npm test` (109 archivos; 603 correctas, 2 omitidas),
      `npm run build`, `git diff --check` y `git status --short` ejecutados.
      Formato dirigido de `docs/portal` correcto. `npm run lint` falla por
      los 362 archivos con formato pendiente y siete avisos previos; los
      problemas de formato de todo/changelog también existen en HEAD.
- [ ] Implementación del portal en tareas posteriores; confirmar publicación,
      NAE/sociedad, empleado propio, alcance responsable y contratos reales
      P01–P09 por funcionalidad antes de activar operaciones.

## Alta de personas: Proyecto vacío, validaciones y rechazos controlados - 2026-09-30

- [x] Diagnóstico del alta de las 15:34 y su log: «Proyecto» vacío en
      «Histórico Centro de Costo». CZ6 recibía `000000`; X1/X3 usan el valor
      de lista `000000|000000` y el importador toma la parte tras `|`. «Núm
      periodo» es la consecuencia de la anulación.
- [x] Decisión del usuario: CZ siempre `000000|000000`; Proyecto de solo
      lectura, fuera del payload, de la validación y de los catálogos
      (`costCenter` retirado). La SELECT aportada es la misma tabla sin proyecto.
- [x] Copia Excel: IM (`CSP_FUSION_ID`) se limpia; IB/IC/IE/ID/HZ/IA/IF/II se
      derivan del IBAN (`ES` → partes CCC) o de «Otro formato» (DC calculado).
- [x] Validación por campo compartida cliente/servidor
      (`collectHirePersonIssues`): todos los problemas a la vez, errores bajo
      cada campo, contador por pestaña y resumen; NIF/NIE por tipo de
      documento, teléfonos, CP-provincia, NUSS, fechas frente al alta, menores,
      rangos numéricos, pares reducción/motivo y sustitución, Modelo/Semana
      condicional, IBAN con DC nacional y longitudes. Reglas deducidas
      marcadas ✱ en `docs/alta-obligatorios-y-diagnostico.md`.
- [x] Rechazos del importador: se lee `<fichero>_log_<fecha>.xls` junto al
      fichero y se devuelve `META4_HIRE_IMPORT_REJECTED` con el mensaje por
      persona; el servidor solo registra recuentos. Lector probado con el log
      real adjunto (Persona 1 rechazada) mediante un test temporal eliminado.
- [x] Tests: nuevos de validación (7), banco (3), lector del log (3) y servicio
      (rechazo por log); actualizados contrato, instrucciones, Excel COM y
      formulario. `npm test`: 109 archivos, 603 pruebas correctas y 2 omitidas.
- [x] `npm run typecheck`, `npm run build` y `git diff --check` correctos.
      `npm run lint`: siete avisos previos de oxlint y formato pendiente en
      362 archivos; los archivos nuevos y los que estaban formateados pasan
      el chequeo dirigido.
- [ ] Confirmar con el diccionario PeopleNet (`M4RDC_FIELDS`) las reglas ✱,
      la ubicación real del log y el formato de CZ para otros centros.
- [ ] Revisión en navegador con sesión Meta4 y alta real por el usuario
      (no ejecutadas en esta sesión; sin SOAP real).

## Alta de personas: enlaces del importador Excel - 2026-09-30

- [x] Diagnóstico del generado, su log y los tres XLS de `fuentes/HIRE`:
      HN tenía modelo pero HN5 no lo vinculaba al importador; AL5 y GP5
      también estaban vacías. El periodo del log queda como consecuencia
      probable, sin añadir un periodo fijo ni ejecutar un alta SOAP real.
- [x] COM repara solo AL5, GP5 y HN5 en la copia; admite enlaces vacíos o
      corregidos y verifica AM5/GQ5/HO5/HP5 antes de editar. Rechaza plantillas
      incompatibles con el error existente. Sin cambios en SQL, validaciones,
      tipos públicos, instrucciones, HT/HU ni defaults de GV/GW e IJ/IK.
- [x] Metadata de nacimiento distingue el catálogo `STD_ID_GEO_DIV` del
      elemento `SCO_BIRTH_ID_GEO_DIV`. Department conserva ER y su alias antiguo.
      Contratos e instrucciones: 14 tests correctos; formulario: 27 correctos.
      Excel COM real: 10/10 correctos, con bindings reales, valores/vacíos,
      una y varias personas, modelo `001`/ordinal `02`, idempotencia y rechazo
      de cabeceras incompatibles; regresiones de monedas, fórmulas y estructura.
- [x] Informe `docs/alta-obligatorios-y-diagnostico.md`: 109 campos/grupos,
      requisitos actuales/documentados/condicionales, destinos, vacíos,
      recomendaciones y evidencias sin datos personales. Mapping actualizado.
- [x] Copia corregida del adjunto entregada en Downloads: comparación de
      418.991 celdas en 15 hojas; únicamente AL5/GP5/HN5 difieren. Valores,
      fórmulas, rangos combinados y nombres definidos conservados; originales
      intactos. Ningún XLS personal se añade al repositorio.
- [x] `npm run typecheck`, `npm run build` y `git diff --check` correctos;
      diff y `git status --short` revisados.
- [x] `npm test`: 107 archivos, 589 pruebas correctas y 2 omitidas, incluidas
      las 10 COM. El primer pase pasó 588 y falló solo la expectativa antigua
      del tooltip de nacimiento; corregida y superada en la repetición completa.
- [x] Fallos de verificación resueltos: la comparación inicial de idempotencia
      incluía IDs/orden de objetos BIFF que Excel regenera y agotó memoria al
      mostrar el diff; ahora compara contenidos y rangos combinados normalizados.
- [x] Fallos previos separados: lint mantiene siete avisos y diferencias de
      formato en 370 archivos. Los tests COM/contrato ampliados y el nuevo
      informe pasan el chequeo de formato dirigido; sin formateo global.

## Alta de personas: defaults de monedas opcionales - 2026-09-30

- [x] `payrollCurrency` y `accountCurrency` vacíos no generan ninguna edición
      en GV/GW e IJ/IK; con valor conservan la escritura literal existente.
      Sin cambios en `paymentCurrency` (HT/HU), SQL ni otros mappings.
- [x] Excel copia todas las filas desde la fila plantilla intacta antes de
      aplicar las ediciones, evitando heredar las monedas de la primera persona.
      Los demás opcionales conservan sus instrucciones `clear`.
- [x] Tests de instrucciones para las cuatro combinaciones de monedas,
      ausencia de ediciones, literales, HT/HU y otros opcionales vacíos.
      Tests dirigidos del writer y contratos: 3 archivos y 13 pruebas correctas.
- [x] Excel COM real: 5/5 pruebas correctas en la suite completa. Incluyen
      defaults del XLS, una y varias personas, fórmulas en una copia temporal,
      referencias relativas y sobrescritura independiente de cada moneda.
      Plantillas intactas y sin procesos nuevos de Excel pendientes; sin alta SOAP.
- [x] `npm run typecheck`, `npm test` (107 archivos, 583 pruebas correctas
      y 2 omitidas), `npm run build` y `git diff --check` correctos;
      `git status --short` y diff revisados.
- [x] `npm run lint` ejecutado: siete avisos anteriores y fallo global de
      formato en 370 archivos. El test COM ampliado pasa el chequeo dirigido;
      `excel.ts` y `excel-files.test.ts` ya presentan diferencias de formato
      en `HEAD`. Sin formateo global ni cambios de dependencias.

## Alta de personas: rendimiento del formulario - 2026-09-29

- [x] Diagnóstico: cada pulsación rehacía todo el formulario y todas las
      opciones de todos los comboboxes visibles (callbacks inline rompían
      cualquier memo); cada combobox montaba y registraba su catálogo completo
      en el panel oculto aunque no se abriera, con registro O(N²) por copia de
      `Map`; la página relanzaba las 45 consultas de catálogos en cada visita.
- [x] `CatalogCombobox` memoizado con props estables (acciones del draft
      ligadas a la persona expandida, `useCallback`, `displayId` y `search`
      estables, selección geográfica leyendo el draft por ref). Hasta la primera
      apertura solo se monta la opción elegida (da nombre al campo); después la
      lista completa queda montada.
- [x] Registro de items del Combobox con registro mutable + versión: O(N).
- [x] Catálogos del formulario reutilizados 5 minutos por sociedad, con carga
      concurrente compartida y sin guardar fallos. El lanzamiento sigue
      recargándolos para validar.
- [x] Medido con un benchmark temporal (jsdom, 200 opciones por catálogo,
      eliminado): montaje 2917 → 820 ms, cambio de pestaña ~2,9 s → ~0,2 s,
      pulsación 576 → ~50 ms. Con 1500 opciones antes no terminaba en 10 min;
      ahora monta en 435 ms y la primera apertura de un combobox tarda ~2,9 s.
- [x] Tests afectados: 8 archivos y 70 pruebas correctas, incluidas dos nuevas
      de la caché. Typecheck y build correctos, `git diff --check` limpio.
      Suite completa: 105 archivos correctos, 1 omitido y 1 fallo en la prueba
      real de Excel COM de `excel.test.ts` (tiempo agotado a 180 s; el writer
      no se ha tocado).
- [x] Sin cambios en mappings, validaciones, SQL, APIs ni UI visible.

## Alta de personas: población de prueba buscada bajo demanda - 2026-09-29

- [x] El helper de desarrollo consulta `/api/hire/places?q=Madrid` y elige
      el primer resultado compatible, sin depender de poblaciones precargadas
      ni del orden de provincias. Conserva el ID geográfico completo y el
      nombre; Provincia, Comunidad y País siguen derivados con `geoAncestor`.
- [x] Búsqueda, lectura de respuesta y selección aisladas en el helper;
      constructor puro y validadores existentes intactos. El control espera
      el draft completo, conserva la cancelación y solo actualiza la persona
      activa. Fallos, respuestas inválidas o vacías muestran el mensaje de
      población compatible y conservan los datos del formulario.
- [x] Tests afectados: 3 archivos y 41 pruebas correctas. Cubiertos catálogo
      de poblaciones vacío, Barcelona como primera provincia, IDs alternativos,
      geografía derivada, errores HTTP/API/red/JSON, resultados vacíos,
      aislamiento entre personas, cancelación, producción y ausencia de alta.
      Búsqueda y SOAP simulados; sin alta real.
- [x] Typecheck y build correctos. Suite completa: 107 archivos,
      575 pruebas correctas y 2 omitidas, sin fallos. Lint mantiene siete
      avisos previos y falla por formato en 367 archivos; los tres archivos
      de desarrollo pasan el chequeo dirigido de formato.
- [x] Cambios limitados al helper, control, tests y seguimiento; sin cambios
      en APIs, SQL, mappings, validaciones ni comportamiento de producción.

## Alta de personas: datos de prueba en desarrollo - 2026-09-29

- [x] Bloque separado «Desarrollo» con «Rellenar datos de prueba», visible
      solo con `NODE_ENV !== "production"`. Componente y helper propios en
      `hire-form`; una inserción condicional en el formulario. Solo sustituye
      la persona expandida y conserva su ID, sin ejecutar la acción de alta.
- [x] Identidad, documento, email, dirección e IBAN ficticios. Obligatorios
      seleccionados desde el registro y los catálogos cargados; contrato como
      par legal/interno, Puesto preferido y Posición con 40 horas como alternativa.
      Opcionales innecesarios vacíos, jornada completa y S.S. sin asignar.
- [x] Población elegida/cargada reutilizada si es compatible; en su ausencia,
      búsqueda por el nombre de una provincia coherente en `/api/hire/places`.
      Resultado validado con la proyección y los validadores existentes antes
      de actualizar. Fallos conservan el draft; la búsqueda se cancela al
      cambiar de persona o desactivar el control durante la confirmación/envío.
- [x] Tests afectados: 3 archivos y 32 pruebas correctas. Incluyen catálogo
      con IDs alternativos, geografía y contrato válidos, fallback a Posición,
      ausencia en producción, aislamiento entre personas, fallo y cancelación.
      SOAP y búsqueda simulados; sin alta real.
- [x] Verificación secuencial: tests afectados, typecheck, build, lint,
      suite completa, `git diff --check` y estado Git. Suite: 107 archivos,
      566 pruebas correctas y 2 omitidas, sin fallos. Typecheck, build y diff
      correctos. Lint conserva siete avisos previos y falla por formato en
      367 archivos. Los tres archivos nuevos pasan el chequeo dirigido de formato.
- [x] Diff revisado: sin cambios en validaciones, mappings, SQL, SOAP,
      dependencias ni configuración de producción.

## Alta de personas: catálogos únicos e inicialización del acento - 2026-09-28

- [x] Helper privado compartido que deduplica opciones por el ID normalizado,
      conserva la primera opción completa y mantiene el orden de PeopleNet.
      Aplicado a catálogos genéricos, comunidades, modelos/semanas y contratos;
      Department y búsqueda/carga de poblaciones usan la conversión genérica.
      Las claves compuestas completas y los valores reales se conservan.
- [x] `AccentInitScript` en el head del layout, siguiendo la guía instalada
      de Next 16.3: script síncrono durante SSR, `text/plain` en el cliente y
      `suppressHydrationWarning`. `useLayoutEffect` reaplica solo preferencias
      válidas antes de pintar tras remontajes. `ACCENT_INIT_SCRIPT` intacto.
- [x] Regresiones con Department 1001 numérico/texto/espacios, otros catálogos,
      claves compuestas y poblaciones. Tests del acento con el React de Next:
      parseo, hidratación y remontaje en Strict Mode sin warnings, incluyendo
      preferencia válida, ausente, inválida y almacenamiento inaccesible.
      Tests afectados: 3 archivos y 18 pruebas correctas.
- [x] Verificación secuencial ejecutada: suite completa, typecheck, build,
      lint, `git diff --check` y estado Git. Suite: 106 archivos y 557 pruebas
      correctas, 2 omitidas y ningún fallo; incluidas las 3/3 pruebas reales
      de Excel COM. Typecheck, build y diff correctos. Lint conserva siete
      avisos previos y falla por formato en 367 archivos.
- [x] Revisado el alcance final: sin cambios en SQL, mappings Excel, payload,
      validación, writer, controles del alta ni dependencias. El formateo
      accidental quedó completamente revertido fuera de esta corrección.

## Alta de personas: tests desactualizados corregidos - 2026-09-28

- [x] Corregida la expectativa antigua que excluía CZ: Proyecto escribe
      `SSP_ID_CENT_COSTO` exclusivamente en CZ. Las instrucciones de ambas
      personas comprueban el texto literal `000000` y la ausencia de CY;
      se conserva la prueba real de Excel que verifica CY en la plantilla.
- [x] Fixture de la acción actualizado con `hireExtraFixture`, Puesto
      `RDCI`, `positionChoice: "job"` y Proyecto `000000`; comprobado con
      `satisfies HirePerson`. Conservados los mocks y tests de privacidad
      y rechazo de entradas inválidas. Sin cambios de producción.
- [x] Tests afectados ejecutados: 3 archivos y 9 pruebas correctas.
- [x] Suite completa: 105 archivos y 546 pruebas correctas, 2 omitidas y
      ningún fallo. Incluidas las 3/3 pruebas reales de Excel COM.
      Typecheck, build y `git diff --check` correctos; estado Git revisado.
- [x] La primera suite agotó el límite de 5 segundos en un test de backups
      y el siguiente encontró su bloqueo ocupado. Los 6 tests de backups
      pasaron aislados y `npm test` completo pasó al repetir, sin cambiar
      archivos de backups ni límites de tiempo.
- [x] Lint ejecutado: siete avisos previos de oxlint; `oxfmt --check`
      sigue fallando por formato en 368 archivos. Sin formateo global.

## Alta de personas: retirada de cuatro campos sin mapping - 2026-09-28

- [x] Eliminados Fax, FIC Específico, Ordinal banco persona y BIC de la UI,
      el borrador, los tipos derivados, la metadata y los tests asociados.
      Retirados el botón de búsqueda del ordinal y sus imports exclusivos.
- [x] Inventario e informe: 109 campos, 103 integrados, 0 sin confirmar y
      6 controles auxiliares intactos. Se conservan los 38 requisitos PeopleNet,
      las ramas y todos los SQL, mappings, payload y validación funcionales.
- [x] Fixtures sin claves eliminadas; test de accesibilidad del checkbox
      conservado con Mujer mater. 24 meses y tooltip `SSP_MUJER_24`.
- [x] Ejecutados `npm run lint`, `npm run typecheck`, `npm test`,
      `npm run build`, `git diff --check` y `git status --short`.
      Typecheck, build y diff correctos. Suite: 544 pruebas correctas,
      2 omitidas y los 2 fallos previos de Proyecto/CZ y del fixture sin
      Puesto/Posición; conservados fuera del alcance de esta eliminación.
      Excel COM: 3/3 pruebas reales correctas para una y varias personas.
      Lint: siete avisos previos de oxlint y problemas de formato en
      368 archivos. Sin formateo global ni cambios a SQL o mappings.

## Alta de personas: cuatro mappings confirmados por el usuario - 2026-09-28

- [x] Comunidad de nacimiento (`STD_ID_GEO_DIV` → AL), Department
      (`CSP_ID_DEPARTMENT` → ER), Fecha Extras (`SSP_FEC_EXTRAS` → GP) y
      Modelo/Semana (`SCO_ID_REF_MOD` → HN, `SCO_OR_REF_MOD` → HP) conectados
      desde la UI y el draft hasta el payload, la validación y Excel.
- [x] Los tres SELECT se conservan literalmente; adaptadores tipados para
      filas sin alias. Fecha Extras no consulta un catálogo. Department
      obligatorio, los otros tres opcionales. Semana asociada solo informativa.
- [x] Rótulos y tooltips confirmados; informe actualizado a 103 integrados,
      4 sin confirmar y 6 controles solo UI. Las cuatro confirmaciones del
      usuario prevalecen sobre las cabeceras antiguas; estos campos no
      escriben AM/GQ/HO.
- [x] Excel COM: 3/3 pruebas correctas, con una persona, varias personas,
      valores opcionales vacíos y comparación de entradas que solo difieren
      en estos cuatro campos. SELECT simuladas en tests; sin alta SOAP real.
- [x] Verificación secuencial ejecutada: `npm run lint`, `npm run typecheck`,
      `npm test`, `npm run build`, `git diff --check`, `git status --short`.
      Typecheck, build y diff correctos. Suite: 544 correctas, 2 omitidas y
      2 fallos previos fuera de estos cuatro campos: la aserción de CZ en
      `hire/mapping.test.ts` y el fixture sin Puesto/Posición en
      `actions/meta4-hire.test.ts`. Se conservan sin ampliar la tarea.
      Lint: siete avisos previos de oxlint y fallo de formato preexistente en
      213 archivos; sin avisos nuevos. Diff revisado y cambios limitados a
      los cuatro campos, sus tests y documentación.

## Consultar una nómina: vista del recibo - 2026-09-25

- [x] Ruta `/tools/payroll/receipt` y acción `payroll.consult` implementada en
      el registro; `/tools/payroll` pasa a página propia del módulo.
- [x] Parámetros como la ventana Meta4 «Ejecución del recibo de nómina»:
      matrícula, periodo, tipo de pagas (actual, retroactivas, normal +
      retroactivas) y moneda de proceso (de cálculo u otra con ID).
- [x] Modelo tipado `PayrollReceipt` y `PayrollReceiptView` con la estructura
      del PDF (cabecera, conceptos, informativos, bases, acumulados, totales y
      banco) y tests de vista y formulario.
- [x] `npm run typecheck` y `npm run build` correctos. `npm test`: la primera
      pasada dio 1 fallo aislado fuera de nómina (no identificado en la salida
      recortada); la segunda, 99 archivos y 479 pruebas correctas y 36
      omitidas. `oxlint` sin avisos nuevos (7 anteriores); los archivos nuevos
      pasan `oxfmt`, el resto del repositorio mantiene su formato previo.
      `git diff --check` correcto.
- [x] Paga actual conectada a PeopleNet (solo `SELECT` parametrizadas, sociedad
      del contexto operativo): `getPayrollReceiptAction` +
      `src/lib/peoplenet/payroll-receipt.ts`. El periodo es una paga de
      `M4SCO_HT_PAYS` (hay meses con varias pagas), no un mes.
- [x] Recibo de la matrícula 1013, abril 2026 (CYC), idéntico al PDF de Meta4
      línea a línea, con totales, bases, acumulados y banco, ejecutando el
      servicio real contra PeopleNet.
- [x] Las líneas salen de la plantilla RECIBO de Meta4 de la sociedad
      (`M4SCO_ROWS` + `M4SCO_ROW_COL_DEF` + `M4RCH_PICOMPONENTS`, items →
      columnas con `M4RCH_ITEMS`/`M4RDC_FIELDS`), en
      `payroll-receipt-template.ts`, con caché de 15 min por sociedad. Solo 7
      items `CYC_*_INFO` que calcula el report llevan equivalencia fija.
- [x] Cobertura medida con el servicio real (abril 2026, recibos que cuadran
      al céntimo con los totales de Meta4): CYC 580/587, IBER 74/112,
      COLL 12/21 (antes, con la lista fija, CYC 68/587).
- [x] Recibo con aspecto de nómina (casillas y filetes como el PDF de Meta4)
      y consulta por rango de pagas («Desde»/«Hasta», máximo 24) con una
      nómina a la vista, pestañas por paga y anterior/siguiente. Tests de
      vista, formulario y rango; servicio de rango probado contra PeopleNet.

- [x] Descarga en PDF o Excel de la nómina visible o de todas las del rango
      (`POST /api/payroll/receipts/export`, `pdf-lib` + `exceljs`). El servidor
      regenera los recibos desde PeopleNet; revisado visualmente el PDF real de
      la 1013 (actual y retroactivos).

- [x] Filtro del calendario de pagas: Todas · Mensuales · Revisiones e
      incrementos · Retribución variable · Otras, con contador. Clasificación en
      `src/lib/payroll/pay-category.ts`: `SCO_ID_PAY_TYPE` 2 es variable; el
      resto por nombre (mensual = solo el nombre del mes), comprobado con las
      332 pagas de CYC, IBER y COLL. El rango solo consulta las del grupo.
      Commit propio para poder revertirlo si no convence.

### Pendiente para la próxima sesión (por prioridad)

- [x] **Pagas retroactivas y paga normal + retroactivas**, con las `SELECT`
      de Meta4: mismas consultas con `SCO_DT_ALLOC <> fecha de pago`
      (retroactivas) o sin filtro de imputación (normal + retroactivas). Un
      recibo por alta que suma los meses imputados; las líneas que juntan
      varios meses van sin unidades ni precio y los retroactivos sin banco,
      como el PDF. 1013 en 2026-04-25 idéntico al PDF de retroactivos;
      abril 2026 CYC: 299/300 recibos cuadran en ambos modos.
- [ ] Normal + retroactivas: el banco agrupa por cuenta las órdenes de todas
      las imputaciones (1013: 4.505,61 = líquido). Sin PDF de referencia de
      este modo; confirmarlo.
- [ ] **Recibos que no cuadran** (muestran «Recibo incompleto» con la
      diferencia; abril 2026: CYC 7/587, IBER 38/112, COLL 9/21). Pedir PDF de
      referencia al usuario: - CYC con baja maternidad/IT (p. ej. 1236, 1158, 1223, 1247, 1264,
      1378, 1536): Meta4 pinta «Prestación Teórica Maternidad» y similares
      en devengos sin sumarlas a `SSP_TOTAL_DEVENGOS`. Decidir si van como
      informativas o con otro tratamiento. - IBER Portugal (p. ej. 10377): la línea «Desconto Seguro de Saúde»
      (`CSP_PT_DESC_SEG_SAUDE`) supera en 13-22 € al retenido de Meta4. - COLL (p. ej. 0001, 0012, 0018): diferencias parecidas. - Items del report sin columna en BD ni equivalencia:
      `CYC_SEG_VIDA_GLOBAL_MES_INFO`, `CYC_LOTE_NAVIDAD_INFO`,
      `CYC_PRESTAMO_ESPECIE_INFO`. Añadir a `PRINT_ITEM_COLUMNS` en
      `payroll-receipt-template.ts` solo tras comprobarlos contra un PDF.
- [ ] **Validación línea a línea con más PDF.** Solo la 1013 (abril 2026) está
      comparada línea a línea; en el resto solo se ha comprobado que los
      totales cuadran. Revisar 2-3 recibos más (con horas extra, dietas, bajas
      o varios roles/tramos) contra Meta4.
- [ ] **Probar la pantalla en el navegador** con sesión Meta4 real
      (`npm run dev` → `/tools/payroll/receipt`): nuevo diseño tipo nómina en
      claro/oscuro, selectores Desde/Hasta, navegación del rango, errores y
      responsive (1440, 1024, 768 y 390 px). Hasta ahora solo se ha probado el
      servicio contra PeopleNet y los tests de componentes.
- [x] Varios periodos de alta en la misma paga (baja y nueva alta, p. ej.
      1315 en 2026-03-25): un recibo por `SCO_OR_HR_PERIOD`, navegable como
      «Marzo 2026 · alta 1 de 2». Las órdenes de pago ya no se filtran por la
      vigencia de `M4SCO_PAYMENT_DATA` (la orden fija `SCO_OR_PAYMENTDATA`).
- [x] «Datos del banco beneficiario» = órdenes con `SCO_EMP_CHECK = 0`
      (segunda cuenta del propio empleado, importe fijo); «Datos del banco» =
      `SCO_EMP_CHECK = 1`. Abril 2026 CYC: banco + beneficiario = líquido en
      585/587 (los 2 restantes tienen líquido negativo y ninguna orden); 50
      recibos usan cuenta adicional. Deducido de los datos: confirmar con un
      PDF que Meta4 la pinta en «beneficiario».
- [x] Tests de `src/app/actions/payroll-receipt.ts`: validación, retroactivas
      no disponibles, sociedad del servidor y errores de PeopleNet/sesión.
- [ ] Moneda «Otra»: filtra `A.ID_CURRENCY = @currency`, pero PeopleNet solo
      tiene EUR y no se ha podido probar.
- [ ] Origen de pago `SCO_ORIGIN_TYPE = '03'` (1 caso en abril 2026 CYC) queda
      fuera del recibo, como en la SELECT de Meta4; confirmar qué es.

Referencias técnicas para retomar:

- Plantilla: `M4SCO_ROWS` / `M4SCO_ROW_COL_DEF` (`SCO_ID_REPORT = 'RECIBO'`,
  cuerpo 1; columnas 1 unidades, 2 precio, 3 concepto, 4 devengos,
  5 retención; `%` = `SCO_BEF_AFT 'A'` + `SCO_CONSTANT '%'`), item + componente
  → `M4RCH_PICOMPONENTS`, item → columna → `M4RCH_ITEMS.ID_READ_FIELD` +
  `M4RDC_FIELDS.REAL_NAME`. Informativa = texto con `***`; desglose =
  sangría de 2+ espacios (un tabulador no cuenta).
- Cabecera: centro `STD_WORK_LOCATION`, GT `M4SSP_H_GRUPO_TAR`, acumulados
  `CSP_REC_BASE_IRPF` / `CSP_REC_RET_IRPF` / `CSP_REC_CUOTA_SS`.
- Pagas: `M4SCO_HT_PAYS` (`SCO_DT_ACCRUED` = fecha de pago).
- [x] Verificación tras la plantilla: `npm run typecheck` y `npm run build`
      correctos; `npm test` 489 correctas, 36 omitidas y 3 fallos en
      `backup.test.ts`, `hire/excel.test.ts` y `hire/hire-path.test.ts` que
      pasan (9/9) al ejecutarlos aislados; `oxlint` sin avisos nuevos; archivos
      de nómina pasan `oxfmt --check`; `git diff --check` correcto.
- [x] Verificación de la primera entrega: `npm run typecheck` y `npm run build`
      correctos; `npm test` 486 correctas, 36 omitidas y 2 fallos en
      `src/lib/backups/backup.test.ts` que pasan (6/6) al ejecutarlo aislado;
      `oxlint` sin avisos nuevos (7 anteriores); `oxfmt --check` falla en 469
      archivos del repositorio sin configuración propia (estado previo);
      `git diff --check` correcto.

## Alta de personas: integración Excel completa con mapping confirmado - 2026-09-25

- [x] Auditados los 113 fields contra la fila técnica 5 de `AltaNueva` en
      `Hire_1_PERSONA.xls`, incluidos los 54 previamente conectados y los
      subcampos compuestos. El contrato exacto queda en
      `docs/alta-excel-mapping-status.md` y en las pruebas de columnas.
- [x] Integrados los 42 mappings pendientes confirmados y Proyecto (`CZ`),
      IBAN (`GQ`) y Sucursal bancaria (`HZ/IA`). Resultado: 99 integrados,
      8 sin confirmar y 6 controles solo UI. Proyecto envía el ID del
      catálogo PeopleNet sin transformación; `CY` se conserva.
- [x] UI, payload, validación de servidor y Excel respetan Puesto/Posición,
      ocupación elegida, S.S. asignado, jornada parcial, minusvalía e
      IBAN/Otro formato. BIC queda fuera del payload; `GY/HA` y las celdas
      bancarias sin input confirmado se preservan en la plantilla.
- [x] Tests de contrato para las 99 filas integradas, instrucciones Excel de
      varias personas y ramas, y lectura real de XLS editado con Excel COM.
- [ ] Confirmar con el importador el efecto de los defaults bancarios
      IB/IC/IE/IF/IG/IH/II al alternar
      IBAN y Otro formato. Los datos de negocio del Excel sin UI están
      inventariados en el informe.
- [x] Verificación final ejecutada el 2026-09-28: lint, typecheck, suite
      completa, build, `git diff --check`, `git status --short` y revisión del
      diff. Resultados y fallos anteriores en la entrada de los cuatro campos.

## Listado de usuarios desde PeopleNet - 2026-09-25

- [x] `CSP_POWER4_USER_ALL` sustituido por `SELECT` de `M4ORO_EMPLEADOS`
      con `ID_ORGANIZATION = @organization`, sociedad activa resuelta en
      servidor y parámetro `mssql` sobre el pool PeopleNet existente.
- [x] `listMeta4Users` conserva `{ society, users }` y cada `id`, `fullName`
      y `claveSelf`. El mapeo mantiene matrículas como texto, nombres
      normalizados, descarte de filas incompletas y primera fila válida por ID.
- [x] Retirados solo el envelope, endpoint, parser, códigos de error y tests
      SOAP exclusivos del listado. La UI, el detalle, Login, perfil y HIRE
      siguen con sus contratos y servicios actuales. `STD_PERSON` no se tocó.
- [x] `npm run typecheck`, `npm test` (98 archivos, 509 pruebas correctas y 2
      omitidas) y `npm run build` correctos. El pool SQL se simuló en tests.
- [x] `npm run lint` ejecutado: `oxlint` sin errores nuevos y con 7 avisos
      anteriores; `oxfmt --check` falla por formato preexistente en 358
      archivos del repositorio. Los nueve archivos TypeScript de repositorio,
      mapeo, servicio y configuración pasan el chequeo dirigido de formato.
- [x] `git diff --check` y revisión del diff correctos; los cambios
      accidentales de un intento de formato global se restauraron antes del
      commit.
- [ ] Consulta real del listado en PeopleNet pendiente; no se ejecutó en esta
      sesión.

## Detalle de empleados desde PeopleNet - 2026-09-25

- [x] `CSP_POWER4_CONSULTA_ORO` sustituido por dos consultas PeopleNet de
      solo lectura: `M4ORO_EMPLEADOS` por matrícula y sociedad activa, y
      `STD_EMAIL` por persona. Ambas usan el pool server-only existente y
      parámetros `mssql`; el listado `CSP_POWER4_USER_ALL` sigue en SOAP.
- [x] Repositorio tipado de empleados y correos, con error ante varias fichas
      para la misma matrícula y sociedad. El servicio conserva el contrato del
      detalle: campos escalares con las claves anteriores, fechas ISO, correos
      no vacíos y la fecha centinela `4000-01-01`.
- [x] La Server Action conserva la comprobación de pertenencia al listado de
      la sociedad activa y el resultado de la UI. Se retiraron solo el
      envelope, endpoint, parser, servicio, errores y tests exclusivos de
      Consulta Oro; Login, perfil, listado y alta SOAP siguen intactos.
- [x] `npm run typecheck`, `npm test` (99 archivos, 521 pruebas correctas y 2
      omitidas) y `npm run build` correctos. Las pruebas nuevas cubren SQL
      parametrizado, aislamiento de sociedad, ausencia/duplicidad de ficha,
      correos múltiples, fechas y errores saneados.
- [x] `npm run lint` ejecutado: `oxlint` sin errores nuevos y con 7 avisos
      anteriores; `oxfmt --check` falla en 364 archivos del repositorio por
      formato preexistente. Los archivos TypeScript nuevos pasan el chequeo
      dirigido de formato.
- [ ] Consulta real PeopleNet no comprobada en esta consola: faltan
      `PEOPLENET_DB_HOST`, `PEOPLENET_DB_NAME`, `PEOPLENET_DB_USER` y
      `PEOPLENET_DB_PASSWORD` en el entorno cargado.

## Alta de personas Meta4: catálogos de pago desde PeopleNet - 2026-09-24

- [x] Conexión SQL Server de solo lectura (`mssql`) con `PEOPLENET_DB_*` en
      servidor; pool único y reutilizado en desarrollo.
- [x] `ID Moneda`, `ID Tipo pago` e `ID Banco empresa` de Datos de pago cargan
      `M4RCH_CURRENCY` (vigentes), `M4SCO_PAYMENT_TYPE` (organización `0000`,
      sin filtro) y `M4SCO_COMPANY_BANK` filtrado por `ID_ORGANIZATION` = la
      sociedad del contexto operativo. Probado contra `M4PRENOMINA` con CYC,
      IBER y COLL.
- [x] Combobox con columnas ID y nombre (banco con IBAN como detalle),
      búsqueda por ID/nombre sin acentos; el campo muestra el nombre y el
      borrador guarda el ID.
- [x] Los tres campos pasan a integrados y obligatorios para enviar. El
      servidor recarga los catálogos de la sociedad y rechaza IDs ajenos antes
      de tocar Excel. Excel escribe el ID como texto literal en HT/HU, HV/HW y
      HX/HY (`SRSP_PA_HIRE_WIZ_DATOS_PAGO`): sin el prefijo `'`, Excel
      convertía «0002» en 2.
- [x] `npm run typecheck`, `npm run build`, `oxlint` (7 warnings anteriores) y
      `oxfmt --check` de los archivos tocados correctos. `npm test` completo:
      97 archivos correctos, 485 pruebas correctas y 36 omitidas
      (`source-parity`). Una segunda pasada dio 2 timeouts por carga; tras dar
      15 s a los dos tests del formulario, esos archivos pasan por separado.
      Test real de Excel COM correcto.
- [x] `ID Moneda` de Datos bancarios de la persona (`ID_CURRENCY_2`) usa el
      mismo catálogo de monedas; opcional, con botón «Quitar»; se escribe en
      IJ/IK y, si queda vacía, se borra el valor de ejemplo de la plantilla.
      Corregido: el combobox vacío pasaba a no controlado y conservaba la
      última selección. Tests de alta (incluido Excel COM real) correctos.
- [x] Nómina: `ID Convenio` (`M4SSP_CONVENIOS` por `ID_ORGANIZATION`),
      `ID Tipo de ajuste`, `ID Tipo salario`, `ID Moneda` (mismo catálogo de
      monedas), `ID Sindicato`, `ID Tipo del IRPF` e `ID Clave percepción`
      cargan PeopleNet y se escriben en GF/GG (número), GH/GI, GL/GM, GV/GW,
      GR/GS, HB/HC y HD/HE. Obligatorios los cinco marcados en PeopleNet;
      moneda y sindicato opcionales. GG y GS eran fórmulas sobre la celda
      visible (GS con BUSCARV sobre una hoja de validación vacía): se
      sustituyen por el ID.
- [x] Registro único `HIRE_CATALOG_FIELDS` (campo → catálogo, etiqueta,
      obligatoriedad) usado por validación, servidor, Excel y UI.
- [x] Probado contra `M4PRENOMINA`: 10 catálogos para CYC, IBER y COLL.
- [ ] `ID Modelo/Semana de referencia`: el combobox carga
      `M4SCO_REF_W_MOD` pero el valor queda en el borrador. En la plantilla
      HO está enlazada a `SSP_ID_CENT_COSTO1` y solo HP lleva
      `SCO_OR_REF_MOD`; falta confirmar dónde va `SCO_ID_REF_MOD`.
- [x] `Tipo modalidad Variable` (`M4CSP_MOD_VAR` por sociedad), obligatorio,
      escrito como número en IU (`CSP_TP_MOD_VAR`); IT («MONEDA») no se toca.
- [x] Seguridad Social: Cabecera TC1 (por sociedad), Grupo de tarifa,
      Ocupación, Convenio S.S., Contrato legal + interno, Relación laboral,
      Motivo de reducción, Causa sustitución, Condición desempleado, Relación
      laboral especial y Exclusión social desde PeopleNet, en DZ–FN.
      Obligatorios TC1, grupo de tarifa y contrato; el resto opcionales.
- [x] Contrato legal e interno se eligen como un par de
      `M4SSP_CONTRATO_LEG`/`M4SSP_CONTRATO_INT` (90 pares): un combobox en el
      legal y el interno como fila de solo lectura; el servidor valida el par.
- [x] Probado contra `M4PRENOMINA`: 22 catálogos para CYC, IBER y COLL.
- [x] Jornada parcial: los cinco campos solo se muestran con «Jornada
      parcial». Tipo de horas (Semanales 1 / Mensuales 2 / Anuales 3) y Tipo
      de jornada parcial (Regular R / Irregular I) son listas fijas tomadas de
      `SRSP_VALIDATION`. Integrados en Excel el 2026-09-25.
- [x] Datos personales desde PeopleNet: tipo de documento (ahora combobox),
      país emisor, nacionalidad, provincia y país de nacimiento, sexo, estado
      civil, Atradius Job Code y Categoría (por sociedad), tipo de
      localización, tipo de vía, población, provincia, comunidad y país. Se
      escriben en V/W, AA–AT, AM, T y BB–CF.
- [x] Geografía: IDs internos con ruta completa (`país/comunidad/provincia/
población`) porque se repiten entre países; Excel recibe el último
      segmento. Elegir población rellena provincia, comunidad y país; cambiar
      un nivel superior limpia los inferiores que no le pertenecen; el
      servidor rechaza combinaciones incoherentes.
- [x] Población (36.667 filas) se busca en servidor: `GET /api/hire/places`
      con sesión, mínimo 2 caracteres, 50 resultados, sin distinguir
      mayúsculas ni acentos (la base es `CS_AS`).
- [x] IDs con espacios o apóstrofos («Sin asignar», «0028 BC», «L'V»): el
      patrón de validación solo rechaza caracteres de control; antes
      bloqueaba, entre otros, cabeceras TC1 válidas de IBER.
- [x] `ID Estado civil` pasa a obligatorio (negrita en PeopleNet): 38
      requisitos PeopleNet.
- [x] Organización desde PeopleNet (por sociedad salvo Motivo inicio): ID
      Empresa (CH/CI), ID Puesto (CK/CL, solo se envía en la rama Puesto),
      Unidad organizativa (CS/CT), Lugar de trabajo (CU/CV), Categoría
      (CW/CX), Motivo inicio (DB/DC), Estructura (AZ) y Centro funcional
      (BA). Puesto, unidad y lugar: filas vigentes (fin 4000-01-01, inicio
      hasta hoy) y sin `ROOT`, como las consultas de PeopleNet.
- [x] La empresa deja de ser la de la plantilla (`ACYC_ES` solo existe en
      CYC); AGENTS.md actualizado.
- [x] Proyecto (`M4SSP_CENTR_COSTO`): integrado el 2026-09-25 en CZ
      (`SSP_ID_CENT_COSTO`) con el ID literal del catálogo PeopleNet.
      CY conserva el contenido de la plantilla.
- [x] ID Posición (`M4SCO_POSITION` + históricos vigentes, por sociedad):
      combobox en la rama Posición, enviado solo en esa rama a CM/CN. Hoy la
      consulta no devuelve filas en CYC, IBER ni COLL. `PendingCatalog`
      desaparece: ya no queda ningún catálogo sin consulta.
- [ ] `ID Department` y `ID Comunidad nacimiento`: se eligen desde PeopleNet
      pero no se envían; la plantilla no tiene columna para ellos. Decisión
      del usuario (2026-09-24): se resolverá sobre la marcha.
- [ ] Revisión visual en navegador con sesión Meta4 (no ejecutada: sin
      navegador en la sesión).
- [x] Copias PAYROLL GX/GY (`TIPO PAGO_`) y GZ/HA (`BANCO EMPRESA_`): el
      usuario pide solo cargar las consultas; se mantienen con el valor de la
      plantilla.
- [x] Jornada parcial: el aplazamiento anterior quedó sustituido por la
      petición del 2026-09-25. Integrada en EQ, ES/ET, EU, EV/EW y EX.
- [ ] Siguientes catálogos del alta con sus consultas.

## Alta de personas Meta4: mappings en labels - 2026-09-23

- [x] Los 113 campos de `HIRE_FIELD_META` tienen clasificación explícita:
      96 mappings confirmados, 11 sin confirmar y 6 controles de UI sin
      mapping directo. Los siete campos integrados conservan color normal.
- [x] `Tooltip` beUI centralizado en el label, visible con hover o foco;
      ámbar para mappings confirmados pendientes, rojo para los no confirmados
      y color normal para campos integrados y controles de UI. Los catálogos
      deshabilitados conservan el nombre accesible asociado al rótulo.
- [x] Auditoría de identificadores contra el inventario, `Hire_1_PERSONA.xls`
      (`AltaNueva`, fila técnica) y `MANUAL_COLUMNS`; duplicados de correo
      AY/IQ y monedas `ID_CURRENCY`/`ID_CURRENCY_2` verificados. Los 11 casos
      ambiguos permanecen sin mapping atribuido.
- [x] `npm run typecheck`, `npm test` (97 archivos, 513 pruebas correctas y 2
      omitidas) y `npm run build` correctos. Formato correcto en los siete
      archivos TypeScript/TSX tocados; `git diff --check` correcto. Revisión
      local en claro y oscuro:
      colores, foco y tooltip visibles; la vista temporal se retiró.
- [x] `npm run lint` ejecutado: `oxlint` muestra 7 warnings anteriores;
      `oxfmt --check` falla por formato preexistente de 343 archivos del repo.
- [ ] Confirmar con una fuente fiable los 8 mappings ambiguos restantes;
      Proyecto, IBAN y Sucursal bancaria se resolvieron con la fila 5.

## Alta de personas Meta4: UI completa - 2026-09-23

- [x] Cinco secciones beUI (`Tabs` y `Accordion`) con los 112 rótulos/grupos
      del inventario PeopleNet y la fecha de alta actual. Catálogos nuevos
      deshabilitados, sin opciones; excepciones compuestas según las capturas.
- [x] Un draft por persona conserva campos, checks y selectores de las cinco
      ramas. Metadata central de obligatoriedad PeopleNet, requisito actual y
      estado pendiente; los campos pendientes usan un token ámbar claro/oscuro.
- [x] Envío mediante proyección explícita de los siete campos actuales. Ni los
      nuevos valores ni sus ramas se envían a la Server Action, Excel o SOAP.
- [x] Auditoría de 112 rótulos y 37 marcas visuales; pruebas de conservación
      de ramas, varias personas y payload exacto. Navegador local: foco y
      teclado, temas claro/oscuro y móvil a 390 px sin overflow horizontal.
- [x] `npm run typecheck` y `npm run build` correctos; `npm test`: 95 archivos,
      495 pruebas correctas y 2 omitidas. `npx oxfmt --check` correcto para
      los archivos TypeScript modificados. `npm run lint` sigue fallando por
      formato preexistente en archivos fuera de esta tarea; `oxlint` solo
      muestra 7 warnings anteriores.
- [ ] Confirmar los ocho mappings ambiguos y definir los campos Excel sin
      UI antes de sustituir más valores de la plantilla. Los catálogos del
      alta proceden de PeopleNet, no de SQLite.

## Rediseño beUI por fases - 2026-09-23

- [x] Fase 1: base de fachada, shell e Inicio.
- [ ] Revisión visual de la fase 1 por el usuario.
- [x] Fase 2: Registro Retributivo (shell a dos barras, Inicio por pasos,
      Personas con Drawer, Cuadre, Agrupaciones, Historial, Ajustes e IA).
- [ ] Instalar `expandable-tabs`, `overflow-actions` y `range-slider-inline`
      de `@beui` cuando beui.dev sea accesible (hoy bloqueado por red; se
      usan Tabs underline, Menu e Input como equivalentes).
- [x] Fase 2, paso 1: Inicio rehecho para que se entienda (veredicto en una
      frase, estados explicados que abren Personas filtrado, importes con
      explicación, pendientes con acción y gráficas visibles). Revisado en
      navegador a 1440 px (claro y oscuro) y 390 px.
- [x] Fase 2, paso 2: Personas rehecho (frase de contexto, filtros en una fila,
      chips de estado como en Inicio, tabla de cinco columnas y detalle que
      empieza por la conclusión). Revisado en navegador a 1440 px (claro y
      oscuro) y 390 px.
- [x] Fase 2, paso 3: Cuadre Reg. rehecho (explicación, modos como tarjetas
      con resultado, veredicto, chips de estado, tabla de diferencias y detalle
      en `Drawer`). Revisado en navegador a 1440 px (oscuro) y 390 px (claro).
- [x] Fase 2, paso 4: Agrupaciones como brecha entre mujeres y hombres por
      grupo (parser `genderGap.ts` con tests, veredicto del 25 %, tabla por
      bloque, detalle en `Drawer` y hoja original desplegable). Revisado en
      navegador a 1440 px (claro y oscuro) y 390 px.
- [x] Fase 2, paso 5: Ajustes rehecho (escala de diferencias, exclusiones con
      aviso de reanálisis real, conceptos con chips, tabla compacta y edición
      en `Drawer`; sin `window.prompt`/`window.confirm`). Revisado en navegador
      a 1440 px (claro y oscuro) y 390 px.
- [ ] Fase 2, siguiente paso: Historial, con revisión del usuario.
- [ ] `TabsList` de beUI no reenvía `aria-label`: los tablists de Ajustes y la
      navegación no tienen nombre accesible propio.
- [ ] Fase 3: Usuarios.
- [ ] Fase 4: Chat (runtime intacto).
- [ ] Fase 5: Login, Ajustes y limpieza de shadcn.

## Paleta beUI y acento configurable - 2026-09-23

- [x] Tokens light/dark con la paleta beUI (oklch).
- [x] Presets de acento en `globals.css` y mapa tipado `ACCENT_PRESETS`.
- [x] Ajustes > Apariencia con tema y color de acento persistente.
- [x] Verificación: typecheck, test (457 correctas), build, `oxlint` y
      `git diff --check` correctos. `oxfmt --check` falla (preexistente).
- [ ] Revisión visual de cada preset en light y dark en navegador.

## Registro Retributivo: navegación superior e hidratación - 2026-09-23

- [x] Navegación interna en barra horizontal superior; `<aside>` eliminado.
- [x] Análisis activo compacto en línea en la barra (desde `lg`).
- [x] Hook `useReducedMotion` seguro para hidratación en `src/hooks` y
      adoptado en los 42 componentes motion/agents/Registro.
- [x] Verificación: typecheck, test (456 correctas), build, `oxlint` y
      `git diff --check` correctos. `oxfmt --check` falla (preexistente).
- [ ] Comprobar en navegador que el overlay de Next no muestra issues.

## beUI para Claude Code (proyecto) - 2026-09-23

- [x] Skill `beui` a nivel de proyecto en `.claude/skills/beui/SKILL.md`,
      copiada del upstream `starc007/ui-components/skills/beui`. Sin alcance
      global.
- [x] MCP `beui` a nivel de proyecto en `.mcp.json` (`type: http`,
      `https://mcp.beui.dev/mcp`). Sin credenciales; requiere aprobación en
      Claude Code al primer uso.
- [x] Verificación: `npm run typecheck` correcto; `npm test` 95 archivos,
      490 pruebas correctas y 2 omitidas; `npm run build` correcto;
      `git diff --check` correcto en tracked. `npm run lint`: `oxlint`
      0 errores y 7 warnings preexistentes; `oxfmt --check` falla por falta
      de configuración en 306 archivos (preexistente, incluye el nuevo
      `SKILL.md`).
- [ ] Conectar el MCP desde Claude Code (`claude mcp get beui` / `/mcp`) y
      aprobar `.mcp.json`. No ejecutado en esta sesión.

## Rediseño visual beUI - 2026-09-22

- [x] Fachada `@/components/system` sobre beUI, tokens light/dark y
      `next-themes`. Sin previews y sin sustituir `src/lib/utils.ts`.
- [x] Login, shell, Inicio, chat, ajustes, usuarios y Registro Retributivo
      en el mismo lenguaje. Arquitectura assistant-ui intacta. El composer
      no muestra el modelo.
- [x] Chrome shadcn y de Registro sin consumidores eliminado. Dependencias
      `cmdk` y `@tanstack/react-table` quitadas. Añadidas
      `@tanstack/react-virtual` y `shiki`.
- [x] Verificación: `npm run typecheck` correcto; `npm test` 95 archivos,
      490 pruebas correctas y 2 omitidas; `npm run build` correcto;
      `git diff --check` correcto.
- [x] `npm run lint`: `oxlint` sin errores nuevos (warnings previos de
      Registro y del nombre Hire). `oxfmt --check` falla por falta de
      configuración en 306 archivos. Preexistente.
- [ ] Revisión visual en navegador (1440, 1024, 768, 390, light y dark).
      No ejecutada: la sesión no tiene la máquina local.

## Alta de personas Meta4 - 2026-09-22 (nombre sin "Hire")

- [x] `buildHireFileName` genera `AltaPersonas_<usuario>_<fecha>.xls` en vez
      de `Hire_<usuario>_<fecha>.xls`. La plantilla `Hire_1_PERSONA.xls` no
      cambia de nombre.
- [x] Verificación: `npm run typecheck` correcto; tests de `filename`,
      `service`, `soap` y `meta4-hire` (acción) correctos.

## Alta de personas Meta4 - 2026-09-22 (enlace tardío Excel COM)

- [x] `editHireWorkbook` usa `InvokeMember` (IDispatch) en vez de notación de
      punto para evitar un Primary Interop Assembly de Excel obsoleto
      registrado en el GAC de la máquina, que rompía `QueryInterface` sobre
      `_Application` en 32 y 64 bits por igual.
- [x] Corregido el desenrollado de colecciones vacías (`Write-Output
-NoEnumerate`) y la resolución de indexadores tipo `Item`
      (`InvokeMethod | GetProperty`).
- [x] Verificación: `npm run typecheck` correcto; `npm run lint` correcto;
      `npm test` 94 archivos, 451 pruebas correctas y 36 omitidas; `npm run
build` correcto. Ejecución real del script contra
      `Hire_1_PERSONA.xls` completa, sin Excel huérfano ni alta real.

## Alta de personas Meta4 - 2026-09-22 (URL única y Excel)

- [x] `META4_BASE_URL` deriva Login, perfil, listado, detalle y alta.
- [x] La edición Excel no depende de ver un PID nuevo en 8 s, y el fallo de
      la carpeta compartida no se presenta como fallo de plantilla.
- [x] Verificación: `npm run typecheck` correcto; `npm test` 95 archivos,
      485 pruebas correctas y 2 omitidas; `npm run build` correcto;
      `git diff --check` correcto. Edición real: XLS de 33369088 bytes,
      sin Excel huérfano ni alta SOAP.

## Alta de personas Meta4 - 2026-09-22 (nombre de fichero)

- [x] El fichero Hire usa el usuario del contexto Meta4 y un timestamp, dentro
      del directorio `META4_HIRE_FILE_PATH`. Escritura, verificación y SOAP
      comparten esa ruta.
- [x] El error de Excel se registra en servidor (exit code, etapa, stderr) y
      el BOM de los temporales es UTF-8 real.
- [x] Verificación: `npm run typecheck` correcto; `npm test` 94 archivos,
      477 pruebas correctas y 2 omitidas; `npm run build` correcto;
      `git diff --check` correcto. La edición real con Excel sobre una copia
      temporal pasó dentro de la suite. Sin alta real ni Excel huérfano.

## Alta de personas Meta4 - 2026-09-22

- [x] `META4_HIRE_FILE_PATH` apunta a
      `\\WMETA4PRE2\powermeta4\import_users_excel\Hire.xls` y esa misma ruta
      se escribe, se verifica y se envía en `ARG_PATH_FILE`.
- [x] El alta copia `Hire_1_PERSONA.xls` y Excel COM edita solo los campos
      manuales, sin `XLSX.write`.
- [x] Verificación: `npm run typecheck` correcto; `npm test` 92 archivos,
      473 pruebas correctas y 2 omitidas; `npm run build` correcto;
      `git diff --check` correcto. Sin alta real ni Excel huérfano.

## Alta de personas Meta4 - 2026-09-22 (tarjetas)

- [x] Formulario `/tools/users/new`: personas completadas colapsables en
      estado cliente, una expandida, validación al añadir/editar.
- [x] Generador sobre `Hire_1_PERSONA.xls`: copia la fila plantilla 6 y
      sustituye solo campos UI (incluidas columnas duplicadas `AY`/`IQ`).
      Sin `META4_HIRE_LEGAL_ENTITY_*`; CH/CI se conservan de la plantilla.
- [x] Verificación: `npm run typecheck` correcto; `npx oxlint` sin errores
      del cambio; `npm test` 91 archivos, 472 pruebas correctas y 2 omitidas;
      `npm run build` correcto (`/tools/users/new` en el manifiesto);
      `git diff --check` correcto. Sin alta real a Meta4 ni commit.

## Alta de personas Meta4 - 2026-09-21

- [x] Primera versión funcional de alta de personas en `/tools/users/new`
      (`users.create` implementado). Formulario de 1..N personas, confirmación
      y Server Action que genera Hire.xls y llama a `SRTC_LAUNCH_IMPORT`.
- [x] Mapping desde Hire_VACIO / 1_PERSONA / 3_PERSONAS: solo campos MANUAL
      demostrados (nombre, apellidos, tipo y número de documento, correo,
      fecha de alta) más empresa server-side. Sin copiar PII de los ejemplos.
- [x] `xlsx.write` a BIFF/OLE2; se documenta que aplana fórmulas y nombres
      definidos. Escritura a UNC con temp + rename (no atómica en SMB).
- [x] SOAP reutiliza `executeAuthenticatedSoap`. Éxito solo si el retorno es
      numéricamente 0. Tests con SOAP mockeado; sin alta real.
- [x] Verificación: `npm run typecheck` correcto; `npx oxlint` sin errores
      del cambio (warnings preexistentes de Registro Retributivo);
      `npm test` 91 archivos, 471 pruebas correctas y 2 omitidas;
      `npm run build` correcto (`/tools/users/new` en el manifiesto);
      `git diff --check` correcto. `npm run lint` falla en `oxfmt --check`
      (sin configuración; 233 archivos, preexistente). Sin alta real a
      Meta4 ni commit.

## Curación de manuales oficiales - 2026-09-14

- [x] Revisar los 204 archivos de `manuales/` por contenido, metadatos,
      duplicidad, edición y procedencia.
- [x] Conservar 74 PDF oficiales Meta4/Cegid y clasificarlos en configuración
      (14), usuario (23) y tecnología (37).
- [x] Eliminar 130 archivos duplicados, sustituidos, obsoletos, auxiliares o no
      oficiales y documentar la decisión en `manuales/README.md`.
- [x] Añadir OCR al manual oficial SOAP/REST de 2024, que carecía de texto, sin
      cambiar sus 134 páginas ni su representación visual.
- [x] Hacer recursiva la ingesta de `KB_SOURCE_DIR` y cubrir la estructura por
      categorías con una prueba automatizada.
- [x] Verificación: `tsc --noEmit`, 79 archivos de pruebas y 399 pruebas
      activas, `next build`, auditoría final de los 74 PDF y
      `git diff --check`, correctos. `oxlint` no devuelve errores (mantiene 7
      warnings preexistentes). `oxfmt --check` sigue fallando por el problema
      global ya registrado: sin configuración, marca 117 archivos
      preexistentes. La comprobación dirigida pasa para el código, el
      inventario y el changelog tocados; `spec/todo.md` sigue marcado por el
      propio comando inmediatamente después de reescribirlo.
- [x] Preparar el cambio verificado para publicarlo en `main`.

## Chat global OpenAI-compatible - 2026-09-11

- [x] Sustituir el Agent Runtime por `POST /api/chat/run` y un cliente
      server-only configurado con `AI_BASE_URL`, `AI_API_KEY` y `AI_MODEL`.
      La configuración es global para todos los workspaces y la UI solo
      recibe `{ configured, model }`.
- [x] Reconstruir la rama exacta desde `parentMessageId`, excluyendo el
      placeholder asistente y partes no textuales; conservar historial,
      ramas, edición, regeneración, streaming, cancelación y estados
      persistidos.
- [x] Eliminar picker, CRUD y preferencias de proveedores, disambiguación,
      renderers de tools, aprobación/ejecución, Privacy Gateway, proyecciones,
      bindings, resolvers y ruta antigua del agente. Se conserva el registro
      normal de herramientas de producto y `@google/genai` para Registro
      Retributivo.
- [x] Añadir la migración `009_remove_agent_and_provider_configs.sql` sin
      modificar 006/007: elimina las cuatro tablas exclusivas y la preferencia
      `selectedProviderConfigId`; `DATABASE_SCHEMA_VERSION = 9`. Conversaciones,
      mensajes, attachments y el grafo de padres permanecen intactos.
- [x] Actualizar backups, fixtures, Ajustes, `.env.example`, documentación y
      la especificación arquitectónica en `docs/superpowers/specs/`.
- [x] Verificación ejecutada: `npm run setup`, `npm run typecheck`, `npm test`
      (70 archivos, 363 pruebas correctas y 2 omitidas), `npm run build`,
      `git diff --check`, `PRAGMA integrity_check` y `PRAGMA foreign_key_check`.
- [ ] `npm run lint` completo: `oxlint` termina sin errores del cambio
      (solo warnings preexistentes de Registro Retributivo), pero
      `oxfmt --check` falla porque no hay configuración y detecta formato en
      archivos preexistentes.
- [ ] Verificación manual contra un endpoint configurado por el usuario:
      primer/segundo turno, reload, nuevo chat, regeneración, edición y
      cancelación; confirmar cero llamadas SOAP y cero tools desde el chat.

Las secciones fechadas que aparecen después de este bloque conservan el backlog
histórico del proyecto. En particular, sus referencias a las migraciones 006/007,
proveedores o Agent Runtime describen decisiones anteriores y no la arquitectura
vigente del chat global.

## Buscar de sidebar: Command de cmdk - 2026-08-19

- [x] El diálogo de Buscar de la sidebar montaba `CommandInput` /
      `CommandList` fuera del raíz `Command`. cmdk no tenía contexto y
      al abrir la paleta fallaba con `Cannot read properties of
undefined (reading 'subscribe')`.
- [x] `AppSidebar` envuelve la paleta con `Command shouldFilter={false}`
      (filtrado propio vía `filterChats`), igual que
      `ToolsCommandPalette`. `CommandDialog` no se cambia para no
      anidar raíces.
- [x] Test: pulsar Buscar abre el input y el empty state sin TypeError.
- [x] Verificación: `npm run typecheck` correcto; `npx oxlint` sin
      errores del cambio (warnings preexistentes de Registro
      Retributivo); `npm test` 79 archivos, 408 pruebas correctas y 2
      omitidas; `npm run build` correcto; `git diff --check` correcto.
      `npm run lint` falla en `oxfmt --check` (sin configuración;
      preexistente). Sin commit.

## Workspaces Meta4 multi-sociedad - 2026-08-19

- [x] Lookup `CYC` → `IBER` → `COLL` siempre las tres comprobaciones;
      `match` acumula, `no-match` continúa, infra/HTTP/Fault/XML aborta
      el login sin persistir coincidencias parciales. Cero matches →
      `META4_PROFILE_NOT_FOUND`. Un `JSESSIONID` global; `ARG_SOCIEDAD`
      según el workspace activo.
- [x] Migración `008_meta4_multi_society`: `meta4_user_profile` con PK
      `society`; copia de la fila singleton; `DATABASE_SCHEMA_VERSION = 8`.
      Las huellas de migración ignoran CRLF para coincidir con SQLite en
      Windows.
- [x] Login persiste N perfiles, `ensureSocietyCompany` por match y
      `availableSocieties` en `AuthView`. `activeCompanyId` se restaura
      si sigue autorizada; si no, primera en orden CYC → IBER → COLL.
- [x] `getMeta4OperationalContext` resuelve sociedad + `companyId` desde
      el workspace activo validado. `switchMeta4WorkspaceAction` es la
      única mutación; create/delete/`setActiveCompany` se rechazan en
      Meta4. SocietyHeader: N≥2 dropdown sin Add; N=1 no interactivo;
      DEBUG sin sociedades inventadas.
- [x] Verificación: `npm run setup` correcto (`user_version` 8);
      `PRAGMA integrity_check` ok y `foreign_key_check` vacío;
      `npm run typecheck` correcto; `npx oxlint` sin errores del cambio
      (warnings preexistentes de Registro Retributivo); `npm test` 79
      archivos, 407 pruebas correctas y 2 omitidas; `npm run build`
      correcto; `git diff --check` correcto. `npm run lint` falla en
      `oxfmt --check` (sin configuración; preexistente). Sin commit.

## Probe Gemini = curl oficial - 2026-08-17

- [x] Diagnóstico: el curl de Gemini (PC) era 200 con body mínimo; el
      probe metía `systemInstruction`, `role` y `generationConfig`, y
      un 403 del POST de tools se etiquetaba como API key inválida.
- [x] Primer POST Gemini: `{ contents: [{ parts: [{ text: "OK" }] }] }`
      y cabecera `X-goog-api-key`. Segundo POST: el mismo body +
      `test_tool`. Si el chat fue 200 y tools falla → tools unsupported,
      no key inválida. Runtime del chat no cambia (sigue con system
      prompt y roles).
- [x] Verificación: `npm run typecheck` correcto; `npx oxlint` sin
      errores del cambio (warnings preexistentes de Registro
      Retributivo); `npm test` 78 archivos, 397 pruebas correctas y 2
      omitidas; `npm run build` correcto; `git diff --check` correcto.
      `npm run lint` falla en `oxfmt --check` (sin configuración;
      preexistente).

## Auth nativo Gemini AQ. / 3.1 Flash Lite - 2026-08-17

- [x] Diagnóstico: guardar Gemini fallaba con 403 «API key no válida»
      porque el probe usaba `Authorization: Bearer` contra
      `/v1beta/openai/chat/completions`. Las keys `AQ.` y modelos 3.1
      responden en la API nativa, no en esa capa.
- [x] Si el host es `generativelanguage.googleapis.com`, probe y runtime
      llaman a `:generateContent` con solo `x-goog-api-key`. El resto de
      proveedores siguen en Bearer + `/chat/completions`.
- [x] El JSON nativo pasa por `assertOutboundPayload`. No se relaja el
      guardado: sin 200 no hay persistencia.
- [x] Verificación: `npm run typecheck` correcto; `npx oxlint` sin
      errores del cambio (warnings preexistentes de Registro
      Retributivo); `npm test` 78 archivos, 395 pruebas correctas y 2
      omitidas; `npm run build` correcto; `git diff --check` correcto.
      `npm run lint` falla en `oxfmt --check` (sin configuración;
      preexistente).

## Errores de chat y grafo padre/hijo - 2026-08-17

- [x] Diagnóstico: el Thread pintaba `[object Object]` porque el status
      `failed` llevaba `error: { code }`. Tras el fallo, assistant-ui
      lanzaba `Parent message not found` al reconstruir el repositorio
      ordenado por `createdAt` + UUID (hijo antes que padre).
- [x] El error de assistant-ui es un string en castellano. El `catch` de
      `runConversation` persiste `error.message` como contenido del
      asistente y status `failed`; no deja el bubble vacío con solo el
      código.
- [x] `toExportedMessageRepository` exporta en orden topológico, reescribe
      padres huérfanos a `null` y no usa un `headId` fuera del set.
- [x] Privacy Gateway 1013 sin cambios: transcript visible real, LLM con
      `EMP_*` + `employee.get_field`, SOAP solo en servidor.
- [x] Verificación: `npm run typecheck` correcto; `npx oxlint` sin
      errores del cambio (warnings preexistentes de Registro
      Retributivo); `npm test` 76 archivos, 384 pruebas correctas y 2
      omitidas (incluye `privacy-contract`); `npm run build` correcto;
      `git diff --check` correcto. `npm run lint` falla en
      `oxfmt --check` (sin configuración; preexistente).

## Picker, validación de proveedor y wrap de `hola` - 2026-08-17

- [x] Diagnóstico: el picker podía mostrar Gemini con un fallback de UI
      no persistido; el runner convertía cualquier fallo de
      `resolveProvider` (incluido DPAPI) en «Configura un modelo en
      Ajustes». `hola` → `ho`/`la` era CSS (columna grid `auto` + wrap),
      no un `\n` en `content_json`.
- [x] Una sola fuente: `ai_provider_configs` + `selectedProviderConfigId`.
      Repair persistido; el send usa un ref del id actual; el runner solo
      muestra el copy de Ajustes ante `AgentProviderConfigError`.
- [x] Al guardar se prueba el proveedor (chat sintético «Reply only with
      OK» + tool `test_tool`) y no se persiste si falla. Base URL
      canónica con `URL`.
- [x] Bubble de usuario: flex a ancho completo, `break-words` y
      `word-break: normal`.
- [x] Verificación: `npm run typecheck` correcto; `npx oxlint` sin
      errores del cambio (warnings preexistentes de Registro
      Retributivo); `npm test` 75 archivos, 376 pruebas correctas y 2
      omitidas; `npm run build` correcto; `git diff --check` correcto.
      `npm run lint` falla en `oxfmt --check` (sin configuración; 195
      archivos, incluidos no tocados).

## Login Meta4 en VM / DPAPI crypt32 - 2026-08-17

- [x] Diagnóstico: SOAP Login y `CSP_CONSULTA_ORO` en CYC hacían
      `match`; el POST `/login` devolvía 200 con el error genérico de
      credenciales porque `loginAction` tragaba fallos posteriores
      (DPAPI vía PowerShell o persistencia SQLite) sin log.
- [x] DPAPI CurrentUser pasa a `CryptProtectData` /
      `CryptUnprotectData` in-process (`koffi` + `crypt32.dll`), sin
      `powershell.exe`. El adapter sigue inyectable en tests.
- [x] Tras un perfil válido, cifrado, SQLite o cookie fallidos lanzan
      `LocalSessionStoreError` y la UI dice que Meta4 autenticó pero no
      se pudo guardar la sesión local. SOAP/red conservan el mensaje de
      usuario/contraseña/conexión. `no such table` añade hint
      `npm run setup` en el log, sin secretos.
- [x] Verificación: `npm run typecheck` correcto; `npx oxlint` sin
      errores del cambio (warnings preexistentes de Registro
      Retributivo); `npm test` 68 archivos, 346 pruebas correctas y 2
      omitidas (incluye roundtrip DPAPI CurrentUser en Windows);
      `npm run build` correcto; `git diff --check` correcto.
      `npm run lint` falla en `oxfmt --check` (sin configuración; 191
      archivos, incluidos no tocados). Sin commit.

## Fix 1013 / employee.get_field - 2026-08-14

- [x] Diagnóstico A vs B: el string persistido e hidratado de `"1013"` no
      contiene `\\n` (codepoints 49,48,49,51). El wrap visual era CSS
      (`wrap-break-word` + `pre-line` de assistant-ui). Bubble de usuario
      pasa a `break-words [word-break:normal]`.
- [x] Leftover/outbound dejaron de usar `.includes()`: coincidencia de token
      completo. `collectUserPlaintext` no mete partículas/stopwords. El
      vault reminta `EMP_*` si el hex embebe una matrícula. Lookup
      case-insensitive. `employee.get_field` sigue rechazando `1013` crudo.
- [x] Resolver: `1013`/`0001`/`0013`/`1001512` son un token; `"0013"` se
      conserva; replace con límite de palabra. Primer turno crea el binding.
- [x] Verificación: `npm run typecheck` correcto; `npx oxlint` sin errores
      del cambio (warnings preexistentes de Registro Retributivo);
      `npm test` 67 archivos, 338 pruebas correctas y 2 omitidas;
      `npm run build` correcto; `git diff --check` correcto.
      `npm run lint` falla en `oxfmt --check` (sin configuración; 186
      archivos, incluidos no tocados). Sin commit.

## Agent runtime + Privacy Gateway - 2026-08-14

- [x] Migración `007_agent_runtime`: `ai_provider_configs.model` nullable,
      vault `agent_privacy_bindings` (solo `EMP_*`), `agent_turn_projections`
      y `agent_pending_disambiguation`. `DATABASE_SCHEMA_VERSION = 7`.
- [x] Picker del composer alimentado por configs usables de la empresa
      activa (`selectedProviderConfigId`). Sin lista Luma. El servidor no
      confía el `providerConfigId` del cliente.
- [x] Privacy gateway fail-closed: el transcript SQLite visible permanece
      real; el LLM solo recibe proyecciones. Sin proyección + PII en un
      turno del asistente → no hay `fetch` al proveedor y el historial no
      se borra. Sin vault `VAL_*`. Una sola herramienta real:
      `employee.get_field`. WRITE no se ejecuta.
- [x] Contrato de privacidad: body JSON completo sin PII; respuesta visible
      local con nombre y puesto; follow-up reutiliza `EMP_*`; debug sin SOAP;
      proyección ausente bloquea el proveedor y conserva el mensaje real.
- [x] Verificación: `npm run typecheck` correcto; `npx oxlint` sin errores
      del cambio (warnings preexistentes de Registro Retributivo);
      `npm test` 62 archivos, 300 pruebas correctas y 2 omitidas;
      `npm run build` correcto (incluye `POST /api/agent/run`);
      `git diff --check` correcto. `npm run lint` falla en `oxfmt --check`
      (sin configuración; 178 archivos, incluidos no tocados). Sin commit.

## Ajustes: datos de la persona e inteligencia artificial - 2026-08-14

- [x] Ajustes queda reducido a `Datos de la persona`, `Inteligencia artificial`
      y `Datos y copias`, en ese orden. Todas las secciones disponibles del
      perfil Meta4 se muestran agrupadas en una sola vista y se conserva el
      aviso de modo debug.
- [x] Añadida la persistencia `ai_provider_configs`, aislada por empresa
      activa, con repositorio y Server Actions para listar, crear y eliminar.
      Las API keys se cifran con DPAPI y el cliente recibe únicamente
      `hasApiKey`; las copias conservan metadatos y eliminan el cifrado.
- [x] Añadido formulario shadcn con nombre, Base URL y API key, listado
      enmascarado y borrado confirmado mediante `AlertDialog`, incluyendo
      validación de URLs absolutas `http`/`https`.
- [x] Verificación final: `npm run typecheck`, `npm test` (61 archivos, 290
      pruebas correctas y 2 omitidas), `npm run build` y `git diff --check`.
      `npm run lint` ejecuta `oxlint` sin errores del cambio, pero el comando
      completo no pasa porque `oxfmt --check` carece de configuración y detecta
      formato en 156 archivos del repositorio, incluidos archivos no tocados.

## Personas viewport, modal y periodos - 2026-08-13

- [x] Tabla Personas encajada en el `main` (`flex-1`, sin `max-h-[70dvh]`).
      El scroll de filas queda dentro de la tabla.
- [x] Modal de detalle: ancho acotado a `100vw-2rem`, body con
      `overflow-x-hidden`, chips sin `shrink` (no recortan «Del '»).
- [x] Periodos ordenados ene→dic por año (`sortPeriodLabels`) en análisis
      nuevos y en chips de detalle persistidos.
- [x] typecheck, page.test (detalle + chips), `spanish-dates.test`,
      `npm test` 59/281 (2 skipped), oxlint (warning preexistente
      `ConceptosTable`), `git diff --check`.

## Layout Registro Retributivo - 2026-08-13

- [x] Modal de detalle contenido en viewport (`max-w` + overflow-x hidden);
      chips de periodo con wrap; tablas internas con scroll horizontal.
      «Copiar resumen» eliminado en Personas y Cuadre.
- [x] Títulos h2 duplicados quitados de Personas, Cuadre, Agrupaciones,
      Historial y Ajustes. Inicio conserva «Comparativa Recibos vs Registro
      Retributivo».
- [x] «Análisis activo» en el pie de la sidebar local (y Sheet móvil).
      Dashboard ya no muestra esa tarjeta.
- [x] typecheck, page.test (2), `npm test` 58/278 (2 skipped), oxlint
      (warnings preexistentes), build, `git diff --check`.

## Registro Retributivo nativo - 2026-08-13

- [x] Feature en `/tools/registro-retributivo`: Inicio, Personas, Cuadre
      Reg., Agrupaciones, Historial y Ajustes. Sin asistente conversacional
      retributivo (grep limpio en `src/features/registro-retributivo`).
- [x] FormData: el payload local `./fuentes` pesa 13 051 814 bytes
      (21 PDFs = 12 920 361 + Excel = 131 453; 12,45 MiB) y supera el límite
      de clonado del Proxy Next (10 MB). El matcher de `proxy.ts` excluye
      solo `/api/registro-retributivo/analyze`. Auth sigue en el Route
      Handler. Tests: 401, multipart 1/N PDFs, body >10 MB y TypeError
      mapeado. Analyze con `./fuentes` produce personas, cuadre interno y
      hojas agrupadas, y persiste en SQLite de prueba.
- [x] Persistencia SQLite: repos `createRetributivoAnalysisRepository`,
      `createRetributivoSettingsRepository` y `createRetributivoStateRepository`
      (PATCH atómico). Backup/restore conserva un análisis. Migración `005`
      elimina `retributivo_assistant_records`. `DATABASE_SCHEMA_VERSION = 5`.
      `/fuentes/` en `.gitignore`; no versionado.
- [x] `AiExplanationPanel` / explain se conservan en Personas y Cuadre.
      Tab Ajustes/IA y el endpoint de modelos del asistente retributivo
      eliminados. `implemented: true` en `STANDALONE_TOOLS`.
- [x] setup, typecheck, oxlint, 58 archivos/278 pruebas (2 skipped), build,
      `git diff --check`. Origen `reg_retrib_cyc` intacto en
      `57fdf4366c6e30bdfdb98c97ebf3563199d18d9b`. Sin commit.

## Logo oficial + Acciones / Herramientas - 2026-08-13

- [x] `powermeta4-mark.svg` untracked movido con `Move-Item` a
      `public/brand/powermeta4-mark.svg` (sin `git mv`, sin duplicar, sin
      modificar el SVG).
- [x] `PowermetaLogo` es la única API de branding: compact = isotipo;
      normal = isotipo + wordmark `powermeta4`. Eliminado el mark inline cyan.
- [x] Inicio muestra Acciones (`TOOL_MODULES` / `TOOL_REGISTRY`). Registro
      Retributivo no aparece en launcher, buscador ni command palette.
- [x] Sidebar Herramientas consume solo `STANDALONE_TOOLS` (`Reg. Retrib.`).
      Breadcrumb de workspaces ERP: Acciones → `/home`.
- [x] lint, typecheck, tests, build, `git diff --check`.

## Branding sidebar + Registro Retributivo - 2026-08-13

- [x] Branch `feat/sidebar-branding-reg-retrib` desde `main` limpio.
- [x] `PowermetaLogo` sigue siendo la API única; el isotipo oficial quedó en
      `public/brand/powermeta4-mark.svg` (ver tarea siguiente).
- [x] Herramientas es un `Collapsible` de una sola superficie (no navega a
      `/tools`). En desktop colapsada, el icono Wrench expande la sidebar y
      abre el submenu.
- [x] `STANDALONE_TOOLS` + `SIDEBAR_TOOL_ITEMS`: `Reg. Retrib.`, ruta
      `/tools/registro-retributivo`, `implemented: false` y navegable.
- [x] Pantalla placeholder con título, badge `Próximamente` y copy de estado.
- [x] typecheck, oxlint, 45 archivos/177 pruebas, build y `git diff --check`.
- [x] Colocar el SVG oficial en `public/brand/powermeta4-mark.svg` y cambiar
      la fuente visual solo en `PowermetaLogo`.

## Columna «Usuario Meta4» (clave_Self) en el listado - 2026-08-12

- [x] `Meta4UserListItem.claveSelf` extraído de `clave_Self`; tercera columna
      ordenable/buscable en `/tools/users/list`.
- [x] typecheck, oxlint, 41 archivos/166 pruebas, build, y comprobación
      manual con sesión real (id `1746`, `vcruzt`, «Víctor Cruz Trueba»).

## Corrección: entidades XML numéricas sin decodificar - 2026-08-12

- [x] `decodeXmlEntities` decodifica ahora `&#xHH;`/`&#NN;` además de las
      cinco entidades XML predefinidas; aplicado en `toText` de
      `users/parser.ts` y `users/employee-detail-parser.ts`.
- [x] typecheck, 41 archivos/164 pruebas, y comprobación manual con sesión
      Meta4 real: `/tools/users/list` muestra «Antonio Ramón Sánchez Cortés
      Rodríguez» y otros nombres acentuados correctamente.

## Detalle de empleado Meta4 (CSP_POWER4_CONSULTA_ORO) - 2026-08-12

- [x] Módulo SOAP `CSP_POWER4_CONSULTA_ORO` (`ARG_EMP` únicamente, sin
      sociedad): `employee-detail-{soap,parser,service,types,errors}.ts` en
      `src/lib/meta4/users/`, reutilizando `normalizeRecordSets`,
      `buildFullName` y `escapeXml` ya existentes. Parser distingue nodos
      estructurales ausentes (`INVALID_RESPONSE`) de RecordSet vacío
      (`NOT_FOUND`, a diferencia del listado que trata vacío como válido) y
      separa el RecordSet anidado de correos (`Csp_Power4_Std_Email` →
      `Csp_Power4_Std_EmailRecordSet`) de los campos planos.
- [x] Server Action `getMeta4EmployeeDetailViewAction` en
      `src/app/actions/meta4-employee-detail.ts`: valida que el `employeeId`
      pertenece al listado de la sociedad activa (`listMeta4Users`) antes de
      consultar el detalle (defensa en profundidad, ya que la operación SOAP
      no lleva sociedad como argumento), construye secciones con mapa de
      etiquetas propio y formatea la fecha centinela `4000-01-01` como
      «Vigente».
- [x] `formatFieldValue`/`humanizeKey` extraídos a
      `src/lib/meta4/format-profile-field.ts` (no pueden vivir en un módulo
      `"use server"`) y reutilizados desde `meta4-profile.ts` sin cambio de
      comportamiento.
- [x] `UserDetailDialog` (Dialog grande, misma convención que Ajustes:
      secciones `dl` + bloque de correos) se abre al pulsar cualquier fila de
      `UsersListTable`; la fila mantiene su rol nativo de `row` (foco por
      teclado, `aria-label`, Enter/Espacio), sin overridear el rol con
      `role="button"` para no romper la semántica de tabla.
- [x] `META4_USERS_DETAIL_URL` en `.env.example`; corregidos los comentarios
      desactualizados de `META4_USER_PROFILE_URL`/`META4_USERS_LIST_URL` que
      aún decían «omit SOAPAction» pese a que ambos lo requieren
      (`SOAPAction: ""`, ya gestionado por `executeAuthenticatedSoap`); docs
      en `AGENTS.md`/`DESIGN.md`.
- [x] Ejecutar lint (`oxlint` limpio; `oxfmt --check` con hallazgos
      preexistentes en 219 archivos del repo, incluidos no tocados en este
      cambio — entorno sin config de oxfmt, no atribuible a este cambio),
      typecheck, 41 archivos/164 pruebas, build y `git diff --check`.
- [x] Comprobación manual con sesión Meta4 real (`JORGE.SALVADOR`): SOAP real
      contra `CSP_POWER4_CONSULTA_ORO` con `ARG_EMP=1013` (script `tsx`
      desechable) devolvió 71 campos y 3 correos en el orden real, con la
      fecha centinela `4000-01-01` intacta sin transformar; `/tools/users/list`
      renderizó 25 filas reales de CYC con `aria-label` correcto y sin
      errores en el log del servidor.
- [ ] No se pudo hacer clic real en una fila desde un navegador (sin
      Playwright ni navegador headless disponible en este entorno). La
      interacción de clic/teclado que abre el diálogo sí está cubierta por
      pruebas automatizadas con Testing Library (acción simulada), pero falta
      una comprobación visual en navegador real del diálogo con datos reales.

## Listado Meta4 de usuarios - 2026-08-12

- [x] Módulo SOAP `CSP_POWER4_USER_ALL` con sociedad solo desde
      `getMeta4OperationalContext()`, envelope, parser 1|N|0 RecordSets,
      dedupe por `id_Empleado` y servicio sin envolver errores de sesión.
- [x] Ruta `/tools/users/list` con Data Table (ID + nombre), búsqueda,
      ordenación, paginación 25 y estados debug/error/vacío.
- [x] Registro `users.consult` implementado; `META4_USERS_LIST_URL` en
      `.env.example`; docs AGENTS/DESIGN/README.
- [x] Ejecutar lint, typecheck, 36 archivos/137 pruebas, build,
      `git diff --check` y `git status --short`.
- [x] Post-review: separar `compareEmployeeIds` de SOAP/`fast-xml-parser`,
      cabecera «Nombre y apellidos», `server-only` en parser; revalidar lint,
      typecheck y tests focalizados de users (5/25).

## Meta4 society profile + Settings dialog - 2026-08-12

- [x] Migración `003_meta4_user_profile.sql` con perfil singleton, `society_code`
      y `DATABASE_SCHEMA_VERSION = 3` (`BACKUP_VERSION` permanece en 1).
- [x] Lookup CSP secuencial CYC→IBER→COLL con poster cookie-scoped, match
      estricto y errores tipados; endpoint provisional sin SOAPAction inventado.
- [x] Persistencia atómica de SoapSession + perfil cifrado + company de
      sociedad + LocalBrowserSession; repair single-flight post-migración.
- [x] Sociedad operacional solo vía `getMeta4OperationalContext()`; sidebar sin
      switcher; Settings como Dialog grande + `SettingsContent`.
- [x] Backups excluyen `meta4_user_profile`; DEBUG sin CSP; docs y suite de
      verificación actualizadas.
- [x] Ejecutar setup, lint, typecheck, 32 archivos/110 pruebas, build,
      `git diff --check`, `git status --short` y comprobación temporal de
      migraciones 001–003 con `integrity_check` / `foreign_key_check`.

## Autenticación DEBUG de desarrollo - 2026-08-11

- [x] Añadir `AuthMode`, `AuthContext`, `AuthView` y el resolutor server-only
      de sesión actual; el snapshot cliente contiene únicamente `auth` seguro.
- [x] Incorporar la migración aditiva SQLite `002_debug_auth_mode.sql` con
      `CHECK (auth_mode IN ('meta4', 'debug'))`, versión de esquema `2` e
      integridad/foreign keys verificados.
- [x] Implementar sesiones debug locales con nonce opaco hasheado, ID SQLite
      independiente y sin SOAP, DPAPI, tokens ni fallback a una SoapSession.
- [x] Mantener logout debug local y logout Meta4 global, incluyendo limpieza
      de cache, SoapSession y sesiones locales Meta4.
- [x] Bloquear SOAP antes de sesión operacional, DPAPI, renovación o red para
      cualquier contexto que no sea `meta4`.
- [x] Añadir el login debug condicionado por servidor, estado en sidebar y
      Ajustes, rutas locales y backups saneados.
- [x] Añadir pruebas unitarias, SQLite, rutas y UI con Testing Library,
      user-event y jsdom.
- [x] Corregir el falso rechazo de DEBUG con una única evaluación
      `isDebugAuthEnabled()`, error de infraestructura diferenciado y prueba
      integrada página/acción/SQLite.
- [x] Ejecutar setup temporal, lint, typecheck, 27 archivos/97 pruebas,
      build, `git diff --check` y comprobaciones controladas de login en
      desarrollo/producción.

## Implementación definitiva de persistencia local - 2026-08-06

- [x] Cortar la persistencia a `node:sqlite`/`DatabaseSync` con Node
      `>=24.15 <25`, sin dependencias SQLite nativas externas.
- [x] Centralizar `BACKUP_VERSION`, `DATABASE_SCHEMA_VERSION` y
      `BACKUP_DATABASE_PATH` en un único módulo server-only.
- [x] Crear migraciones SQL propias, `schema_migrations` con huellas de
      contenido, foreign keys, restricciones JSON/estado, ramas y bootstrap
      vacío de `Empresa local`.
- [x] Implementar transición única segura de la base heredada, repositorios
      explícitos, aislamiento por empresa, idempotencia y recuperación de
      mensajes `running`.
- [x] Mantener `ExternalStoreRuntime`, `Thread`, ramas persistentes,
      secuencias/generaciones obsoletas y streaming parcial acotado.
- [x] Implementar ZIP estricto, manifest exacto, snapshot coherente con lock
      de escrituras solo alrededor de `backup()`, saneamiento temporal,
      validación, sustitución atómica y rollback de base/uploads.
- [x] Mantener SOAP, DPAPI y cookies HttpOnly sin cambios funcionales.
- [x] Eliminar configuración, migraciones y artefactos generados del cliente
      ORM anterior.
- [x] Ejecutar la verificación final de `AGENTS.md`: `npm install`,
      `npm run setup`, lint, typecheck, tests, build, `git diff --check` y
      `git status --short`.

## Pendientes reales

- [ ] Comprobación manual de Meta4 real con credenciales válidas, conectividad
      y salida verificable. Las pruebas automáticas nunca llaman al proveedor.
- [ ] Ejecutar la verificación manual del chat global con las tres variables
      configuradas por el usuario.
- [ ] Incorporar permisos reales, invitaciones y administración completa de
      empresas.
- [ ] Implementar operaciones ERP externas pendientes.
- [ ] Añadir pruebas E2E en un entorno desplegado.

Las acciones ERP actuales son un catálogo local honesto; no simulan
conexiones, resultados ni operaciones externas.

## Nova + Home Command Center - 2026-08-12

- [x] Migrar shadcn de `radix-luma` a `radix-nova` vía CLI oficial; conservar
      tokens cian `b1temovYm`, Inter (`--font-inter`) y registro `@assistant-ui`.
- [x] Añadir componentes `empty` y `scroll-area` de shadcn.
- [x] Extender `searchTools` con nombre de módulo; eliminar acceso rápido del
      registro (`QUICK_TOOL_IDS` / `getQuickTools`).
- [x] Rediseñar `/home` como command center: paleta, dock de módulos, tarjetas
      compactas, actividad reciente y `Ctrl+K` acotado a herramientas en Inicio.
- [x] Ejecutar lint, typecheck, tests, build, `git diff --check` y
      `git status --short`.
