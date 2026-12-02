# Modo DEBUG con espejo local de PeopleNet

powermeta4 se puede usar **fuera de la máquina y sin conexión a PeopleNet**
entrando con el usuario `DEBUG`. En ese modo las lecturas y las escrituras de
PeopleNet no viajan a SQL Server: las responde un **espejo local** en SQLite con
las mismas tablas y una población inventada.

Un inicio de sesión Meta4 normal sigue hablando con la base real, aunque
`POWERMETA4_DEBUG_AUTH` esté activado.

## Cómo se usa

1. `npm run dev` (el espejo solo funciona con `NODE_ENV=development` y
   `POWERMETA4_DEBUG_AUTH=true`, que ya están en `.env`).
2. En `/login`, «Entrar en modo desarrollo».
3. A partir de ahí Inicio, el chat, los informes, las vistas de usuarios y el
   portal trabajan con los datos locales. La barra lateral avisa con
   «Datos locales de pruebas» y el origen de PeopleNet se muestra como
   `ESPEJO LOCAL (DEBUG)`.

Las pantallas de muestra que solo existen en la sesión de DEBUG (informes,
relación de informes/conceptos y las herramientas `debugOnly`) siguen
apareciendo: la comprobación compartida es `isDebugSession`
(`src/lib/auth/debug-session.ts`), que acepta tanto el modo `debug` como el
indicador de datos locales.

**No hay ninguna variable de entorno nueva.** Entrar con `DEBUG` es lo que
decide que powermeta4 trabaje contra el espejo; un login Meta4 borra la sesión
de `DEBUG`, así que los dos modos nunca conviven.

El fichero vive en `data/peoplenet-offline.sqlite` (fuera de git) y se crea y
siembra solo la primera vez que algo lo consulta. Si se cambia la siembra, el
espejo se rehace entero: es una base desechable.

## Qué contiene

| Pieza | Dónde |
| --- | --- |
| Esquema (330 tablas, 8.513 columnas) | `src/lib/peoplenet/offline/schema.generated.json` |
| Generador del esquema | `scripts/peoplenet-offline/generar-esquema.ts` |
| Traducción T-SQL → SQLite | `src/lib/peoplenet/offline/tsql.ts` |
| Pool y transacciones compatibles | `src/lib/peoplenet/offline/pool.ts` |
| Datos inventados | `src/lib/peoplenet/offline/seed*` |
| Comprobador | `scripts/peoplenet-offline/comprobar.ts` |

El esquema se genera **solo con metadatos ya versionados**: las columnas reales
de `docs/portal/implementacion/evidencias-vm/contracts.json` y el modelo del
alta (`src/lib/meta4/hire/direct/model.generated.json`). Las tablas se
descubren leyendo las sentencias del propio código, así que el espejo cubre lo
que powermeta4 consulta:

```
npm run peoplenet:offline-schema
```

### Datos

Ni un dato real de PeopleNet. La población son 12 fichas de CYC y 4 de IBER con
nombres, documentos (NIF con letra correcta), matrículas (`90001`…`95003`),
centros de coste, puestos y categorías inventados, más 24 periodos de nómina
(2025 y 2026). El usuario `DEBUG` es la matrícula `90001`, responsable de una
jerarquía de tres niveles, y tiene ficha en CYC y en IBER para poder cambiar de
workspace.

Las claves se generan **por nombre de columna**, no por tabla: cualquier
`ID_ORGANIZATION`, `SCO_ID_HR`, `STD_ID_COUNTRY` o `SSP_ID_CENT_COSTO` vale lo
mismo en todas las tablas, de modo que los `JOIN` de las sentencias originales
encuentran fila. Los catálogos, la plantilla `RECIBO`, el calendario de pagas,
los acumulados, la seguridad (`M4RDC_SEC_LOBJ`), los usuarios de aplicación y
el contador del alta se siembran con filas explícitas
(`src/lib/peoplenet/offline/seed/plans.ts`).

La auditoría (`AUC_*`) nace vacía: la llenan las escrituras de powermeta4.

## Traducción de T-SQL

El espejo recibe las mismas sentencias que PeopleNet y las traduce:

- `SELECT TOP n` → `LIMIT n` en el ámbito de esa `SELECT`.
- `CONVERT(varchar(n), fecha, 23 | 120)` → `substr` sobre la fecha ISO;
  `CONVERT`/`CAST` a texto, número o fecha con la afinidad correcta.
- `ISNULL` → `IFNULL`; `{d '4000-01-01'}` → literal.
- `GETDATE`, `LEN`, `LEFT`, `RIGHT`, `CHARINDEX`, `YEAR`, `MONTH`, `DAY`,
  `DATALENGTH`, `DB_NAME`, `SPACE`, `REPLICATE` como funciones de SQLite.
- `DATEPART(YY, x)` → `YEAR(x)`; `EOMONTH`, `DATEFROMPARTS` como expresiones.
- `OUTER APPLY (SELECT TOP 1 … )` → `LEFT JOIN` con subconsulta correlacionada
  en el `ON` (y `CROSS APPLY` → `JOIN`).
- `WITH` → `WITH RECURSIVE`, `INFORMATION_SCHEMA.COLUMNS` → tabla del espejo,
  `WITH (UPDLOCK, HOLDLOCK)` se descarta, `NEXT VALUE FOR [M4RDC_SEQUENCE]`
  numera una secuencia propia.
- `A + ' ' + B` concatena texto.

Las fechas se guardan como texto ISO y se leen y escriben en UTC, como el
controlador de SQL Server. Un entero viaja como entero para que las
comparaciones con columnas de texto encajen.

Si una sentencia usa algo que el espejo no reproduce, falla con un mensaje
explícito en lugar de devolver datos falsos. Si pide una tabla o una columna que
el diccionario versionado no traía, el espejo la crea vacía y avisa por consola.

## Escrituras

Las tres escrituras aprobadas (alta de personas, cambio de puesto o categoría y
las vistas de usuarios) usan el espejo igual que la base real, porque el pool,
la transacción y la petición salen de la misma fachada
(`src/lib/peoplenet/sql-surface.ts`): `createPeopleNetTransaction(pool)` y
`transaction.request()`. El ensayo deshace la transacción y la grabación la
confirma, **contra el espejo**. Con una sesión Meta4 real nada de esto cambia.

## Comprobación

```
npm run peoplenet:offline-check
```

Construye el espejo y ejecuta, solo con recuentos:

- el perfil del login y los diez lectores de Inicio (personas, alta, nómina,
  quinquenal, Primavera, resultados de nómina, registro retributivo);
- las pantallas de usuarios de aplicación, mantenimiento, «Impersonarse» y el
  cambio de puesto con una sesión DEBUG;
- las 15 sentencias del cuadre de nómina, las 13 de proyecciones y
  certificados y las 145 del registro del portal;
- un ensayo con transacción y `ROLLBACK` y la secuencia de la auditoría;
- el inicio de sesión de DEBUG completo sobre una base local temporal: sesión
  con sociedad, contexto operativo e identidad del portal.

Estado actual: todo responde. Las pruebas `src/lib/peoplenet/offline/*.test.ts`
cubren la traducción, el espejo construido en un directorio temporal y cuándo
se activa.

## Límites conocidos

- Los servicios SOAP del portal (`/services/*`) no tienen espejo: los apartados
  que dependen de ellos siguen mostrando su pendiente, como antes.
- El Registro Retributivo desde PeopleNet lee y responde, pero sus importes
  salen de un mapa de conceptos de muestra, no del cálculo completo de
  `SSP_PROCESS_ACUM`.
- Los PDF guardados en PeopleNet (recibos, certificados, proyecciones) no están
  en el espejo: las columnas `image` quedan vacías y la descarga avisa.
- El chat necesita internet para el modelo (`AI_BASE_URL`); las lecturas de
  PeopleNet que encadena ya son locales.
