import "server-only";

import { PRIMAVERA_MONTHS } from "@/lib/primavera/cuadre";
import { payField } from "@/lib/portal/projections/core";
import { roundCents } from "@/lib/quinquenal/calc";

import { OPEN_END_DATE, SEED_YEAR, type DebugPerson } from "./people";
import type { RowPlan, SeedPlan } from "./plans";

const STRUCTURE = "E01";
const VARIABLE_CATEGORY = "1";
const REPORT = "QA01";
const CLOSED_YEAR = SEED_YEAR - 1;
const CERTIFICATE_EXECUTION = `DEBUG-190-${CLOSED_YEAR}`;
const TAX_ENTITIES = ["CH", "CI"];
const projectionPaySlots = Array.from({ length: 20 }, (_, index) => payField(index));

const executionRows = (periods: Parameters<SeedPlan>[0]["periods"]) =>
  periods
    .filter(({ year, month }) => year === SEED_YEAR && [9, 10, 11].includes(month))
    .map((period) => ({
      period,
      values: {
        CSP_ID_INFORME: REPORT,
        CSP_DT_RUN: `${period.payment} 09:00:00`,
        SCO_DT_ACCRUED: period.payment,
        SCO_ID_PAY_FREQ: "MES",
        CSP_TIPO_PAGA: "Ordinaria",
      },
    }));

const reportBlob = (people: readonly DebugPerson[]) => {
  const rows = people.map(({ employeeId, monthlyGross }) =>
    [employeeId, roundCents(monthlyGross * 0.7), roundCents(monthlyGross * 0.72)].join("\t"),
  );
  return Buffer.from(`~BLOBD\0\0Id Empleado\tSalario base\tLíquido\n${rows.join("\n")}`, "latin1");
};

const projectionHeaders = (people: readonly DebugPerson[], year: number): readonly RowPlan[] =>
  people.map((person) => ({
    person,
    values: {
      ANIO: year,
      CSP_FEC_EJECUCION: `${year}-10-15`,
      CSP_REAL: year < SEED_YEAR ? 12 : 9,
      PAGA_TOT: "Total",
      ...Object.fromEntries(
        projectionPaySlots.map((slot, index) => {
          const month = PRIMAVERA_MONTHS[index];
          return [slot, month ? `${month} ${year}` : null];
        }),
      ),
    },
  }));

const projectionConcepts = (people: readonly DebugPerson[], year: number): readonly RowPlan[] =>
  people.flatMap((person) => {
    const fixed = year < SEED_YEAR ? person.annualSalary - 500 : person.annualSalary;
    const variable = roundCents(fixed * 0.05);
    const concepts = [
      ["RD", "SC", "Salario fijo de muestra", fixed],
      ["RD", "RV", "Retribución variable de muestra", variable],
      ["RQ", "RA", "Retrib anual año actual", fixed],
      ["RQ", "RA", "Retrib variable año actual", variable],
    ] as const;
    return concepts.map(([group, subgroup, label, yearly], index) => ({
      person,
      values: {
        ANIO: year,
        CSP_ORDEN: index + 1,
        CSP_ID_GRUPO: group,
        CSP_ID_SUBGR: subgroup,
        ID_ITEM: label,
        TOTAL: yearly,
        ...Object.fromEntries(
          projectionPaySlots.map((slot, pay) => [
            slot,
            pay < PRIMAVERA_MONTHS.length
              ? roundCents((yearly * (group === "RQ" ? pay + 1 : 1)) / PRIMAVERA_MONTHS.length)
              : null,
          ]),
        ),
      },
    }));
  });

export const REPORT_SEED_PLANS: Record<string, SeedPlan> = {
  M4CYC_ESTRUCTURA: () => [
    {
      values: {
        ID_ESTRUCTURA: STRUCTURE,
        N_ESTRUCTURA: "Estructura de muestra",
        DT_START: "2000-01-01",
        DT_END: OPEN_END_DATE,
      },
    },
  ],
  M4CYC_H_ESTRUCTURA: ({ people }) =>
    people.map((person) => ({ person, values: { ID_ESTRUCTURA: STRUCTURE } })),
  M4CSP_MOD_VAR: () => [
    {
      values: { CSP_TP_MOD_VAR: VARIABLE_CATEGORY, CSP_NM_MOD_VAR: "Variable de muestra" },
    },
  ],
  M4CSP_H_MOD_VAR: ({ people }) =>
    people.map((person) => ({ person, values: { CSP_TP_MOD_VAR: VARIABLE_CATEGORY } })),
  M4CSP_X_INFORMES: () => [
    {
      values: { CSP_ID_INFORME: REPORT, CSP_N_INFORME: "Control de nómina DEBUG" },
    },
  ],
  M4CSP_INF_RESULT: ({ periods }) => executionRows(periods),
  M4CSP_INF_RESULT1: ({ people, periods }) =>
    executionRows(periods).map((row) => ({
      ...row,
      values: {
        ...row.values,
        CSP_RESULTADO: row.period.month === 11 ? Buffer.from("~BLOBD\0\0") : reportBlob(people),
      },
    })),
  M4SCO_PAY_FR_NUM: () =>
    PRIMAVERA_MONTHS.map((_, index) => ({
      values: { SCO_ID_PAY_FREQ: "MES", SCO_NUM_PAY_MON: index + 1, SCO_NUM_PAYS: 12 },
    })),
  M4SCO_X_PAY_FREQ: () => [
    {
      values: { SCO_ID_PAY_FREQ: "MES", SCO_NM_PAY_FREQESP: "Mensual", SCO_NUM_PER_YEAR: 12 },
    },
  ],
  M4SCO_X_PAY_TYPE: () => [{ values: { SCO_ID_PAY_TYPE: "1", SCO_NM_PAY_TYPEESP: "Ordinaria" } }],
  M4CSP_DATOS_PROYECCION: ({ people }) => projectionHeaders(people, SEED_YEAR),
  M4CSP_DATOS_PROYECCION_CONS: ({ people }) => projectionHeaders(people, CLOSED_YEAR),
  M4CSP_EXTRAC_PROYECCION: ({ people }) => projectionConcepts(people, SEED_YEAR),
  M4CSP_EXTRAC_PROYECCION_CONS: ({ people }) => projectionConcepts(people, CLOSED_YEAR),
  M4SSP_TMP_190: () =>
    TAX_ENTITIES.map((legalEntity) => ({
      values: {
        STD_ID_LEG_ENT: legalEntity,
        SSP_EJERCICIO: String(CLOSED_YEAR),
        SSP_ID_TP_IRPF: "01",
        SSP_ID_EXE: CERTIFICATE_EXECUTION,
        SSP_ID_EXE_190_CERT: CERTIFICATE_EXECUTION,
        SSP_ID_ESTADO_DECLARACION: 1,
        SSP_TIPO_DECLARA: "N",
        SSP_CHK_ULT_ENVIADO: 1,
      },
    })),
  M4SSP_REGTIP2_190: ({ people }) =>
    people
      .filter(({ legalEntity }) => TAX_ENTITIES.includes(legalEntity))
      .map((person) => ({
        person,
        values: {
          SSP_EJERCICIO: String(CLOSED_YEAR),
          SSP_ID_TP_IRPF: "01",
          SSP_ID_EXE: CERTIFICATE_EXECUTION,
          SSP_TIP_REG: "N",
          SSP_NIF_PERCEPTOR: person.documentId,
          SSP_CLAVE_PERCEP: "A",
          SSP_SUBCLAVE_PERCEP: "00",
          SSP_PERCEP_INTEGRA: person.annualSalary,
          SSP_RETEN_PRACTIC: roundCents(person.annualSalary * 0.18),
        },
      })),
  M4CSP_CODIGOS_PRIMAVERA: () => [
    { values: { CSP_CODIGO: "R01", CSP_COLUMNA: "CSP_PT_VENCIMENTO" } },
    { values: { CSP_CODIGO: "D01", CSP_COLUMNA: "CSP_TOTAL_RETENIDO" } },
  ],
};
