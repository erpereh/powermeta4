# Cambio de puesto o categoría en PeopleNet

Cómo lo hace Meta4 y cómo lo reproduce powermeta4 en
«Cambiar puesto o categoría» (`/tools/users/cambio-puesto`).

Fuentes: diccionario Meta4 leído en la VM (solo `SELECT` de `M4RCH_*`,
`M4RDC_*`, `M4SCO_PM_TYPE*`), reglas LN4 de `M4RCH_RULES3` y el JSP del
asistente del portal del responsable (`clon_portal/portal/mss_g3/smco_pm_wz_job_pos.jsp`).

## No es un campo, es un movimiento de personal

En PeopleNet el puesto y la categoría de una persona viven en los **históricos
del rol**, y se cambian con el tipo de **«Modificación del empleado»** `02`
«Cambio de puesto/posición» (`M4SCO_PM_TYPE`):

| Columna | Valor |
| --- | --- |
| `ID_ORGANIZATION` | `CO01` (configuración estándar, compartida) |
| `SCO_ID_PM_TYPE` | `02` |
| `SCO_N_PM_TYPEESP` | Cambio de puesto/posición |
| `SCO_ID_FILTER` | `3` (el movimiento se aplica a un **rol**) |
| `SCO_IND_NEEDS_DATE` | `1` (pide fecha) |
| `SCO_IND_ALLOWS_UPDATE` | `1` |
| `SCO_ID_PRS` | `SRCO_PA_PM_WZ_JOB_POS` |
| `SCO_URL` | `/mss_g3/smco_pm_wz_job_pos.jsp` (petición del responsable) |

El otro tipo configurado es `01C` «Baja y creación de nuevo periodo».

## La cadena que ejecuta Meta4

El motor `SRSP_PA_MODIFICATION` **reutiliza el asistente del alta**
`SRCO_PA_MN_HIRE`. Orden de `M4SCO_PM_TYPE_CAT` para el tipo `02`:

| Orden | Categoría | T3 | Qué hace |
| --- | --- | --- | --- |
| 10 | `SRCO_PM_PAYROLL_LOCK` | `SRCO_PA_MODIFICATION` | comprueba el bloqueo de nómina |
| 20 | `PM_BEFORE_LOAD` | `SRCO_PA_MN_HIRE` | marca que viene de una modificación |
| 30 | `PM_CHANGE_JOB-POS_BEFORE_LOAD` | `SRCO_PA_MN_HIRE` | fija las propiedades del cambio |
| 40 | `LOAD_HIRE` | `SRSP_PA_MN_HIRE` | carga el periodo y el rol principal elegidos |
| 50 | `PM_CHANGE_JOB-POS_BEFORE_SAVE` | `SRCO_PA_MN_HIRE` | decide rol nuevo o actualización |
| 60 | **`SAVE_HIRE`** | `SRSP_PA_MN_HIRE` | graba |

`SAVE_HIRE` es la misma categoría que ya replica el alta directa, así que
powermeta4 reutiliza su modelo (`npm run hire:model`,
`src/lib/meta4/hire/direct/model.generated.json`): de él salen las tablas del
ámbito del rol, sus columnas y su auditoría.

## Las reglas LN4 traducidas

`SRCO_PA_HIRE.SRCO_PM_SET_PROPS_CHANGE_J_P` (antes de cargar):

```
SRCO_PA_HIRE_WIZ_PAY_VALUES.SRCO_PM_CH_JOB_POS_CONTROL_PAY = 1
SRCO_PM_CONTROL_MAIN_ROLE = 1
```

El rol conserva su condición de rol principal.

`SRCO_PA_HIRE.SRCO_PM_VAL_NEW_ROLE_JOB_POS` (antes de grabar):

```
If SRCO_PA_HIRE_WIZ_ORG.SCO_DT_START <> SRCO_ARG_DT_HIRE Then
    SRCO_HI_LOAD_ROLE = M4_FALSE   // rol nuevo
Else
    SRCO_HI_LOAD_ROLE = M4_TRUE    // actualiza el rol
Endif
SRCO_HI_LOAD_PERIOD = M4_TRUE      // el periodo siempre se actualiza
```

Es decir: **si la fecha de corte no coincide con el inicio del rol se crea un
rol nuevo; si coincide se actualiza el que hay. El periodo nunca se crea.**
`SRCO_PA_HIRE.SRCO_PM_SET_IS_FROM_PERS_MOD` añade
`SRCO_HI_IS_HISTORICAL_IMPORT = 1`: la grabación es un cambio de históricos.

`SRCO_PA_MODIFICATION.SRCO_VAL_PAYROLL_LOCK` compara la fecha del movimiento
con `SCO_AUTO_REVISION!SCO_RUN_PAYS.SCO_GET_LOCKED_DATE(matrícula, periodo, rol)`
y rechaza el cambio si la fecha de bloqueo es igual o posterior. No cambia
ningún valor: solo decide si se puede grabar en esa fecha.

Ese control **depende de un parámetro de aplicación**. `SCO_PARAM_LOCKED_PAYS`
lee `CONFIGURATION / SCO_PAYROLL / SCO_MNG_LOCKED_PAYS` de `M4RAV_APP_VALUE` y,
cuando el parámetro no existe, vale `"0"` (fallback explícito del LN4, bug
0180360). Con `"0"`, `SCO_GET_LOCKED_DATE` devuelve `M4_MINUS_INF` y la
validación da `M4_SUCCESS` siempre. Con un valor distinto de `0` entran
`SCO_PARAM_CLOSED_PAYS` (`SCO_SAVE_CLOSED_LOCKED_PAYS`: 0 ninguna,
1 bloqueadas, 2 cerradas, 3 ambas) y las lecturas de pagas cerradas
(`SCO_PY_HR_PAY_CLOSED`), bloqueadas (`SCO_PY_HR_LOCKED_BY_HR`) y de baja
(`SCO_PY_HR_LOCKED_TERM`), que son sentencias largas sobre `STD_HR_PERIOD` y
sus asignaciones de paga.

powermeta4 lee el parámetro (`payroll-lock.ts`): si Meta4 no controla el
bloqueo no dice nada, y si está activado avisa de que esa comprobación no se
reproduce. En la instalación actual la sección `CONFIGURATION / SCO_PAYROLL`
no existe, así que el control está inactivo.

## Tablas del ámbito del rol

Lo que «va de la mano»: puesto, categoría, unidad organizativa, ubicación y
centro de coste son tramos del **mismo rol** y se graban en la misma operación.
En CYC el puesto arrastra además su agrupación de categoría.

| Dato | Tabla | Vigencia | Valor | Motivo |
| --- | --- | --- | --- | --- |
| Puesto | `M4SCO_H_HR_JOB` | `SCO_DT_START` / `SCO_DT_END` | `SCO_ID_JOB_CODE` | — |
| Posición | `M4SCO_H_HR_POS_COM` | `SCO_DT_START` / `SCO_DT_END` | `SCO_ID_POSITION` | `SCO_ID_REASON_CHAN` |
| Categoría | `M4SSP_H_CATEGORIA` | `SSP_FEC_INICIO` / `SSP_FEC_FIN` | `SSP_ID_CATEGORIA` | `SSP_ID_MOTIVO_CAMB` |
| Unidad organizativa | `M4SCO_H_HR_WUNIT` | `SCO_DT_START` / `SCO_DT_END` | `SCO_ID_WORK_UNIT` | `SCO_ID_REAS_CHNG` |
| Ubicación y centro funcional | `M4SCO_H_HR_WLOC` | `SCO_DT_START` / `SCO_DT_END` | `SCO_ID_WORK_LOC`, `CSP_ID_WORK_FUNCTIONAL` | `SCO_ID_REAS_CHNG` |
| Centro de coste | `M4SSP_H_CENT_COS` | `SSP_FEC_INICIO` / `SSP_FEC_FIN` | `SSP_ID_CENT_COSTO` | `SSP_ID_MOTIVO_CAMB` |
| Estructura | `M4CYC_H_ESTRUCTURA` | `DT_START` / `DT_END` | `ID_ESTRUCTURA` | `SCO_ID_REA_CHANG` |
| Puesto Atradius | `M4CSP_H_ATRADIUS_JOB` | `DT_START` / `DT_END` | `CSP_ID_ATRADIUS_JOB` | — |
| Categoría Atradius | `M4CSP_H_CATEG_ATRADIUS` | `DT_START` / `DT_END` | `CSP_ID_CATEG_ATRADIUS` | — |
| Agrupación de categoría | `M4CSP_H_HR_JOB_AGRUPA_CAT` | `DT_START` / `DT_END` | `ID_JOB_AGRUPACION_CATEGORIA` (clave: `ID_JOB_CODE`) | — |
| Equivalencia categoría/puesto | `M4CSP_H_EQUIV_CAT_JOB_CYC` | `DT_START` / `DT_END` | `CSP_ID_EQUIV_CAT_JOB_CYC` (clave: `STD_ID_JOB_CODE`) | — |

El rol es `M4SCO_HR_ROLE` (`SCO_DT_START`, `SCO_DT_END`, `SCO_MAIN_ROLE`,
`SCO_ID_INT_RO_TY`, `SCO_ID_REA_CHANG`, `SCO_N_ROLEESP`). Tienen auditoría
`M4SCO_HR_ROLE` (`AUC_HR_ROLE`), `M4SCO_H_HR_JOB` (`AUC_H_HR_JOB`),
`M4SCO_H_HR_WUNIT` (`AUC_H_HR_WUNIT`), `M4SCO_H_HR_WLOC`
(`AUC_H_HR_WLOCATION`) y `M4SSP_H_CENT_COS` (`AUC_H_CENT_COS`).

Los motivos de cambio (`SCO_ID_REASON_CHANGE`) salen de `M4SCO_X_JOB_CHG_RE`,
organización `0000`: `001` Promoción, `002` Desaparición del puesto anterior,
`003` Creación de nuevo puesto, `004` Valoración de Puestos de Trabajo. El mismo
catálogo vale para el rol, la unidad organizativa y la categoría.

## Lo que hace powermeta4

`src/lib/meta4/job-change`:

- `fields.ts`: la tabla de arriba, declarativa.
- `current.ts`: `SELECT` parametrizadas del periodo, el rol principal vigente y
  los tramos de cada histórico, con `@organization` del contexto operativo.
- `lookups.ts`: nombre del puesto o de la posición (para `SHCO_SET_ROLE_NAME`:
  el rol se llama `J-<puesto>` o `P-<posición>`) y la agrupación de categoría
  (`CALCULA_VACIOS`), que reutiliza la del alta.
- `plan.ts`: lógica pura que traduce las reglas LN4 y devuelve las filas que
  Meta4 escribiría: rol nuevo más cierre del anterior, o actualización del rol;
  tramo nuevo con su cierre, o actualización del tramo cuando empieza justo en la
  fecha de corte. Si cambia una columna de la clave (el puesto en la agrupación o
  en la equivalencia) el tramo no se actualiza: se cierra y se abre otro.
  El plan agrupa por tabla física: los datos que comparten tabla son el mismo
  tramo y van en **una sola fila** con todas sus columnas, porque la clave es
  `ID_ORGANIZATION + matrícula + rol + fecha de inicio`. Es el caso de la
  ubicación y el centro de trabajo funcional (`M4SCO_H_HR_WLOC`): dos `INSERT`
  con la misma fecha chocarían contra la clave.
  Cuando el tramo empieza justo en la fecha de corte y el cambio toca una
  columna de su clave (el puesto en la agrupación de categoría y en la
  equivalencia), cerrarlo dejaría el fin antes del inicio: el plan **borra** la
  fila y vuelve a insertarla, que es lo que hace Meta4 y lo que explican los
  registros `D` de la auditoría. La escritura guarda la fila leída antes de
  borrarla, porque el `INSERT` que la sustituye la clona.
  Esas tablas pueden tener **varias filas con la misma fecha de inicio**,
  porque su clave lleva el puesto. El plan las mira todas: si ya existe una con
  la clave que va a quedar, la **actualiza** (y le corrige la vigencia) en vez
  de insertar otra, que chocaría contra la clave primaria; las demás de ese día
  se borran.
  Cuando se crea un rol nuevo, el plan copia **todos** los tramos del rol, también
  los que no cambian (centro de coste, estructura…): el rol nuevo tiene su propia
  clave, así que sin esas filas quedaría sin esos datos. En una actualización del
  rol, en cambio, solo se tocan los datos que cambian.
- `request.ts`: valida lo que llega del navegador. La sociedad nunca viaja.
- `service.ts`: orquesta. **No tiene rama de escritura.**

- `write.ts`: ejecuta el plan en PeopleNet dentro de una transacción única.
  Cada fila se clona de la fila real que indica `operation.source` y solo se le
  cambian el rol, la vigencia y las columnas del plan; el nombre del rol va a
  todas las columnas `SCO_N_ROLE*` y `ID_SECUSER`/`ID_APPROLE`/`DT_LAST_UPDATE`
  se sellan como la LDB. Con `commit: false` (el **ensayo**) la transacción
  acaba siempre en `ROLLBACK`; con `commit: true` se confirma solo si PeopleNet
  aceptó todas las filas, y el primer fallo deshace el cambio entero.
- `mode.ts`: `META4_JOB_CHANGE_MODE`. `ensayo` es el valor por defecto;
  `directo` habilita el botón de grabar. Antes de escribir se comprueba la
  máscara del rol (`M4RDC_SEC_LOBJ`), como hace el alta.

La pantalla enseña la situación actual, los cambios (de qué valor a qué valor)
y un resumen del plan —modo, rol y cuántas filas en cuántas tablas—; el detalle
fila a fila solo aparece cuando PeopleNet rechaza algo, con su error.

La pantalla muestra la situación actual, el cambio, el plan y el resultado de
la ejecución, y distingue si la transacción se deshizo o se confirmó.

## La auditoría, medida en la base

De las cinco tablas `AUC_*` que el modelo asocia a las tablas del cambio, en
esta base solo tienen filas tres: `AUC_H_HR_JOB` (6184), `AUC_H_HR_WUNIT`
(6939) y `AUC_H_HR_WLOCATION` (3829). `AUC_HR_ROLE` y `AUC_H_CENT_COS` están
**vacías**: Meta4 no audita aquí el rol ni el centro de coste. Agrupando
`AUC_H_HR_JOB` por `ID_EXECUTION` se ve la forma de cada operación: un
`ID_EXECUTION` por operación, compartido entre tablas (2073 de ellas también
están en `AUC_H_HR_WUNIT`), `ID_ORDER` 1..n dentro de cada tabla y `ID_TYPE`
`I` para el tramo nuevo, `U` para el cierre y `D` para las filas que se
sustituyen. El patrón más repetido es «3 filas, de `I` a `U`»: el tramo nuevo y
los cierres.

El ensayo reproduce eso: numera con `M4RDC_SEQUENCE` un `ID_EXECUTION` por
ensayo y escribe auditoría solo en esas tres tablas.

## Contraste en PRE (2026-11-30)

**Ensayo.** Con una persona de CYC y un cambio de puesto, categoría, unidad
organizativa, ubicación, centro funcional y los dos códigos Atradius a una
fecha de corte distinta del inicio del rol: **20 operaciones ejecutadas, 0
rechazadas**. PeopleNet aceptó las 10 filas nuevas, los 10 cierres y las 6 de
auditoría. Tras el `ROLLBACK`, la persona conservaba su único rol, sus tramos y
la auditoría con el mismo recuento.

**Grabación.** Con el mismo caso y `META4_JOB_CHANGE_MODE=directo`: 20
operaciones, 0 rechazadas, transacción confirmada. El resultado en PeopleNet:

- el rol anterior cerrado el día antes de la fecha de corte y el rol nuevo
  abierto desde ella hasta `4000-01-01`, los dos como rol principal porque no
  se solapan, y con el nombre `J-<puesto>` que calcula `SHCO_SET_ROLE_NAME`;
- el tramo de puesto nuevo en el rol nuevo y el anterior cerrado el mismo día;
- la auditoría con **una sola ejecución** de `M4RDC_SEQUENCE`, orden 1 tipo `I`
  para el tramo nuevo y orden 2 tipo `U` para el cierre: la misma forma que las
  ejecuciones escritas por Meta4 en esa tabla;
- `ID_SECUSER`/`ID_APPROLE` con el usuario de la sesión y el rol de su
  conexión.

La base de PRE se recopia de producción cada día, así que una prueba grabada
ahí desaparece al día siguiente.

## Pendiente para poder grabar

1. Contrastar en la aplicación Meta4 una persona cambiada por powermeta4
   contra otra cambiada por PeopleNet, y comprobar si la caché de los
   Meta4Object necesita refresco para verlo.
2. Permisos: resuelto en PRE. La conexión (`PEOPLENET_DB_WRITE_USE_READ_USER`)
   es `db_owner` en `M4PRENOMINA`, así que tiene `INSERT` y `UPDATE` en el rol,
   los históricos y las tablas `AUC_*`. En otro entorno habría que dar esos
   permisos al usuario de `PEOPLENET_DB_WRITE_*`.
3. Traducir `SRCO_PM_PAYROLL_LOCK` solo si algún día se crea el parámetro
   `CONFIGURATION / SCO_PAYROLL / SCO_MNG_LOCKED_PAYS` con un valor distinto de
   `0`: haría falta reproducir `SCO_GET_LOCKED_DATE` y sus tres lecturas de
   pagas.
4. Comprobar la caché de los Meta4Object: un cambio escrito por fuera puede no
   verse en la aplicación hasta que se refresque.
5. Contrastar en PRE con una persona a la que Meta4 le haya cambiado el puesto:
   los tramos del plan deben coincidir con los tramos reales.
