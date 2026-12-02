import "server-only";

import type { DatabaseSync } from "node:sqlite";

import type {
  PeopleNetPool,
  PeopleNetRequest,
  PeopleNetResult,
  PeopleNetTransaction,
} from "../sql-surface";
import {
  ensureOfflineColumn,
  ensureOfflineTable,
  getOfflineDatabase,
  nextSequenceValue,
} from "./database";
import { INFORMATION_SCHEMA_TABLE, OFFLINE_COLUMN_KINDS } from "./schema";
import { referencedParameters, sequenceRequest, translateTSql } from "./tsql";

type SqliteValue = string | number | bigint | null | Uint8Array;

const pad = (value: number): string => String(value).padStart(2, "0");

/**
 * Las fechas se guardan como texto ISO. Se leen y escriben en UTC, como el
 * controlador de SQL Server (`options.useUTC`), de modo que una `Date` a
 * medianoche viaje como `YYYY-MM-DD` y una con hora como `YYYY-MM-DD HH:MM:SS`
 * sin que el huso horario del equipo mueva el día.
 */
const dateToSqlite = (value: Date): string => {
  const date = `${value.getUTCFullYear()}-${pad(value.getUTCMonth() + 1)}-${pad(value.getUTCDate())}`;
  if (
    value.getUTCHours() === 0 &&
    value.getUTCMinutes() === 0 &&
    value.getUTCSeconds() === 0 &&
    value.getUTCMilliseconds() === 0
  ) {
    return date;
  }
  return `${date} ${pad(value.getUTCHours())}:${pad(value.getUTCMinutes())}:${pad(value.getUTCSeconds())}`;
};

const toSqlite = (value: unknown): SqliteValue => {
  if (value === null || value === undefined) return null;
  if (value instanceof Date) return dateToSqlite(value);
  if (typeof value === "boolean") return value ? 1 : 0;
  // SQLite guarda un número de JS como REAL, y una columna de texto lo
  // convertiría en «1.0». Los enteros viajan como entero, igual que en
  // SQL Server, para que las comparaciones con columnas de texto encajen.
  if (typeof value === "number") return Number.isInteger(value) ? BigInt(value) : value;
  if (typeof value === "bigint") return value;
  if (value instanceof Uint8Array) return value;
  if (typeof value === "string") return value;
  return String(value);
};

const DATE_TEXT = /^\d{4}-\d{2}-\d{2}(?: \d{2}:\d{2}:\d{2}(?:\.\d+)?)?$/;

/** Devuelve los valores como lo haría el controlador de SQL Server. */
const fromSqlite = (column: string, value: unknown): unknown => {
  if (value === null || value === undefined) return null;
  if (value instanceof Uint8Array) return Buffer.from(value);
  const kind = OFFLINE_COLUMN_KINDS.get(column);
  const isDate = kind === "date" || kind === "datetime";
  if (isDate && typeof value === "string" && DATE_TEXT.test(value)) {
    return new Date(value.length === 10 ? `${value}T00:00:00Z` : `${value.replace(" ", "T")}Z`);
  }
  if (typeof value === "bigint") return Number(value);
  return value;
};

const normalizeRow = (row: Record<string, unknown>): Record<string, unknown> => {
  const result: Record<string, unknown> = {};
  for (const [column, value] of Object.entries(row)) result[column] = fromSqlite(column, value);
  return result;
};

const IS_READ = /^\s*(?:SELECT|WITH)\b/i;

/** Palabras que siguen a una tabla sin ser su alias. */
const NOT_AN_ALIAS =
  /^(?:ON|WHERE|SET|GROUP|ORDER|LEFT|RIGHT|INNER|OUTER|JOIN|UNION|VALUES|SELECT|WITH|AND|OR|HAVING|LIMIT|CROSS)$/;

/** Alias → tabla de la sentencia, para saber a qué tabla falta una columna. */
const aliasMap = (statement: string): Map<string, string> => {
  const aliases = new Map<string, string>();
  for (const match of statement.matchAll(
    /\b(?:FROM|JOIN|INTO|UPDATE)\s+\[?([A-Za-z0-9_]+)\]?(?:\s+(?:AS\s+)?\[?([A-Za-z0-9_]+)\]?)?/gi,
  )) {
    const table = match[1].toUpperCase();
    const alias = match[2]?.toUpperCase();
    aliases.set(table, table);
    if (alias && !NOT_AN_ALIAS.test(alias)) aliases.set(alias, table);
  }
  return aliases;
};

const MISSING_TABLE = /no such table:\s*(?:main\.)?"?([A-Za-z0-9_]+)"?/i;
const MISSING_COLUMN = /no such column:\s*"?(?:([A-Za-z0-9_]+)\.)?([A-Za-z0-9_]+)"?/i;

type Executor = { readonly database: DatabaseSync };

const createRequest = (executor: Executor): PeopleNetRequest => {
  const parameters = new Map<string, unknown>();
  const request: PeopleNetRequest = {
    input(name: string, _type: unknown, value: unknown) {
      parameters.set(name, value);
      return request;
    },
    async query<Row = Record<string, unknown>>(statement: string): Promise<PeopleNetResult<Row>> {
      const { database } = executor;
      const sequence = sequenceRequest(statement);
      if (sequence) {
        const value = nextSequenceValue(database, sequence);
        const alias = /\bAS\s+\[?([A-Za-z0-9_]+)\]?/i.exec(statement)?.[1] ?? "value";
        return {
          recordset: [{ [alias]: value } as Row],
          rowsAffected: [1],
        };
      }
      const translated = translateTSql(statement, {
        informationSchemaTable: INFORMATION_SCHEMA_TABLE,
      });
      const names = referencedParameters(translated);
      const values: Record<string, SqliteValue> = {};
      for (const [name, value] of parameters) {
        if (names.has(name)) values[name] = toSqlite(value);
      }
      const read = IS_READ.test(translated);
      for (let attempt = 0; attempt < 24; attempt += 1) {
        try {
          const prepared = database.prepare(translated);
          if (read) {
            const rows = prepared.all(values) as Record<string, unknown>[];
            return {
              recordset: rows.map((row) => normalizeRow(row)) as Row[],
              rowsAffected: [rows.length],
            };
          }
          const changes = prepared.run(values);
          return { recordset: [], rowsAffected: [Number(changes.changes)] };
        } catch (error) {
          if (!(error instanceof Error) || !repair(database, translated, error.message)) throw error;
        }
      }
      throw new Error("El espejo local de PeopleNet no ha podido completar la consulta.");
    },
  };
  return request;
};

/**
 * Hueco del espejo: una tabla o una columna que el diccionario versionado no
 * traía. Se crea vacía y se reintenta, de modo que la pantalla muestre «sin
 * datos» en lugar de un error, y se avisa por consola.
 */
const repair = (database: DatabaseSync, statement: string, message: string): boolean => {
  const table = MISSING_TABLE.exec(message);
  if (table) return ensureOfflineTable(database, table[1].toUpperCase());
  const column = MISSING_COLUMN.exec(message);
  if (!column) return false;
  const name = column[2].toUpperCase();
  const aliases = aliasMap(statement);
  const owner = column[1] ? aliases.get(column[1].toUpperCase()) : undefined;
  if (owner) return ensureOfflineColumn(database, owner, name);
  let repaired = false;
  for (const candidate of new Set(aliases.values())) {
    if (ensureOfflineColumn(database, candidate, name)) repaired = true;
  }
  return repaired;
};

// El espejo es un único fichero con una conexión: una transacción a la vez,
// como la base real con la conexión de escritura.
let openTransactions = 0;

const createTransaction = (): PeopleNetTransaction => {
  const executor: Executor = { database: getOfflineDatabase() };
  let active = false;
  return {
    async begin() {
      if (active) return;
      if (openTransactions > 0) {
        throw new Error(
          "El espejo local ya tiene una transacción abierta; espera a que termine el ensayo en curso.",
        );
      }
      executor.database.exec("BEGIN IMMEDIATE");
      active = true;
      openTransactions += 1;
    },
    async commit() {
      if (!active) return;
      executor.database.exec("COMMIT");
      active = false;
      openTransactions -= 1;
    },
    async rollback() {
      if (!active) return;
      executor.database.exec("ROLLBACK");
      active = false;
      openTransactions -= 1;
    },
    request() {
      return createRequest(executor);
    },
  };
};

export type OfflinePool = PeopleNetPool & { transaction(): PeopleNetTransaction };

export const createOfflinePool = (): OfflinePool => {
  const executor: Executor = { database: getOfflineDatabase() };
  return {
    transaction() {
      return createTransaction();
    },
    get connected() {
      return executor.database.isOpen;
    },
    get connecting() {
      return false;
    },
    request() {
      return createRequest(executor);
    },
    async close() {
      // El espejo es un fichero local compartido por el proceso: no se cierra
      // al cerrar un pool, igual que la base local de powermeta4.
    },
  };
};
