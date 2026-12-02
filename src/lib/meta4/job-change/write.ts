import "server-only";

/**
 * Grabación del cambio de puesto o categoría: ejecuta en PeopleNet los `INSERT`
 * y `UPDATE` que describe el plan dentro de una única transacción.
 *
 * - Modo **ensayo** (el de por defecto): la transacción termina siempre en
 *   `ROLLBACK`. Comprueba de verdad claves, tipos, obligatorios y
 *   restricciones sin dejar nada escrito.
 * - Modo **directo** (`META4_JOB_CHANGE_MODE=directo` y confirmación expresa):
 *   confirma la transacción solo si PeopleNet aceptó todas las filas. Un fallo
 *   en cualquier paso deshace el cambio entero, como la transacción única de
 *   Meta4.
 *
 * Cada fila se construye clonando la fila real de PeopleNet que indica
 * `operation.source` y cambiando solo el rol, la vigencia y las columnas del
 * plan, como hace `SAVE_HIRE` al copiar los datos del rol.
 *
 * Auditoría: en esta base solo tienen filas `AUC_H_HR_JOB`, `AUC_H_HR_WUNIT` y
 * `AUC_H_HR_WLOCATION` (`AUC_HR_ROLE` y `AUC_H_CENT_COS` están vacías), con un
 * `ID_EXECUTION` por operación compartido entre tablas, `ID_ORDER` 1..n dentro
 * de cada tabla e `ID_TYPE` `I` para los tramos nuevos, `U` para los cierres y
 * `D` para las filas que se sustituyen.
 */
import sql from "mssql";

import { createPeopleNetTransaction, getPeopleNetWritePool } from "@/lib/peoplenet/client";
import type { PeopleNetRequest, PeopleNetTransaction } from "@/lib/peoplenet/sql-surface";

import type { HireModel, HireModelColumn } from "../hire/direct/model-types";
import { JOB_CHANGE_HISTORY_SPECS, ROLE_TABLE } from "./fields";
import { JOB_CHANGE_MODEL } from "./model";
import type {
  JobChangeOperation,
  JobChangePlan,
  JobChangeRehearsalReport,
  JobChangeRehearsalStep,
  JobChangeSituation,
} from "./types";

/** Tablas cuya auditoría escribe Meta4 en esta base (las demás están vacías). */
export const AUDITED_TABLES: ReadonlySet<string> = new Set([
  "M4SCO_H_HR_JOB",
  "M4SCO_H_HR_WUNIT",
  "M4SCO_H_HR_WLOC",
]);

/** Columnas que pone la LDB en cada fila que escribe. */
const STAMP_COLUMNS = ["ID_SECUSER", "ID_APPROLE", "DT_LAST_UPDATE"] as const;

const IDENTIFIER = /^[A-Z][A-Z0-9_]*$/;

export class JobChangeRehearsalError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "JobChangeRehearsalError";
  }
}

const identifier = (name: string): string => {
  if (!IDENTIFIER.test(name)) {
    throw new JobChangeRehearsalError(`El ensayo no puede usar el nombre ${name}.`);
  }
  return `[${name}]`;
};

export type JobChangeRowOwner = { secUser: string; appRole: string };

export type JobChangeApplyOptions = {
  /** `true` confirma la transacción si no hubo ningún fallo. */
  commit?: boolean;
  model?: HireModel;
  now?: Date;
};

const specsOfTable = (table: string) =>
  JOB_CHANGE_HISTORY_SPECS.filter((spec) => spec.table === table);

/** Columna de la matrícula y de la vigencia de la tabla. */
const tableKeys = (table: string): { hrColumn: string; startColumn: string; endColumn: string } => {
  if (table === ROLE_TABLE) {
    return { hrColumn: "SCO_ID_HR", startColumn: "SCO_DT_START", endColumn: "SCO_DT_END" };
  }
  const spec = specsOfTable(table)[0];
  if (!spec) throw new JobChangeRehearsalError(`El ensayo no conoce la tabla ${table}.`);
  return { hrColumn: spec.hrColumn, startColumn: spec.startColumn, endColumn: spec.endColumn };
};

/** Columna de ordinal del rol: la misma en todas las tablas del cambio. */
const ROLE_ORDER_COLUMN = "SCO_OR_HR_ROLE";

const columnsOf = (model: HireModel, table: string): HireModelColumn[] => {
  const definition = model.tables[table];
  if (!definition) throw new JobChangeRehearsalError(`El modelo no define ${table}.`);
  return definition.columns;
};

/** Tipo mssql de una columna del modelo. */
export const sqlTypeOf = (column: HireModelColumn): sql.ISqlType | (() => sql.ISqlType) => {
  const length = column.length !== undefined && column.length > 0 ? column.length : sql.MAX;
  switch (column.sqlType) {
    case "varchar":
      return sql.VarChar(length);
    case "nvarchar":
      return sql.NVarChar(length);
    case "char":
      return sql.Char(length);
    case "nchar":
      return sql.NChar(length);
    case "text":
      return sql.Text;
    case "ntext":
      return sql.NText;
    case "numeric":
    case "decimal":
      return sql.Numeric(column.precision ?? 18, column.scale ?? 0);
    case "int":
      return sql.Int;
    case "bigint":
      return sql.BigInt;
    case "smallint":
      return sql.SmallInt;
    case "tinyint":
      return sql.TinyInt;
    case "float":
      return sql.Float;
    case "real":
      return sql.Real;
    case "bit":
      return sql.Bit;
    case "date":
      return sql.Date;
    case "smalldatetime":
      return sql.SmallDateTime;
    case "datetime2":
      return sql.DateTime2;
    default:
      return sql.DateTime;
  }
};

type Row = Record<string, unknown>;

/** `WHERE` de la fila de origen: sociedad, matrícula, rol, fecha y su clave extra. */
const sourceWhere = (
  table: string,
  operation: JobChangeOperation,
): { clause: string; values: Record<string, string> } => {
  const { hrColumn, startColumn } = tableKeys(table);
  const source = operation.source;
  if (!source)
    throw new JobChangeRehearsalError(`${table}: la operación no dice de qué fila sale.`);
  const parts = [
    "ID_ORGANIZATION = @org",
    `${identifier(hrColumn)} = @hr`,
    `${identifier(ROLE_ORDER_COLUMN)} = @role`,
    `${identifier(startColumn)} = @start`,
  ];
  const values: Record<string, string> = {
    role: String(source.roleOrder),
    start: source.startDate,
  };
  let index = 0;
  for (const [column, value] of Object.entries(source.keys ?? {})) {
    if (value === null) continue;
    const name = `k${index}`;
    index += 1;
    parts.push(`${identifier(column)} = @${name}`);
    values[name] = value;
  }
  return { clause: parts.join(" AND "), values };
};

const bind = (
  request: PeopleNetRequest,
  columns: readonly HireModelColumn[],
  name: string,
  column: string,
  value: string | null,
) => {
  const definition = columns.find((entry) => entry.name === column);
  if (!definition) throw new JobChangeRehearsalError(`La tabla no tiene la columna ${column}.`);
  request.input(name, sqlTypeOf(definition), value);
};

/** Valores de la fila nueva: la de origen, con el rol, la vigencia y el plan. */
const clonedValues = (
  model: HireModel,
  operation: JobChangeOperation,
  source: Row,
  owner: JobChangeRowOwner,
  roleName: string | null,
  now: Date,
): Map<string, string | number | Date | null> => {
  const { startColumn, endColumn } = tableKeys(operation.table);
  const values = new Map<string, string | number | Date | null>();
  for (const column of columnsOf(model, operation.table)) {
    const value = source[column.name];
    if (value === undefined) continue;
    values.set(
      column.name,
      value === null
        ? null
        : value instanceof Date
          ? value
          : typeof value === "number"
            ? value
            : String(value),
    );
  }
  values.set(ROLE_ORDER_COLUMN, operation.roleOrder);
  values.set(startColumn, operation.startDate);
  values.set(endColumn, operation.endDate);
  if (operation.table === ROLE_TABLE && roleName !== null) {
    for (const column of columnsOf(model, ROLE_TABLE)) {
      if (column.name.startsWith("SCO_N_ROLE")) values.set(column.name, roleName);
    }
  }
  for (const entry of operation.columns) values.set(entry.column, entry.value);
  values.set("ID_SECUSER", owner.secUser);
  values.set("ID_APPROLE", owner.appRole);
  values.set("DT_LAST_UPDATE", now);
  return values;
};

const auditRow = (
  model: HireModel,
  audit: string,
  values: Map<string, string | number | Date | null>,
  type: "I" | "U" | "D",
  order: number,
  execution: number,
  now: Date,
): Map<string, string | number | Date | null> => {
  const row = new Map<string, string | number | Date | null>();
  for (const column of columnsOf(model, audit)) {
    if (column.name === "ID_EXECUTION") row.set(column.name, execution);
    else if (column.name === "ID_ORDER") row.set(column.name, order);
    else if (column.name === "ID_TYPE") row.set(column.name, type);
    else if (column.name === "DT_OPER") row.set(column.name, now);
    else if (values.has(column.name)) row.set(column.name, values.get(column.name) ?? null);
  }
  return row;
};

const insertInto = async (
  transaction: PeopleNetTransaction,
  model: HireModel,
  table: string,
  values: Map<string, string | number | Date | null>,
): Promise<number> => {
  const columns = columnsOf(model, table);
  const request = transaction.request();
  const names: string[] = [];
  const params: string[] = [];
  let index = 0;
  for (const [column, value] of values) {
    const definition = columns.find((entry) => entry.name === column);
    if (!definition) throw new JobChangeRehearsalError(`${table} no tiene la columna ${column}.`);
    const name = `p${index}`;
    index += 1;
    names.push(identifier(column));
    params.push(`@${name}`);
    request.input(name, sqlTypeOf(definition), value);
  }
  const result = await request.query(
    `INSERT INTO ${identifier(table)} (${names.join(", ")}) VALUES (${params.join(", ")})`,
  );
  return result.rowsAffected[0] ?? 0;
};

/**
 * Ejecuta el plan en una transacción. Devuelve, operación a operación, lo que
 * PeopleNet aceptó o el error exacto que devolvió, y si el cambio quedó
 * escrito o se deshizo.
 */
export const applyJobChange = async (
  situation: JobChangeSituation,
  plan: JobChangePlan,
  owner: JobChangeRowOwner,
  options: JobChangeApplyOptions = {},
): Promise<JobChangeRehearsalReport> => {
  const { commit = false, model = JOB_CHANGE_MODEL, now = new Date() } = options;
  if (plan.errors.length > 0) {
    throw new JobChangeRehearsalError("El plan tiene errores: no hay nada que ensayar.");
  }
  const steps: JobChangeRehearsalStep[] = [];
  const notes: string[] = [];
  let committed = false;
  const auditOrder = new Map<string, number>();
  // Filas de origen ya leídas en esta transacción: el `insert` que sustituye a
  // una fila borrada la clona de aquí, porque en la base ya no está.
  const sourceCache = new Map<string, Row>();
  const pool = await getPeopleNetWritePool();
  const transaction = createPeopleNetTransaction(pool);
  await transaction.begin(sql.ISOLATION_LEVEL.SERIALIZABLE);
  try {
    const sequence = await transaction.request().query<{ id: number }>(
      "SELECT NEXT VALUE FOR [M4RDC_SEQUENCE] AS id",
    );
    const execution = Number(sequence.recordset[0]?.id);
    if (!Number.isFinite(execution)) {
      throw new JobChangeRehearsalError("No se ha podido numerar la auditoría del ensayo.");
    }
    for (const operation of plan.operations) {
      const { table } = operation;
      const columns = columnsOf(model, table);
      const { clause, values: whereValues } = sourceWhere(table, operation);
      const step: JobChangeRehearsalStep = {
        table,
        kind: operation.kind,
        label: operation.label,
        statement:
          operation.kind === "insert"
            ? "insert"
            : operation.kind === "delete"
              ? "delete"
              : "update",
        status: "ok",
        rows: 0,
      };
      try {
        // La fila de origen, bloqueada dentro de la transacción.
        const read = transaction.request();
        read.input("org", sql.VarChar(4), situation.society);
        read.input("hr", sql.VarChar(30), situation.employeeId);
        for (const [name, value] of Object.entries(whereValues)) {
          if (name === "role") read.input(name, sql.Int, Number(value));
          else if (name === "start") read.input(name, sql.VarChar(10), value);
          else read.input(name, sql.VarChar(60), value);
        }
        const source = await read.query<Row>(
          `SELECT * FROM ${identifier(table)} WITH (UPDLOCK, HOLDLOCK) WHERE ${clause}`,
        );
        const cacheKey = `${table}|${clause}|${JSON.stringify(whereValues)}`;
        const read0 = source.recordset[0];
        if (read0) sourceCache.set(cacheKey, read0);
        const sourceRow = read0 ?? sourceCache.get(cacheKey);
        if (!sourceRow) {
          step.status = "error";
          step.message = "No se ha encontrado la fila de origen en PeopleNet.";
          steps.push(step);
          if (commit) break;
          continue;
        }
        if (operation.kind === "delete") {
          const remove = transaction.request();
          remove.input("org", sql.VarChar(4), situation.society);
          remove.input("hr", sql.VarChar(30), situation.employeeId);
          for (const [name, value] of Object.entries(whereValues)) {
            if (name === "role") remove.input(name, sql.Int, Number(value));
            else if (name === "start") remove.input(name, sql.VarChar(10), value);
            else remove.input(name, sql.VarChar(60), value);
          }
          const audit = AUDITED_TABLES.has(table) ? model.tables[table]?.audit : undefined;
          if (audit) {
            // La auditoría guarda la fila tal y como estaba antes de borrarla.
            const previous = new Map<string, string | number | Date | null>();
            for (const column of columnsOf(model, table)) {
              const value = sourceRow[column.name];
              if (value === undefined) continue;
              previous.set(
                column.name,
                value === null
                  ? null
                  : value instanceof Date
                    ? value
                    : typeof value === "number"
                      ? value
                      : String(value),
              );
            }
            const order = (auditOrder.get(audit) ?? 0) + 1;
            auditOrder.set(audit, order);
            const rows = await insertInto(
              transaction,
              model,
              audit,
              auditRow(model, audit, previous, "D", order, execution, now),
            );
            step.audit = { table: audit, rows };
          }
          const result = await remove.query(`DELETE FROM ${identifier(table)} WHERE ${clause}`);
          step.rows = result.rowsAffected[0] ?? 0;
        } else if (operation.kind === "insert") {
          const values = clonedValues(model, operation, sourceRow, owner, plan.roleName, now);
          step.rows = await insertInto(transaction, model, table, values);
          const audit = AUDITED_TABLES.has(table) ? model.tables[table]?.audit : undefined;
          if (audit) {
            const order = (auditOrder.get(audit) ?? 0) + 1;
            auditOrder.set(audit, order);
            const rows = await insertInto(
              transaction,
              model,
              audit,
              auditRow(model, audit, values, "I", order, execution, now),
            );
            step.audit = { table: audit, rows };
          }
        } else {
          const update = transaction.request();
          update.input("org", sql.VarChar(4), situation.society);
          update.input("hr", sql.VarChar(30), situation.employeeId);
          for (const [name, value] of Object.entries(whereValues)) {
            if (name === "role") update.input(name, sql.Int, Number(value));
            else if (name === "start") update.input(name, sql.VarChar(10), value);
            else update.input(name, sql.VarChar(60), value);
          }
          const sets: string[] = [];
          let index = 0;
          const applied = new Map<string, string | number | Date | null>();
          for (const entry of operation.columns) {
            const name = `s${index}`;
            index += 1;
            bind(update, columns, name, entry.column, entry.value);
            sets.push(`${identifier(entry.column)} = @${name}`);
            applied.set(entry.column, entry.value);
          }
          update.input("secUser", sql.VarChar(30), owner.secUser);
          update.input("appRole", sql.VarChar(30), owner.appRole);
          update.input("now", sql.DateTime, now);
          for (const column of STAMP_COLUMNS) {
            if (!columns.some((entry) => entry.name === column)) continue;
            const parameter =
              column === "DT_LAST_UPDATE" ? "now" : column === "ID_SECUSER" ? "secUser" : "appRole";
            sets.push(`${identifier(column)} = @${parameter}`);
          }
          applied.set("ID_SECUSER", owner.secUser);
          applied.set("ID_APPROLE", owner.appRole);
          applied.set("DT_LAST_UPDATE", now);
          const result = await update.query(
            `UPDATE ${identifier(table)} SET ${sets.join(", ")} WHERE ${clause}`,
          );
          step.rows = result.rowsAffected[0] ?? 0;
          const audit = AUDITED_TABLES.has(table) ? model.tables[table]?.audit : undefined;
          if (audit) {
            const order = (auditOrder.get(audit) ?? 0) + 1;
            auditOrder.set(audit, order);
            const merged = new Map<string, string | number | Date | null>();
            for (const column of columnsOf(model, table)) {
              const value = sourceRow[column.name];
              if (value !== undefined) {
                merged.set(
                  column.name,
                  value === null
                    ? null
                    : value instanceof Date
                      ? value
                      : typeof value === "number"
                        ? value
                        : String(value),
                );
              }
            }
            for (const [column, value] of applied) merged.set(column, value);
            const rows = await insertInto(
              transaction,
              model,
              audit,
              auditRow(model, audit, merged, "U", order, execution, now),
            );
            step.audit = { table: audit, rows };
          }
        }
      } catch (error) {
        step.status = "error";
        step.message = error instanceof Error ? error.message : String(error);
      }
      steps.push(step);
      // Grabando de verdad, el primer fallo deshace el cambio entero.
      if (commit && step.status === "error") break;
    }
    if (commit && steps.every((step) => step.status === "ok") && steps.length > 0) {
      await transaction.commit();
      committed = true;
    }
  } finally {
    // Mientras no se haya confirmado, la transacción se deshace siempre.
    if (!committed) await transaction.rollback().catch(() => undefined);
  }
  const failed = steps.filter((step) => step.status === "error").length;
  if (committed) {
    notes.push("El cambio está grabado en PeopleNet: ábrelo en Meta4 para contrastar los tramos.");
  } else if (failed === 0 && steps.length > 0) {
    notes.push(
      commit
        ? "La transacción no se ha confirmado: revisa los pasos antes de volver a intentarlo."
        : "PeopleNet aceptó todas las filas; la transacción se ha deshecho, así que no hay nada escrito.",
    );
  } else if (commit) {
    notes.push("Ninguna fila se ha grabado: el cambio entero se ha deshecho.");
  }
  return { rolledBack: !committed, committed, executed: steps.length, failed, steps, notes };
};
