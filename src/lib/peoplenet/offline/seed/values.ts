import "server-only";

import type { OfflineColumn } from "../schema";
import { valueKindOf } from "../schema";
import {
  OPEN_END_DATE,
  SEED_TODAY,
  SHARED_ORGANIZATION,
  type DebugPeriod,
  type DebugPerson,
} from "./people";

export type RowContext = {
  readonly table: string;
  readonly organization: string;
  readonly person?: DebugPerson;
  readonly period?: DebugPeriod;
  /** Posición de la fila dentro de la tabla, para los códigos de catálogo. */
  readonly index: number;
};

/** Columnas que identifican a la persona en cualquier tabla de Meta4. */
export const EMPLOYEE_COLUMNS = new Set([
  "ID_EMPLEADO",
  "ID_PERSON",
  "ID_HR",
  "SCO_ID_HR",
  "STD_ID_HR",
  "SSP_ID_HR",
  "CSP_ID_HR",
  "SSE_ID_HR",
  "STD_ID_PERSON",
  "SCO_ID_PERSON",
  "CSP_ID_EMPLEADO",
]);

/** Columnas con el ordinal del periodo de nómina. */
export const PERIOD_COLUMNS = new Set(["SCO_OR_HR_PERIOD", "CSP_OR_HR_PERIOD", "SSP_OR_HR_PERIOD"]);

const SPANISH_SUFFIXES = ["ESP", "ENG", "BRA", "FRA", "GEN", "GER", "ITA", "POR", "CAT"];

const nameSuffix = (column: string): string | null => {
  for (const suffix of SPANISH_SUFFIXES) {
    if (column.endsWith(suffix) && column.length > suffix.length + 3) return suffix;
  }
  return null;
};

/** Etiqueta legible de un catálogo: «Valor 001 de M4SSP_OCUPACION». */
const catalogLabel = (context: RowContext): string =>
  `Muestra ${String(context.index + 1).padStart(3, "0")} · ${context.table
    .replace(/^M4[A-Z]{3}_/, "")
    .replaceAll("_", " ")
    .toLowerCase()}`;

const catalogCode = (context: RowContext): string => String(context.index + 1).padStart(3, "0");

const AMOUNT_HINTS = [
  "IMPORTE",
  "SALARIO",
  "SALAR",
  "LIQUIDO",
  "BRUTO",
  "BASE",
  "AMT",
  "AMOUNT",
  "TOTAL",
  "PAGA",
  "RETRIB",
];

const isAmount = (column: string): boolean => AMOUNT_HINTS.some((hint) => column.includes(hint));

/**
 * Valor sintético de una columna. Las reglas se aplican por nombre, no por
 * tabla, de modo que las claves ajenas (`ID_ORGANIZATION`, `SCO_ID_HR`,
 * `STD_ID_COUNTRY`…) coincidan en todas las tablas y los `JOIN` del original
 * encuentren fila.
 */
export const columnValue = (column: OfflineColumn, context: RowContext): unknown => {
  const name = column.name;
  const { person, period } = context;
  if (name === "ID_ORGANIZATION") return context.organization;
  if (name === "ID_SECUSER") return "DEBUG";
  if (name === "ID_APPROLE") return "POWERMETA4";
  if (name === "DT_LAST_UPDATE") return `${SEED_TODAY} 08:30:00`;
  if (name === "ID_EXECUTION" || name === "ID_ORDER") return context.index + 1;
  if (name === "ID_TYPE" || name === "ID_UPDT_TYPE") return "I";
  if (name === "DT_OPER") return `${SEED_TODAY} 08:30:00`;

  if (EMPLOYEE_COLUMNS.has(name)) return person?.employeeId ?? null;
  if (PERIOD_COLUMNS.has(name)) return period?.ordinal ?? null;
  if (name.endsWith("_OR_HR_ROLE")) return 1;
  // El periodo de contratación (el «alta») es el primero de la persona; el
  // ordinal de nómina vive en las columnas de `PERIOD_COLUMNS`.
  if (name === "STD_OR_HR_PERIOD" || name === "SCO_OR_HR_PER") return 1;
  if (name === "CLAVE_SELF" || name === "CLAVE_SELF2") return person?.selfKey ?? null;
  if (name === "ID_RESPONSABLE") return person?.managerId ?? null;
  if (name === "COMPUTA") return "1";

  if (name === "NOMBRE" || name === "NOMBREV" || name === "STD_N_FIRST_NAME") {
    return person?.firstName ?? null;
  }
  if (
    name === "APELLIDO_1" ||
    name === "APELLIDO_1V" ||
    name === "STD_N_FAM_NAME_1" ||
    name === "STD_N_FAMILY_NAME_1"
  ) {
    return person?.lastName1 ?? null;
  }
  if (
    name === "APELLIDO_2" ||
    name === "APELLIDO_2V" ||
    name === "STD_N_FAM_NAME_2" ||
    name === "STD_N_FAMILY_NAME_2"
  ) {
    return person?.lastName2 ?? null;
  }
  if (name === "CORREO" || name === "CORREO2" || name === "STD_EMAIL" || name === "USER_EMAIL") {
    return person?.email ?? null;
  }
  // `STD_PERSON.STD_SSN` guarda el documento de identidad, no el número de la
  // Seguridad Social (el alta comprueba ahí si el NIF ya existe).
  if (name === "STD_SSN" || name === "STD_ID_DOCUMENT" || name === "SSP_NIF") {
    return person?.documentId ?? null;
  }
  if (name === "NUM_AFILIACION_SS" || name === "STD_SS_NUMBER" || name === "SSP_NUM_AFILIACION") {
    return person?.socialSecurityNumber ?? null;
  }
  // `SCO_GB_NAME`: «apellidos, nombre», como lo escribe el alta de Meta4.
  if (name === "SCO_GB_NAME" || name === "STD_N_USUAL_NAME") {
    if (!person) return null;
    const surnames = [person.lastName1, person.lastName2].filter(Boolean).join(" ");
    return `${surnames}, ${person.firstName}`;
  }
  if (name === "STD_ID_GENDER" || name === "ID_SEXO") return person?.gender ?? "1";

  if (name.endsWith("_ID_COUNTRY") || name === "STD_ID_COUNTRY_NAC" || name === "ID_PAIS") {
    return "ESP";
  }
  if (name.endsWith("_ID_CURRENCY") || name === "ID_CURRENCY") return "EUR";
  if (name.endsWith("_ID_GEO_DIV")) return "28";
  if (name.endsWith("_ID_SUB_GEO_DIV")) return "280";
  if (name.endsWith("_ID_GEO_PLACE")) return "28079";
  if (name.endsWith("_ZIP_CODE") || name === "SSP_DISTRIT_POSTAL") return "28010";
  if (name.endsWith("_ID_LANGUAGE")) return "ESP";

  if (name === "STD_ID_LEG_ENT") return person?.legalEntity ?? "CH";
  if (name === "STD_ID_JOB_CODE" || name === "SCO_ID_JOB_CODE" || name === "ID_PUESTO") {
    return person?.jobId ?? "J0100";
  }
  if (name === "SCO_ID_POSITION" || name === "ID_POSICION") return person?.positionId ?? null;
  if (name === "SSP_ID_CATEGORIA" || name === "ID_CATEGORIA") return person?.categoryId ?? "C01";
  if (name === "SSP_ID_CENT_COSTO") return person?.costCentre ?? "CC100";
  if (name === "STD_ID_WORK_UNIT" || name === "ID_UNIDAD") return person?.workUnit ?? "WU10";
  if (name === "STD_ID_WORK_LOCAT" || name === "ID_CENTRO_TRABAJO") {
    return person?.workLocation ?? "WL10";
  }

  const kind = valueKindOf(column.type);
  if (kind === "date" || kind === "datetime") {
    if (name.includes("DT_END") || name.includes("FEC_FIN") || name.endsWith("_END")) {
      return OPEN_END_DATE;
    }
    if (name.includes("DT_BIRTH") || name.includes("NACIMIENTO")) {
      return person?.birthDate ?? "1990-01-01";
    }
    if (name.includes("PAYMENT") || name.includes("PAGO")) return period?.payment ?? SEED_TODAY;
    if (name.includes("DT_START") || name.includes("FEC_INICIO") || name.endsWith("_START")) {
      return period?.start ?? person?.hireDate ?? "2006-09-01";
    }
    if (name.includes("ALTA") || name.includes("ANTIGUEDAD") || name.includes("HIRE")) {
      return person?.hireDate ?? "2006-09-01";
    }
    return period?.start ?? SEED_TODAY;
  }
  if (kind === "blob") return null;
  if (kind === "number") {
    if (isAmount(name)) return person ? Math.round(person.monthlyGross * 100) / 100 : 0;
    return 0;
  }
  if (nameSuffix(name)) return catalogLabel(context);
  if (name.startsWith("ID_") || name.includes("_ID_")) {
    return person ? null : catalogCode(context);
  }
  if (name.startsWith("N_") || name.includes("_N_") || name.includes("_NM_")) {
    return catalogLabel(context);
  }
  return null;
};

export const sharedOrganization = SHARED_ORGANIZATION;
