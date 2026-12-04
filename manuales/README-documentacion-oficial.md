# Biblioteca de documentación pública para PowerMeta4

La biblioteca reúne originales oficiales para la futura integración documental de PowerMeta4. El inventario identifica cada documento y los archivos descargados. El informe de cobertura recoge las fuentes, las incidencias y las ediciones oficiales que permiten cubrir un enlace retirado o un formato inaccesible.

| Ruta                      | Contenido                                                                                                                      |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `oficiales/`              | Manuales PeopleNet y Meta4. Su inventario histórico se mantiene en `README.md`.                                                |
| `normativa/`              | Normas y códigos electrónicos, agrupados por materia, estado de vigencia y año cuando constan. Incluye la legislación europea. |
| `organismos/`             | Guías y manuales, modelos, boletines, calendarios, plantillas y especificaciones, agrupados por organismo y serie.             |
| `convenios/`              | Publicaciones y revisiones de convenios, identificadas por código y ámbito cuando la fuente los facilita.                      |
| `jurisprudencia/`         | Resoluciones oficiales seleccionadas por tribunal y año.                                                                       |
| `inventario-oficial.json` | Catálogo de documentos y formatos con procedencia, ruta, fechas, tamaño y SHA-256.                                             |
| `cobertura-oficial.json`  | Páginas revisadas, Noticias RED por año, alternativas oficiales y descargas pendientes con enlace, pasos y carpeta.            |

### Cobertura a 4 de diciembre de 2026

El corpus público contiene 1.919 documentos y ediciones, 2.395 archivos únicos y 2.267.773.226 bytes. El inventario registra 155 duplicados evitados. Se han añadido 431 documentos netos desde la primera recopilación. Los 439 PDF de PeopleNet conservan su propio inventario. En conjunto, los archivos catalogados suman 2.834 archivos y 2.516.115.762 bytes.

- **Convenios.** 187 publicaciones. Hay 155 del BOE y 32 de boletines autonómicos y provinciales de Madrid, Granada, Cuenca, Andalucía, Cataluña y la Comunitat Valenciana. Incluyen textos, tablas salariales, acuerdos, revisiones y correcciones. REGCON permitió contrastar el código y el enlace a la publicación provincial de hostelería de Cuenca.
- **Jurisprudencia.** 85 publicaciones. El Tribunal Constitucional aporta 22, el Tribunal Supremo 15, la Audiencia Nacional 13, los tribunales superiores de justicia 3 y el TJUE 32. Los diarios oficiales indican cuándo se publica solo el fallo o un decreto procesal. En el buscador del CENDOJ se permite la consulta particular y se restringen la descarga masiva y la reutilización para bases de datos.
- **Organismos.** Se incorporaron los modelos de contrato del SEPE, sus anexos, llamamientos y prórrogas, y los 20 modelos del Plan de Recuperación en cinco lenguas. El corpus también contiene documentación de prestaciones de la sede electrónica, guías Delt@, notas del INSST, publicaciones de la ITSS y formatos de la TGSS y de la Unión Europea. Se añadieron el Real Decreto 723/2026 y el Reglamento (UE) 2026/2359.

La revisión del 3 de diciembre incorporó los seis archivos pendientes de Certific@2, impresos de prestaciones y la plantilla colectiva del Mecanismo RED. El catálogo oficial de publicaciones aportó cinco ediciones históricas, cuatro fichas de presentación y una guía de bonificaciones completa de julio de 2020.

La revisión del 4 de diciembre incorporó 32 documentos y ediciones y cerró las 32 incidencias de descarga restantes. Se guardaron 22 copias HTML del SEPE, incluidas las dos guías y todos sus capítulos, actualizados a noviembre de 2026. La captura conserva las secciones, tablas, enlaces y datos editoriales. [Guía de Contratos del SEPE](https://www.sepe.es/HomeSepe/que-es-el-sepe/comunicacion-institucional/publicaciones/publicaciones-oficiales/listado-pub-empleo/guia-contratos.html) · [Guía de Bonificaciones y Reducciones del SEPE](https://www.sepe.es/HomeSepe/que-es-el-sepe/comunicacion-institucional/publicaciones/publicaciones-oficiales/listado-pub-empleo/bonificaciones-reducciones-contratacion-laboral.html)

También se recuperaron el PDF íntegro de la NTP 1231, el directorio de órdenes de protección del CGPJ y cinco copias archivadas de originales oficiales. El FR.104 editable y las cuatro guías de la ITSS figuran como históricos. Dos referencias antiguas de prestaciones están cubiertas por el impreso vigente del SEPE y la referencia de septiembre de 2020 de CASIA remite a la edición oficial de diciembre de 2026. El informe conserva las equivalencias y las incidencias de páginas de descubrimiento. La ausencia de descargas pendientes se refiere a los documentos identificados en el informe.

### Procedencia y vigencia

La publicación oficial y el texto consolidado tienen representaciones distintas. Los consolidados del BOE son de carácter meramente informativo. Su XML conserva las versiones que el BOE publica por bloque. Para la vigencia de cada norma se emplean los indicadores y la fecha de entrada en vigor declarados en la fuente. Las fechas desconocidas se guardan como `null`. Guías, notas técnicas, boletines y formularios conservan su propio tipo documental.

La vigencia y el ámbito de cada convenio deben comprobarse en su texto, sus revisiones y REGCON. El ámbito de publicación del diario ayuda a localizarlo. La asignación a una empresa concreta depende del ámbito funcional, territorial y personal del convenio.

El inventario conserva fuentes alternativas, formatos y revisiones. Cuando dos descargas son idénticas, ambas apuntan al mismo archivo por SHA-256. El original se guarda con un nombre descriptivo y un sufijo de huella que evita colisiones.

En `condiciones` figura el aviso de reutilización cuando se ha identificado. Un valor `null` deja pendiente esa comprobación antes de integrar la fuente. Las condiciones particulares pueden constar en el propio original.

### Biblioteca disponible en GitHub

El repositorio contiene el inventario y el informe completos. Git LFS almacena 2.309 originales redistribuidos, que suman 1.561.439.903 bytes. `publicacion-github.json` relaciona las 86 copias conservadas fuera de la distribución actual, identifica el motivo por grupo y permite localizar el enlace oficial de cada una. Una descarga completada en el informe indica disponibilidad en la biblioteca local.

[`reutilizacion-revisada.json`](reutilizacion-revisada.json) registra la decisión, las fuentes y el SHA-256 de los 31 archivos revisados. Los calendarios del PAG conservan las listas textuales y la página de cada territorio. Cuatro copias de guías de la ITSS se recuperan desde el índice local con atribución. Las capturas históricas del SEPE documentan la presentación de las guías. El RSS queda como referencia de descubrimiento y la edición BOE del reglamento europeo está cubierta por su representación PDF. Los dos originales judiciales con datos identificativos y el libro de Osalan con derechos de terceros sin verificar quedan fuera de la distribución actual y del índice.

En un checkout de GitHub, instala Git LFS si hace falta y ejecuta estos comandos desde la raíz:

```powershell
git lfs pull
npm run corpus:oficial -- verificar --publicados
```

El verificador usa los SHA-256 del inventario y puede funcionar sin el estado de trabajo del recolector. Los comandos de actualización del inventario se ejecutan desde la copia de recopilación, que conserva dicho estado.

Las copias conservan la procedencia y la fecha de edición o actualización cuando consta. Los consolidados del BOE son textos informativos. La redistribución por PowerMeta4 es independiente de los organismos de origen y cada documento conserva sus propias condiciones.

- Fuente de los datos: Agencia Estatal Boletín Oficial del Estado. [Portal del BOE](https://www.boe.es/) · [Condiciones](https://www.boe.es/informacion/aviso_legal/index.php)
- Origen de la documentación de empleo, cotización y prevención: SEPE, Seguridad Social, INSST, Ministerio de Trabajo y OEITSS. Las ediciones web conservadas se identifican en el inventario. [SEPE](https://www.sepe.es/HomeSepe/mas-informacion-contacto/aviso-legal) · [Seguridad Social](https://www.seg-social.es/wps/portal/wss/internet/InformacionUtil/596) · [INSST](https://www.insst.es/informacion-general/aviso-legal) · [Ministerio de Trabajo](https://www.mites.gob.es/es/datosabiertos/index.htm) · [OEITSS](https://oeitss.gob.es/aviso-legal.html)
- Manual práctico cedido gratuitamente por la Agencia Tributaria. Publicación informativa cedida gratuitamente por la Agencia Tributaria. [Condiciones de cesión](https://sede.agenciatributaria.gob.es/Sede/condiciones-uso-sede-electronica/aviso-legal/cesion-manuales-programas-ayuda.html)
- Origen del material europeo: Unión Europea y Tribunal de Justicia de la Unión Europea. [EUR-Lex](https://eur-lex.europa.eu/content/legal-notice/legal-notice.html) · [TJUE](https://curia.europa.eu/site/jcms/d2_5167/es/derechos-de-autor)

### Recopilar y verificar

Desde la raíz del proyecto, con la versión de Node declarada en `package.json`:

```powershell
npm run corpus:oficial -- descubrir
npm run corpus:oficial -- descargar
npm run corpus:oficial -- verificar
```

`todo` ejecuta descubrimiento y descarga. `resumen` regenera los dos JSON a partir de las descargas registradas. `descubrir --fuente "Noticias RED"` permite recorrer una familia. `descargar --fuente TGSS` filtra por organismo o subcategoría. Una nueva ejecución de `descargar` retoma descargas pendientes sin volver a bajar originales registrados. Con `--actualizar` vuelve a consultar los archivos seleccionados y guarda las ediciones cuyos bytes cambian. Las condiciones aplicables se consultan en el portal de origen. El recolector usa rutas públicas y conserva los archivos con sus bytes originales.

`descargar --lote <archivo.json>` admite candidaturas concretas y copias obtenidas mediante el navegador. El objeto JSON contiene `candidatos` y, si procede, `copiasLocales`. Cada copia indica `candidato`, la `ruta` temporal del archivo descargado y la `urlFinal` oficial. El comando aplica a la copia las mismas comprobaciones de formato, huella y deduplicación, y registra el destino de forma automática.

Las capturas del SEPE se registran como `edicion-web-sepe`. Para un original retirado, `copia-de-archivo` identifica un PDF preservado por Internet Archive. El recolector comprueba que la captura corresponde a la URL oficial del candidato y registra la dirección original y la archivada. La fecha de captura se indica en la nota del inventario.

La descarga valida la estructura de cada formato antes de guardar sus bytes. `verificar` recalcula el tamaño y SHA-256 y comprueba que las rutas de los originales y el inventario coincidan.

Para cada incidencia de descarga, `cobertura-oficial.json` conserva el enlace de origen, el de descarga, el formato, la carpeta de destino, los pasos y el motivo. `incidenciasCubiertasPorPublicacionOficial` vincula la incidencia con una edición íntegra incorporada al inventario. `intentosDeAmpliacionSinArchivo` conserva el historial de búsquedas adicionales que no produjeron archivos.

Cuando un enlace de descarga del INSST devuelve la nota técnica íntegra en su propia página, el inventario guarda ese HTML oficial. `edicionesConFormatoAlternativo` conserva el enlace que anunciaba el PDF y el formato que entregó el portal.

### Entrada de mantenimiento de PeopleNet

El comando `preparar-peoplenet` copia `oficiales/` y el README histórico a `data/entrada-peoplenet/` con las mismas rutas internas. Para una futura ingesta de los manuales existentes, pasar esa carpeta al parámetro `--source` de `kb:ingest`. El directorio `manuales/` completo contiene formatos que la ingesta actual no admite. La recopilación usa su propio estado local y sus comandos son independientes del RAG. El [prompt de integración](PROMPT-INTEGRACION-RAG.md) reúne el alcance y las comprobaciones para la siguiente fase.
