import "server-only";

import type { DatabaseSync } from "node:sqlite";

import { OFFLINE_TABLES, type OfflineTable } from "./schema";
import { OFFLINE_SEED_PLANS, type RowPlan, type TableContext } from "./seed/plans";
import {
  DEBUG_PERIODS,
  DEBUG_PEOPLE,
  DEBUG_SOCIETIES,
  DEBUG_SOCIETY,
  SHARED_ORGANIZATION,
  type DebugPeriod,
  type DebugPerson,
} from "./seed/people";
import { columnValue, EMPLOYEE_COLUMNS, PERIOD_COLUMNS } from "./seed/values";

/** Sube cuando cambian los datos sembrados; el espejo se vuelve a construir. */
export const SEED_VERSION = 8;

/** Tablas de datos estándar compartidos por todas las sociedades (`0000`). */
const SHARED_TABLES = [
  /^STD_LU_/,
  /^STD_HT_/,
  /^STD_(?:COUNTRY|GEO_DIV|SUB_GEO_DIV|GEO_PLACE|PERSON|PERSON1|HR|HR_NAT|HR_CONTACT|HR_ACAD_BACKGR|HR_LANG|HR_PREV_JOBS|FAMILY|ADDRESS|EMAIL|PHONE_FAX)$/,
] as const;

const isShared = (table: string): boolean => SHARED_TABLES.some((pattern) => pattern.test(table));

/** La auditoría nace vacía: la llenan las escrituras del propio powermeta4. */
const startsEmpty = (table: string): boolean => table.startsWith("AUC_");

const employeeColumnOf = (table: OfflineTable): string | undefined =>
  table.columns.find((column) => EMPLOYEE_COLUMNS.has(column.name))?.name;

const periodColumnOf = (table: OfflineTable): string | undefined =>
  table.columns.find((column) => PERIOD_COLUMNS.has(column.name))?.name;

/** Catálogos: tres muestras. Datos de persona: una fila por ficha y periodo. */
const defaultPlan = (context: TableContext): readonly RowPlan[] => {
  const hasEmployee = employeeColumnOf(context.table) !== undefined;
  const hasPeriod = periodColumnOf(context.table) !== undefined;
  if (!hasEmployee) {
    if (hasPeriod) return context.periods.map((period) => ({ period }));
    return [{}, {}, {}];
  }
  const rows: RowPlan[] = [];
  for (const person of context.people) {
    if (!hasPeriod) {
      rows.push({ person });
      continue;
    }
    for (const period of context.periods) rows.push({ person, period });
  }
  return rows;
};

const insertStatement = (table: OfflineTable): string => {
  const columns = table.columns.map((column) => `"${column.name}"`).join(", ");
  const placeholders = table.columns.map(() => "?").join(", ");
  return `INSERT INTO "${table.name}" (${columns}) VALUES (${placeholders})`;
};

type SqliteValue = string | number | bigint | null | Uint8Array;

const toSqlite = (value: unknown): SqliteValue => {
  if (value === null || value === undefined) return null;
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "boolean") return value ? 1 : 0;
  // Un entero se guarda como entero: en una columna de texto, un REAL de
  // SQLite se convertiría en «1.0».
  if (typeof value === "number") return Number.isInteger(value) ? BigInt(value) : value;
  if (value instanceof Uint8Array) return value;
  return String(value);
};

const seedTable = (
  database: DatabaseSync,
  table: OfflineTable,
  organization: string,
  people: readonly DebugPerson[],
  periods: readonly DebugPeriod[],
): number => {
  const context: TableContext = { table, organization, people, periods };
  const plan = OFFLINE_SEED_PLANS[table.name];
  const rows = plan ? plan(context) : defaultPlan(context);
  if (rows.length === 0) return 0;
  const statement = database.prepare(insertStatement(table));
  let inserted = 0;
  rows.forEach((row, index) => {
    const rowContext = {
      table: table.name,
      organization,
      person: row.person,
      period: row.period,
      index: row.index ?? index,
    };
    const values = table.columns.map((column) => {
      const override = row.values?.[column.name];
      return toSqlite(override === undefined ? columnValue(column, rowContext) : override);
    });
    statement.run(...values);
    inserted += 1;
  });
  return inserted;
};

/**
 * Siembra el espejo local. Los datos son inventados: reproducen la forma de las
 * tablas de PeopleNet (claves, fechas vigentes, catálogos y acumulados) con una
 * población ficticia, nunca cifras ni personas reales.
 */
export const seedOfflineDatabase = (database: DatabaseSync): number => {
  let inserted = 0;
  database.exec("BEGIN");
  try {
    for (const table of OFFLINE_TABLES.values()) {
      database.exec(`DELETE FROM "${table.name}"`);
      if (startsEmpty(table.name)) continue;
      const hasOrganization = table.columns.some((column) => column.name === "ID_ORGANIZATION");
      if (isShared(table.name) || !hasOrganization) {
        // Sin `ID_ORGANIZATION` la tabla es única para todas las sociedades.
        inserted += seedTable(
          database,
          table,
          hasOrganization ? SHARED_ORGANIZATION : DEBUG_SOCIETY,
          DEBUG_PEOPLE,
          DEBUG_PERIODS,
        );
        continue;
      }
      for (const society of DEBUG_SOCIETIES) {
        inserted += seedTable(
          database,
          table,
          society,
          DEBUG_PEOPLE.filter((person) => person.society === society),
          DEBUG_PERIODS,
        );
      }
    }
    database.exec("COMMIT");
  } catch (error) {
    database.exec("ROLLBACK");
    throw error;
  }
  return inserted;
};
