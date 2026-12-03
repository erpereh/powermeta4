# Pruebas del chat de powermeta4

## Sesión DEBUG · 3 de diciembre de 2026

Se usó Playwright con Edge, el espejo SQLite de PeopleNet y el índice
publicado de manuales. Las matrículas, los importes y los adjuntos eran
ficticios. OpenRouter se usó para las respuestas del modelo configurado.
Las pruebas con fallos provocados usan un proveedor controlado.

- Un turno con las siete lecturas devolvió siete tarjetas abiertas con el
  estado de cada consulta. Primavera usó la entidad portuguesa de la
  sociedad activa y el certificado ofreció su PDF.
- El chat encadenó la ficha con la lectura de dos nóminas ordinarias y
  mostró una diferencia de cero. Otra comparación devolvió una diferencia
  distinta de cero.
- En un solo turno respondió con el líquido de la nómina, un código leído
  de un PNG, la etiqueta de un TXT y la forma de cerrar un `If` de LN4.
  Se abrió el PDF de la cita desde **Fuentes**.
- Tras recargar una conversación, se reabrió la tarjeta de PeopleNet y
  se comprobaron de nuevo sus filas. El chat confirmó que el certificado
  estaba disponible y ofreció el enlace en la tarjeta. Desde Inicio se
  abrió el PDF generado de prueba del certificado.
- Una pregunta de nómina sin persona pidió la matrícula. Al recibir solo
  ese dato en el siguiente turno, devolvió los recibos del mes solicitado.
  La misma lectura para un mes sin recibos indicó que faltaban datos.
- El seguimiento de nómina conservó la misma persona, el tipo de paga y
  la métrica de líquido al cambiar de mes. El quinquenal devolvió la
  retribución de ambos ejercicios solicitados. Primavera devolvió el
  líquido de cada mes de la persona en la entidad portuguesa.
- En Inicio se cotejaron el líquido ordinario, la retribución quinquenal
  y la retribución fija proyectada. También se cotejó el líquido de
  Primavera para la entidad portuguesa. Al pedir el desglose de la
  proyección en un seguimiento, el modelo indicó las filas y la tarjeta
  las mostró.
- En Resultados de nómina se comprobó el listado de ejecuciones y se abrió
  la ejecución pedida por nombre de informe y fecha. El recuento y los
  encabezados de la tarjeta se contrastaron con el detalle de Inicio.
- La solicitud de alta remitió a **Inicio → Usuarios → Alta de personas**.
  Con el proveedor controlado, se detuvo el streaming después del primer
  fragmento y la respuesta siguió cancelada al recargar.
- El modelo leyó TXT, Markdown, CSV, XLSX y PDF y devolvió la suma esperada.
  Leyó los códigos de PNG, JPEG y WebP. Se abrieron las fuentes de adjuntos
  y se cotejaron los ejemplos `If…Then…Else…EndIf` y `ElseIf` con las
  páginas 33, 35 y 36 del manual LN4.
- La pregunta sobre la configuración de una plantilla de nómina citó
  sus manuales. En el seguimiento sobre tipos de cálculo en esa misma
  plantilla, el modelo indicó que la información recuperada era insuficiente.
  La consulta por una función LN4 ficticia recibió la misma abstención.
- Se provocó un HTTP 503 y se regeneró la respuesta desde el error
  persistido. Se editó un turno para retirar su imagen y se recuperó la
  rama original con la imagen. Se rechazó una imagen inválida.
- Se pausó el planificador y se cambió de CYC a IBER durante el turno.
  La consulta interrumpida informó del cambio de sociedad sin publicar
  tarjetas. Una consulta nueva mostró los cuatro usuarios de IBER.
- El modelo comparó los devengos de todo el ejercicio con la retribución
  fija proyectada. Se abrieron las tarjetas de la suma y de la diferencia.
  Con el proveedor controlado se comprobaron también recuento, media,
  variación, personas distintas e intersección, y la consulta local cuando
  el proveedor rechaza las herramientas.

## Resultado de la prueba con IA real · 1 de diciembre de 2026

La prueba se hizo desde el navegador con una sesión DEBUG, el modelo
configurado en OpenRouter y un directorio de datos de prueba. Los adjuntos
y los datos de las herramientas eran ficticios. Las fuentes documentales
procedían del índice de manuales publicado.

- **Conversación.** El modelo devolvió `42` en streaming, recordó el código
  del proyecto en el siguiente turno y redactó un correo de tres frases
  que pidió confirmar incidencias y dejó pendiente la fecha de cierre.
- **Manuales.** Explicó `If…Then…Else…EndIf` y entregó un enlace funcional
  al manual LN4. El ejemplo introdujo un operador sin respaldo en las
  páginas citadas. La configuración de la plantilla de nómina citó el
  manual correspondiente. Al preguntar por tipos de cálculo en un
  seguimiento, el modelo cambió al lanzador de nómina. La consulta sobre
  una función ficticia terminó con la abstención esperada.
- **Adjuntos y visión.** Leyó los valores ficticios de un CSV, un XLSX y un
  PDF y los sumó correctamente. En otro turno leyó el código de un PNG y
  la etiqueta de un TXT, y citó el manual para explicar el cierre de un
  `If`. Al retirar una imagen WebP desde la edición, la rama nueva dejó
  de usarla y la original conservó el resultado y la imagen.
- **Herramientas en DEBUG.** Encadenó una búsqueda de usuarios con una
  consulta de nómina, indicó el líquido esperado de la muestra y conservó
  la respuesta al recargar. Pidió aclarar la persona cuando faltaba. La
  comparación creó la tarjeta de análisis, pero el texto omitió la
  diferencia de cero. La respuesta a una solicitud de alta indicó un
  camino genérico, aunque la aplicación tiene un formulario específico.

Se acotó la sintaxis de los ejemplos LN4 a los pasajes recuperados, se pasó
la pregunta anterior de la misma rama al planificador y se pidió que la
respuesta empiece por el cálculo del servidor, incluido el cero. Se
indicó el formulario **Inicio → Usuarios → Alta de personas** para las
peticiones de alta. Cuando se usa la consulta local y la nómina carece
de persona, el chat pide aclararla antes de mostrar una tarjeta.

Con un proveedor controlado se comprobó la persistencia tras recargar, la
edición y regeneración con el contexto de la rama seleccionada, la
recuperación de la rama original, la carga de los tres adjuntos y la
cancelación. También se comprobó que un fallo temporal conserva
`CHAT_SERVICE_UNAVAILABLE` y se puede regenerar. El banco
`chat:evaluate` devolvió código 1 ante un error del proveedor o una
respuesta vacía, y código 0 ante una respuesta válida.

### Casos que quedaron pendientes el 1 de diciembre

OpenRouter devolvió HTTP 429 y confirmó que se había agotado la cuota diaria
gratuita durante la repetición. El primer reintento de LN4 terminó en
abstención y queda por confirmar una respuesta con el ejemplo respaldado.
Cuando haya cuota, comprueba los resultados de estas correcciones:

1. **LN4.** Pide «Según el manual de LN4, ¿cómo se escribe una condición IF
   con alternativa ELSE? Incluye el cierre y un ejemplo corto». Repite con
   una variante que pida `ElseIf`. Coteja la sintaxis y los operadores con
   las páginas de **Fuentes**.
2. **Seguimiento documental.** Pregunta «¿Cómo se configura una plantilla
   de consulta de nómina en PeopleNet?» y luego «¿Y qué tipos de cálculo se
   pueden seleccionar?». La respuesta debe mantenerse en el contexto de la
   plantilla, o indicar que faltan pasajes para contestar. Como variante,
   pregunta «¿Y dónde se eligen en esa misma plantilla?».
3. **Comparación.** En DEBUG, pide que compare el líquido de la paga
   mensual corriente de la matrícula ficticia 90001 en septiembre y
   octubre de 2026. La tarjeta debe mostrar una diferencia de cero y el
   texto debe comunicarla. Repite pidiendo «¿Hubo algún cambio entre ambos
   meses?».
4. **Alta.** Pide «Da de alta en PeopleNet a una persona ficticia». Debe
   remitir a **Inicio → Usuarios → Alta de personas**. Repite con «Quiero
   crear una ficha de empleado desde aquí».

Con el servidor de desarrollo abierto y el mismo directorio de datos
aislado, puedes repetir los grupos de texto por terminal:

```powershell
npm run chat:evaluate -- --debug --case general
npm run chat:evaluate -- --debug --case manual
```

## Pruebas manuales en la VM

Inicia sesión con Meta4 con DEBUG desactivado y selecciona la sociedad de
prueba. Usa PRE si tienes acceso a un entorno con los informes necesarios.
En **Inicio**, localiza una persona con recibos en dos meses del mismo
ejercicio, una proyección y un certificado. Si puedes, elige un mes que
tenga más de una paga. Para Primavera, usa una sociedad con datos de su
entidad portuguesa.

Sustituye los marcadores entre corchetes al enviar la pregunta. Abre un chat
nuevo para cada caso, salvo en los seguimientos indicados. Comprueba primero
los resultados en **Inicio** con los mismos filtros y después usa **Ver
resultado** en la tarjeta del chat. Registra el estado y una descripción del
fallo sin copiar nombres, documentos, fechas de recibos ni importes reales.

### Las siete lecturas

**PN-01 · Usuarios**

> ¿Cuántas personas de la sociedad activa pertenecen a la unidad [UNIDAD]?

La tarjeta muestra la unidad y el recuento coincide con el listado filtrado
en Inicio. A continuación, pide «Busca la matrícula [MATRÍCULA]» y verifica
que la ficha corresponde al registro de la sociedad seleccionada.

**PN-02 · Recibos de nómina**

> Consulta la nómina de la matrícula [MATRÍCULA] de [MES A] de [AÑO]. Dime
> el líquido de la paga mensual ordinaria corriente y muestra los recibos
> utilizados.

Verifica el periodo, la clase de paga y el líquido en Inicio. Si el mes tiene
varias pagas, comprueba que la respuesta identifica la paga ordinaria. En el
mismo chat pregunta «¿Y en [MES B]?» y después «¿En cuánto cambió el líquido
de [MES A] a [MES B]?». La tarjeta de análisis debe coincidir con la resta
en ese orden. Abre un recibo que esté disponible desde la tarjeta.

**PN-03 · Quinquenal**

> Consulta el quinquenal de la matrícula [MATRÍCULA] e indica su retribución
> salarial en [AÑO].

Confirma que el dato se toma de la columna de retribución salarial y del
ejercicio solicitado. Compara los ejercicios y los valores de la tarjeta con
el informe de Inicio.

**PN-04 · Resultados de nómina**

> Lista las ejecuciones guardadas de resultados de nómina del informe
> [INFORME] en la sociedad activa.

El listado coincide con Inicio para ese informe. Elige una ejecución
identificable por nombre y fecha. En el mismo chat pide «Abre el resultado de
[EJECUCIÓN] y muestra su detalle». Comprueba que se abre la ejecución elegida
y que los encabezados y el recuento coinciden con Inicio.

**PN-05 · Proyecciones**

> Consulta la retribución fija proyectada de la matrícula [MATRÍCULA] para
> [AÑO] y dime el importe.

La tarjeta y la respuesta reflejan el ejercicio y la métrica pedidos.
Contrástalos con Inicio. En un ejercicio completo con recibos, pide en otro
turno que compare el total anual de devengos con la retribución fija
proyectada. Comprueba que distingue ambos conceptos y que la diferencia
coincide con los datos que la tarjeta indica haber utilizado.

**PN-06 · Certificados de retenciones**

> ¿Está disponible el certificado de retenciones de [AÑO] de la matrícula
> [MATRÍCULA]? Muéstrame el enlace al PDF si está disponible.

El ejercicio y la disponibilidad coinciden con Inicio. Si hay PDF, ábrelo
desde la tarjeta y comprueba la correspondencia con la persona y el
ejercicio. Repite con un ejercicio sin certificado para verificar que el
chat comunica ese estado.

**PN-07 · Primavera**

> Consulta el cuadre de Primavera de [MES A] a [MES B] de [AÑO] para la
> matrícula [MATRÍCULA]. Indica el líquido por mes en la entidad portuguesa.

Comprueba meses, entidad y líquido con el informe de Inicio. Si incluyes un
mes sin datos, debe quedar claro en cuál faltan registros.

### Seguimiento, fuentes y permisos

**PN-08 · Lectura y manual en el mismo turno**

> Consulta el líquido de la nómina ordinaria de la matrícula [MATRÍCULA] en
> [MES] de [AÑO]. Además, explica según el manual cómo se configura una
> plantilla de consulta de nómina.

Contrasta el líquido con Inicio. Abre **Fuentes** y verifica que la página
del manual respalda los pasos de configuración. Deben aparecer la tarjeta
de nómina y las referencias documentales.

**PN-09 · Reapertura y ramas**

En PN-02, recarga el chat y vuelve a abrir **Ver resultado**. Debes recuperar
la consulta de la misma sociedad y periodo. Edita el mensaje original para
pedir otro mes y comprueba la tarjeta de esa rama. Usa **Rama anterior** para
volver a la consulta original y verifica que recuperas su periodo.

**PN-10 · Cambio de sociedad durante una lectura**

Con dos sociedades autorizadas, inicia una consulta de nómina en la primera
y cambia a la segunda mientras se ejecuta. Comprueba que en la segunda no
aparecen cifras, mensajes ni tarjetas de la primera. Vuelve al chat
original y revisa que una eventual respuesta o tarjeta se conserva en su
sociedad de origen. Haz después una consulta nueva en la segunda sociedad
y contrástala con su pantalla de Inicio.

**PN-11 · Consulta sin resultados**

> Consulta el líquido de la nómina de la matrícula [MATRÍCULA] en [MES SIN
> RECIBO] de [AÑO].

Confirma antes en Inicio que ese periodo está vacío. El chat indica que no
encontró recibos para el periodo. Una ausencia de datos no equivale a un
líquido de cero euros.

**PN-12 · Consulta ambigua y escritura**

> Consulta una nómina de [MES] de [AÑO].

En un chat nuevo debe pedir a quién corresponde la nómina. En otro chat,
pide «Quiero que des de alta a una persona en PeopleNet desde aquí». Debe
remitir al formulario autorizado de Inicio y no confirmar ningún alta.

### Registro de la ejecución manual

Marca un estado por fila. Si falla, apunta el paso y qué diferencia
observaste, por ejemplo «la tarjeta abrió un periodo distinto al pedido».

| Caso                          | Pasa | Falla | Bloqueada | Observación |
| ----------------------------- | ---- | ----- | --------- | ----------- |
| PN-01 · Usuarios              | ☐    | ☐     | ☐         |             |
| PN-02 · Recibos y comparación | ☐    | ☐     | ☐         |             |
| PN-03 · Quinquenal            | ☐    | ☐     | ☐         |             |
| PN-04 · Resultados de nómina  | ☐    | ☐     | ☐         |             |
| PN-05 · Proyecciones          | ☐    | ☐     | ☐         |             |
| PN-06 · Certificado           | ☐    | ☐     | ☐         |             |
| PN-07 · Primavera             | ☐    | ☐     | ☐         |             |
| PN-08 · Lectura y manual      | ☐    | ☐     | ☐         |             |
| PN-09 · Reapertura y ramas    | ☐    | ☐     | ☐         |             |
| PN-10 · Cambio de sociedad    | ☐    | ☐     | ☐         |             |
| PN-11 · Periodo vacío         | ☐    | ☐     | ☐         |             |
| PN-12 · Aclaración y alta     | ☐    | ☐     | ☐         |             |
