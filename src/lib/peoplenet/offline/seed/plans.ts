import "server-only";

import { PRIMAVERA_LEGAL_ENTITIES, PRIMAVERA_MONTHS } from "@/lib/primavera/cuadre";
import { roundCents } from "@/lib/quinquenal/calc";

import { OFFLINE_TABLES, type OfflineTable } from "../schema";
import {
  DEBUG_SOCIETY,
  OPEN_END_DATE,
  SEED_TODAY,
  SEED_YEAR,
  type DebugPeriod,
  type DebugPerson,
} from "./people";
import { REPORT_SEED_PLANS } from "./reports";

export type TableContext = {
  readonly table: OfflineTable;
  readonly organization: string;
  readonly people: readonly DebugPerson[];
  readonly periods: readonly DebugPeriod[];
};

export type RowPlan = {
  readonly person?: DebugPerson;
  readonly period?: DebugPeriod;
  readonly index?: number;
  readonly values?: Record<string, unknown>;
};

export type SeedPlan = (context: TableContext) => readonly RowPlan[];

/** Máscara de seguridad del rol de pruebas (`M4RSC_APPROLE.ID_RSM`). */
export const DEBUG_MASK = "RSMDEBUG";

/** Catálogo de puestos del espejo. */
export const JOBS = [
  ["J0100", "Dirección general"],
  ["J0200", "Dirección de área"],
  ["J0300", "Jefatura de equipo"],
  ["J0400", "Técnico senior"],
  ["J0500", "Técnico"],
  ["J0600", "Administrativo"],
] as const;

export const CATEGORIES = [
  ["C01", "Nivel I · Dirección"],
  ["C02", "Nivel II · Jefatura"],
  ["C03", "Nivel III · Técnico superior"],
  ["C04", "Nivel IV · Técnico"],
  ["C05", "Nivel V · Administrativo"],
  ["C06", "Nivel VI · Auxiliar"],
] as const;

export const COST_CENTRES = [
  ["CC100", "Servicios centrales"],
  ["CC110", "Suscripción"],
  ["CC111", "Suscripción · Madrid"],
  ["CC112", "Suscripción · Levante"],
  ["CC113", "Suscripción · Norte"],
  ["CC120", "Siniestros"],
  ["CC121", "Siniestros · Tramitación"],
  ["CC200", "Dirección Iberinform"],
  ["CC210", "Informes comerciales"],
] as const;

export const WORK_UNITS = [
  ["WU10", "Dirección general", "ROOT"],
  ["WU11", "Área de suscripción", "WU10"],
  ["WU12", "Área de siniestros", "WU10"],
  ["WU20", "Dirección Iberinform", "ROOT"],
  ["WU21", "Informes y análisis", "WU20"],
] as const;

export const WORK_LOCATIONS = [
  ["WL10", "Oficina central de muestra", "Calle del Ejemplo 1, 28010 Madrid"],
  ["WL20", "Delegación de muestra", "Avenida de Pruebas 20, 08010 Barcelona"],
] as const;

export const LEGAL_ENTITIES = [
  ["CH", "Entidad legal de muestra CH", "A00000000"],
  ["CI", "Entidad legal de muestra CI", "A11111111"],
] as const;

export const APP_ROLES = [
  ["POWERMETA4", "Rol de pruebas powermeta4"],
  ["CONSULTA", "Rol de solo consulta"],
] as const;

export const DOMAINS = [
  ["EJEMPLO", "Dominio de muestra"],
  ["LOCAL", "Dominio local"],
] as const;

const catalogRows = (
  entries: readonly (readonly string[])[],
  build: (entry: readonly string[], index: number) => Record<string, unknown>,
): readonly RowPlan[] => entries.map((entry, index) => ({ index, values: build(entry, index) }));

const personRow = (person: DebugPerson, values: Record<string, unknown>): RowPlan => ({
  person,
  values,
});

/**
 * Filas explícitas de las tablas cuyos códigos deben encajar con la población
 * ficticia (catálogos, usuarios de aplicación, seguridad, nómina). El resto de
 * tablas las siembra el motor genérico con las reglas por nombre de columna.
 */
export const OFFLINE_SEED_PLANS: Record<string, SeedPlan> = {
  ...REPORT_SEED_PLANS,
  M4ORO_EMPLEADOS: (context) =>
    context.people.map((person) =>
      personRow(person, {
        ID_EMPLEADO: person.employeeId,
        ID_UNIDAD_RAIZ: "WU10",
        N_UNIDAD_RAIZ: "Dirección general",
        N_PUESTO: JOBS.find(([id]) => id === person.jobId)?.[1] ?? "Puesto de muestra",
        FEC_ALTA_EMPLEADO: person.hireDate,
        FEC_ANTIGUEDAD: person.hireDate,
        FEC_NACIMIENTO: person.birthDate,
        APELLIDO_1: person.lastName1,
        APELLIDO_2: person.lastName2,
        NOMBRE: person.firstName,
        CORREO: person.email,
        CORREO2: person.email,
        ID_DIRECCION: "WU10",
        N_DIRECCION: "Dirección general",
        ID_TIPO_DIRECCION: "DIR",
        ID_AREA: person.workUnit,
        N_AREA: WORK_UNITS.find(([id]) => id === person.workUnit)?.[1] ?? "Área de muestra",
        ID_TIPO_AREA: "ARE",
        ID_UNIDAD: person.workUnit,
        N_UNIDAD: WORK_UNITS.find(([id]) => id === person.workUnit)?.[1] ?? "Área de muestra",
        ID_TIPO_UNIDAD: "UNI",
        ID_SERVICIO: person.costCentre,
        N_SERVICIO: COST_CENTRES.find(([id]) => id === person.costCentre)?.[1] ?? "Servicio",
        ID_TIPO_SERVICIO: "SER",
        ID_PUESTO: person.jobId,
        ID_TIPO_PUESTO: "PUE",
        N_TIPO_PUESTO: "Puesto estructural",
        ID_CENT_TRAB_FIS: person.workLocation,
        N_CENT_TRAB_FIS: WORK_LOCATIONS.find(([id]) => id === person.workLocation)?.[1] ?? "Centro",
        ID_CENTRO_TRABAJO: person.workLocation,
        N_CENTRO_TRABAJO:
          WORK_LOCATIONS.find(([id]) => id === person.workLocation)?.[1] ?? "Centro",
        DIR_CENTRO_TRABAJO:
          WORK_LOCATIONS.find(([id]) => id === person.workLocation)?.[2] ?? "Dirección",
        ID_RESPONSABLE: person.managerId,
        ID_LEGAL: person.legalEntity,
        NUM_AFILIACION_SS: person.socialSecurityNumber,
        ID_ESTADO_CIVIL: "S",
        CLAVE_SELF: person.selfKey,
        CLAVE_SELF2: person.selfKey,
        APELLIDO_1V: person.lastName1,
        APELLIDO_2V: person.lastName2,
        NOMBREV: person.firstName,
        N_PUESTOV: JOBS.find(([id]) => id === person.jobId)?.[1] ?? "Puesto de muestra",
        N_UNIDAD_RAIZV: "Dirección general",
        N_DIRECCIONV: "Dirección general",
        N_AREAV: WORK_UNITS.find(([id]) => id === person.workUnit)?.[1] ?? "Área de muestra",
        N_UNIDADV: WORK_UNITS.find(([id]) => id === person.workUnit)?.[1] ?? "Área de muestra",
        N_SERVICIOV: COST_CENTRES.find(([id]) => id === person.costCentre)?.[1] ?? "Servicio",
        N_CENTRO_TRABAJOV:
          WORK_LOCATIONS.find(([id]) => id === person.workLocation)?.[1] ?? "Centro",
        COMPUTA: "1",
        STD_ID_LEG_ENT: person.legalEntity,
        STD_N_LEG_ENT: LEGAL_ENTITIES.find(([id]) => id === person.legalEntity)?.[1] ?? "Entidad",
        ID_CLASE_PUESTO: "EST",
        N_CLASE_PUESTO: "Estructural",
        ID_STATUS_PUESTO: "A",
        N_STATUS_PUESTO: "Activo",
        CSP_LUGAR_WU_ORO: person.workUnit,
      }),
    ),
  M4RSC_APPUSER: (context) =>
    context.people.map((person) =>
      personRow(person, {
        ID_APP_USER: person.appUser,
        N_APP_USER: `${person.firstName} ${person.lastName1}`,
        ID_PERSON: person.employeeId,
        ID_ORGANIZATION_DEF: person.society,
        ID_USER_TYPE: "Person",
        ID_APP_ROLE_DEF: "POWERMETA4",
        IS_LOCK: "0",
        PWD_EXPIRED: "0",
        USR_CAN_CHG_PW: "1",
        TRY_CONECT: 3,
        WTRY_CONNECT: 0,
        MAX_SESSIONS: 2,
        DT_START: person.hireDate,
        DT_END: OPEN_END_DATE,
        DATE_LAST_CON: `${SEED_TODAY} 08:00:00`,
        USER_EMAIL: person.email,
        N_PASSWORD: null,
        LOGON_TYPES_FORBIDDEN: null,
        IS_REPORTABLE: 1,
        ID_ROL_TYPE: 1,
      }),
    ),
  M4RSC_APPROLE: () =>
    catalogRows(APP_ROLES, ([id, name]) => ({
      ID_APP_ROLE: id,
      ID_RSM: DEBUG_MASK,
      N_APP_ROLEESP: name,
      N_APP_ROLEENG: name,
      DESCRIPTIONESP: name,
      DT_START: "2006-01-01",
      DT_END: OPEN_END_DATE,
    })),
  M4RSC_APP_USR_ROLE: (context) =>
    context.people.map((person) =>
      personRow(person, {
        ID_APP_USR: person.appUser,
        ID_APP_ROLE: "POWERMETA4",
        ID_ORGANIZATION_US: person.society,
        DT_START: person.hireDate,
        DT_END: OPEN_END_DATE,
      }),
    ),
  M4RSC_USER_ALIAS: (context) =>
    context.people.map((person) =>
      personRow(person, {
        ID_APPUSER: person.appUser,
        ID_DOMAIN: "EJEMPLO",
        USER_ALIAS: `${person.selfKey}@ejemplo.local`,
      }),
    ),
  M4RSC_DOMAINS: () =>
    catalogRows(DOMAINS, ([id, name]) => ({
      ID_DOMAIN: id,
      N_DOMAINESP: name,
      N_DOMAINENG: name,
      ID_DOMAIN_TYPE: "1",
    })),
  M4RSC_USR_TYPES: () =>
    catalogRows(
      [
        ["Person", "Persona"],
        ["Generic", "Usuario genérico"],
      ],
      ([id, name]) => ({
        ID_USR_TYPE: id,
        N_USR_TYPE: name,
        N_USR_TYPEESP: name,
        N_USR_TYPEENG: name,
      }),
    ),
  M4RDC_SEC_LOBJ: () =>
    [...OFFLINE_TABLES.keys()].map((object, index) => ({
      index,
      values: {
        ID_RSM: DEBUG_MASK,
        ID_OBJECT: object,
        MASK_SEL: 1,
        MASK_INS: 1,
        MASK_UPD: 1,
        MASK_DEL: 1,
        MASK_COR_INS: 1,
        MASK_COR_UPD: 1,
        MASK_COR_DEL: 1,
        HAVE_SECURITY_FLD: 0,
        MASK_HIST_ADAPT: 1,
        MASK_CLOSE_PREV_RE: 1,
        MASK_CLOSE_DT_END: 1,
      },
    })),
  M4SSP_CENTR_COSTO: () =>
    catalogRows(COST_CENTRES, ([id, name]) => ({
      SSP_ID_CENT_COSTO: id,
      SSP_NM_CENT_COESP: name,
      SSP_NM_CENT_COENG: name,
      SSP_COMENT: "Centro de coste de muestra",
    })),
  M4SSP_CATEGORIAS: () =>
    catalogRows(CATEGORIES, ([id, name]) => ({
      SSP_ID_CATEGORIA: id,
      SSP_NM_CATEGORESP: name,
      SSP_NM_CATEGORENG: name,
      SSP_COMENT: "Categoría de muestra",
    })),
  STD_JOB: () =>
    catalogRows(JOBS, ([id, name]) => ({
      STD_ID_JOB_CODE: id,
      STD_N_JOB_CODEESP: name,
      STD_N_JOB_CODEENG: name,
      STD_DT_START: "2006-01-01",
      STD_DT_END: OPEN_END_DATE,
    })),
  STD_HT_JOB_DEF: () =>
    catalogRows(JOBS, ([id]) => ({
      STD_ID_JOB_CODE: id,
      STD_ID_JOB_CATEGOR: "II3",
      STD_DT_START: "2006-01-01",
      STD_DT_END: OPEN_END_DATE,
    })),
  STD_WORK_UNIT: () =>
    catalogRows(WORK_UNITS, ([id, name]) => ({
      STD_ID_WORK_UNIT: id,
      STD_N_WORK_UNITESP: name,
      STD_N_WORK_UNITENG: name,
      STD_ID_WU_TYPE: "UNI",
      STD_DT_START: "2006-01-01",
      STD_DT_END: OPEN_END_DATE,
    })),
  STD_WORK_LOCATION: () =>
    catalogRows(WORK_LOCATIONS, ([id, name, address]) => ({
      STD_ID_WORK_LOCAT: id,
      STD_WORK_LOCESP: name,
      STD_WORK_LOCENG: name,
      STD_COMMENT: address,
      STD_ID_WL_TYPE: "CT",
      SCO_IS_ROOT: "0",
      STD_DT_START: "2006-01-01",
      STD_DT_END: OPEN_END_DATE,
    })),
  STD_LEG_ENT: ({ organization }) =>
    catalogRows(
      [
        ...LEGAL_ENTITIES,
        [
          organization === "IBER" ? PRIMAVERA_LEGAL_ENTITIES.IBER : PRIMAVERA_LEGAL_ENTITIES.CYC,
          "Entidad portuguesa de muestra",
          "PT000000000",
        ],
      ],
      ([id, name, document]) => ({
        STD_ID_LEG_ENT: id,
        STD_N_LEG_ENT: name,
        STD_DESCRIPTION: name,
        SSP_ID_LEGAL: document,
        STD_NID_ENT: document,
        SSP_CARGO_CERT_HAB: "Dirección de Personas",
        SSP_FIRMT_CERT_HAB: "Firma de muestra",
        SSP_NUM_TRAB_EMPR: 15,
        STD_DT_START: "2006-01-01",
        STD_DT_END: OPEN_END_DATE,
      }),
    ),
  STD_HR_PERIOD: (context) =>
    context.people.map((person) =>
      personRow(person, {
        STD_ID_HR: person.employeeId,
        STD_OR_HR_PERIOD: 1,
        STD_DT_START: person.hireDate,
        STD_DT_END: OPEN_END_DATE,
        SSP_FEC_ANTIGUEDAD: person.hireDate,
        STD_ID_HRP_SRT_REA: "01",
        SSP_NUM_MATRICULA: person.employeeId,
      }),
    ),
  M4CSP_BLOCK_SEQ: (context) =>
    [
      ["STD_PERSON", 95_900],
      ["STD_PERSON_BEC", 97_900],
    ].map(([process, sequence], index) => ({
      index,
      values: {
        ID_ORGANIZATION: context.organization,
        SCO_ID_PROCESS: process,
        SCO_SEQUENCE: sequence,
        SCO_DT_BLOCK: null,
        CSP_COMMENT: "Contador de muestra",
      },
    })),
};

/** Sociedad de la que cuelgan los datos cuando una tabla no distingue. */
export const PLAN_DEFAULT_SOCIETY = DEBUG_SOCIETY;

/**
 * Plantilla `RECIBO` del espejo: líneas con columnas físicas reales de los
 * acumulados, para que «Consultar una nómina» tenga recibo con conceptos.
 */
export type ReceiptSeedLine = {
  readonly row: number;
  readonly label: string;
  readonly column: string;
  readonly level: "period" | "role";
  readonly role: "earning" | "deduction";
  readonly amount: (monthlyGross: number) => number;
  readonly units?: string;
};

export const RECEIPT_LINES: readonly ReceiptSeedLine[] = [
  {
    row: 10,
    label: "Salario base",
    column: "SSP_P_SAL_BASE",
    level: "role",
    role: "earning",
    amount: (gross) => Math.round(gross * 0.7 * 100) / 100,
  },
  {
    row: 20,
    label: "Antigüedad",
    column: "SSP_P_ANTIGUEDAD",
    level: "role",
    role: "earning",
    amount: (gross) => Math.round(gross * 0.08 * 100) / 100,
  },
  {
    row: 30,
    label: "Plus de transporte",
    column: "SSP_P_PLUS_TRANSP",
    level: "role",
    role: "earning",
    amount: (gross) => Math.min(60, roundCents(gross * 0.02)),
  },
  {
    row: 40,
    label: "Plus de asistencia",
    column: "SSP_P_PLUS_ASIST",
    level: "role",
    role: "earning",
    amount: (gross) => Math.min(45, roundCents(gross * 0.015)),
  },
  {
    row: 50,
    label: "Complemento de devengos",
    column: "SSP_COMPL_DEVENGOS",
    level: "period",
    role: "earning",
    amount: (gross) =>
      roundCents(
        gross -
          roundCents(gross * 0.7) -
          roundCents(gross * 0.08) -
          Math.min(60, roundCents(gross * 0.02)) -
          Math.min(45, roundCents(gross * 0.015)),
      ),
  },
  {
    row: 65,
    label: "Cotización",
    column: "SSP_TOTAL_REG_GEN",
    level: "period",
    role: "deduction",
    amount: (gross) => roundCents(gross * 0.1),
  },
  {
    row: 60,
    label: "Retención de IRPF",
    column: "SSP_IRPF",
    level: "period",
    role: "deduction",
    amount: (gross) => Math.round(gross * 0.18 * 100) / 100,
    units: "SSP_PORC_IRPF",
  },
  {
    row: 70,
    label: "*** Líquido a percibir ***",
    column: "SSP_LIQUIDO",
    level: "period",
    role: "earning",
    amount: (gross) => roundCents(gross - roundCents(gross * 0.18) - roundCents(gross * 0.1)),
  },
];

const RECEIPT_NODES = { period: "SSP_RP_AC_PER", role: "SSP_RP_AC_ROLE" } as const;

/** Importes de los conceptos del recibo en los acumulados del espejo. */
const receiptAmounts = (level: "period" | "role", gross: number): Record<string, number> => {
  const values: Record<string, number> = {};
  for (const line of RECEIPT_LINES) {
    if (line.level !== level) continue;
    values[line.column] = line.amount(gross);
    if (line.units) values[line.units] = 18;
  }
  return values;
};

OFFLINE_SEED_PLANS.M4SCO_ROWS = () =>
  RECEIPT_LINES.map((line, index) => ({
    index,
    values: {
      SCO_ID_REPORT: "RECIBO",
      SCO_ID_BODY: 1,
      SCO_ID_ROW: line.row,
      SCO_ORDER: line.row,
      SCO_NM_ROWESP: line.label,
      SCO_NM_ROWENG: line.label,
      SCO_RECORDS: line.level === "role" ? "1" : "0",
      SCO_SLICES: "0",
      ID_T3_PI: null,
      ID_PAYROLL_ITEM: null,
    },
  }));

OFFLINE_SEED_PLANS.M4SCO_ROW_COL_DEF = () =>
  RECEIPT_LINES.flatMap((line, index) => {
    const base = {
      SCO_ID_REPORT: "RECIBO",
      SCO_ID_BODY: 1,
      SCO_ID_ROW: line.row,
      SFR_ID_SOURCE_NODE: RECEIPT_NODES[line.level],
      ID_COMPONENT_TYPE: null,
    };
    const rows = [
      {
        index,
        values: { ...base, SCO_ID_COLUMN: 3, SCO_LABELESP: line.label, SCO_ID_PRT_ITEM: null },
      },
      {
        index,
        values: {
          ...base,
          SCO_ID_COLUMN: line.role === "earning" ? 4 : 5,
          SCO_LABELESP: null,
          SCO_ID_PRT_ITEM: line.column,
          SFR_ID_SOURCE_ITEM: line.column,
        },
      },
    ];
    if (!line.units) return rows;
    return [
      ...rows,
      {
        index,
        values: {
          ...base,
          SCO_ID_COLUMN: 1,
          SCO_CONSTANT: "%",
          SCO_BEF_AFT: "A",
          SCO_ID_PRT_ITEM: line.units,
          SFR_ID_SOURCE_ITEM: line.units,
        },
      },
    ];
  });

const samplePays = (periods: readonly DebugPeriod[]) =>
  periods.flatMap((period) => {
    const regular = {
      period,
      payment: period.payment,
      name: `${PRIMAVERA_MONTHS[period.month - 1]} ${period.year}`,
      revision: false,
    };
    if (period.year !== SEED_YEAR || period.month !== 9) return [regular];
    return [
      regular,
      {
        ...regular,
        payment: `${period.payment.slice(0, -2)}26`,
        name: `Revisión de convenio ${period.year}`,
        revision: true,
      },
    ];
  });

OFFLINE_SEED_PLANS.M4SCO_HT_PAYS = (context) =>
  samplePays(context.periods).map(({ period, payment, name, revision }) => ({
    period,
    values: {
      SCO_DT_ACCRUED: payment,
      SCO_ID_PAY_FREQ: "MES",
      SCO_NUM_PAY_MON: period.month,
      SCO_DT_START: period.start,
      SCO_DATE_END: period.end,
      SCO_DAYS_NUMBER: 30,
      SCO_ID_PAY_TYPE: "1",
      SCO_NM_PAYESP: name,
      SCO_NM_PAYENG: name,
      SCO_ID_PAY_STATUS: "03",
      SCO_ID_PAY_PUB_ST: !revision && payment <= SEED_TODAY ? "02" : null,
      SCO_DT_LOCK: null,
      SCO_DT_START_LOCK: null,
      SCO_DT_END_LOCK: null,
    },
  }));

const accrualPlan =
  (level: "period" | "role"): SeedPlan =>
  (context) =>
    context.people.flatMap((person) =>
      samplePays(context.periods).map(({ period, payment, revision }) => {
        const adjustment = period.year === SEED_YEAR && period.month === 11 ? 25 : 0;
        const gross = revision
          ? roundCents(person.monthlyGross * 0.1)
          : roundCents(person.monthlyGross + adjustment);
        const deductions = roundCents(roundCents(gross * 0.18) + roundCents(gross * 0.1));
        return {
          person,
          period,
          values: {
            SCO_IND_MAIN_CURR: 1,
            SCO_OR_HR_PERIOD: 1,
            SCO_DT_ALLOC: payment,
            SCO_DT_PAYMENT: payment,
            SCO_DT_START_SLICE: period.start,
            SCO_DT_END_SLICE: period.end,
            SCO_PAY_FREQ_ALLOC: "MES",
            SCO_PAY_FREQ_PAY: "MES",
            SCO_ID_PAY_TYPE: "1",
            ID_CURRENCY: "EUR",
            ...receiptAmounts(level, gross),
            SSP_TOTAL_DEVENGOS: gross,
            SSP_TOTAL_RETENIDO: deductions,
            SSP_TOTAL_P_COMPL: gross,
            SSP_P_PAGA_EX_1: gross,
            SSP_P_PAGA_EX_2: gross,
            SSP_COEF_JORNADA: 1,
            CSP_PT_VENCIMIENTO: gross,
            CSP_TOTAL_RETENIDO: deductions,
          },
        };
      }),
    );

OFFLINE_SEED_PLANS.M4SCO_AC_HR_PERIOD = accrualPlan("period");
OFFLINE_SEED_PLANS.M4CSP_AC_HR_PERIOD = accrualPlan("period");
OFFLINE_SEED_PLANS.M4SCO_AC_HR_ROLE = accrualPlan("role");
OFFLINE_SEED_PLANS.M4CSP_AC_HR_ROLE = accrualPlan("role");

/** Árbol de sociedades de Meta4: la herencia de configuración lo recorre. */
OFFLINE_SEED_PLANS.M4RCH_ORG_TREE = (context) =>
  [
    [context.organization, 0],
    ["0000", 1],
  ].map(([parent, distance], index) => ({
    index,
    values: {
      ID_ORGANIZATION: context.organization,
      ID_PAR_ORGANIZATIO: parent,
      DISTANCE: distance,
    },
  }));

const organizationRows = (context: TableContext): readonly RowPlan[] => [
  {
    index: 0,
    values: {
      ID_ORGANIZATION: context.organization,
      ID_LEVEL: 1,
      NM_ORGANIZATIONESP: `Sociedad de muestra ${context.organization}`,
      NM_ORGANIZATIONENG: `Sample company ${context.organization}`,
    },
  },
];

OFFLINE_SEED_PLANS.M4RCH_ORGANIZATION = organizationRows;
OFFLINE_SEED_PLANS.M4VCH_ORGANIZATION = organizationRows;

/** Columnas del Registro Retributivo: casillas de «Conceptos» con su item. */
const REGISTRO_COLUMNS = [
  ["C1", "Salario base", 1],
  ["C2", "Antigüedad", 2],
  ["C3", "Plus de transporte", 3],
  ["C4", "Retención de IRPF", 4],
] as const;

OFFLINE_SEED_PLANS.M4SSP_OUTPUT_COLUMNS = (context) =>
  REGISTRO_COLUMNS.map(([column, name, order], index) => ({
    index,
    values: {
      ID_ORGANIZATION: context.organization,
      SSP_ID_OUTPUT: "REG_RETRIB",
      SSP_ID_COLUMN: column,
      SSP_NM_COLUMN: name,
      SSP_NM_GROUP: "Conceptos salariales",
      SSP_ORDER: order,
      OPERATION: 1,
    },
  }));

OFFLINE_SEED_PLANS.M4SSP_IR_COLUMNS_CONFIG = (context) =>
  REGISTRO_COLUMNS.map(([column, , order], index) => ({
    index,
    values: {
      ID_ORGANIZATION: context.organization,
      SSP_ID_OUTPUT: "REG_RETRIB",
      SSP_ID_COLUMN: column,
      ID_ITEM: `SCO_I_CPTO_${order}`,
      ID_NODE: "SSP_IR_AC_RETRIB",
      OPERATION: 1,
    },
  }));
