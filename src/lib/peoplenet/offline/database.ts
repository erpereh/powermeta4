import "server-only";

import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

import { resolveLocalDataPaths } from "@/server/database/paths";

import {
  addColumnStatement,
  createTableStatement,
  INFORMATION_SCHEMA_TABLE,
  OFFLINE_SEQUENCES,
  OFFLINE_TABLES,
  SEQUENCE_TABLE,
} from "./schema";
import { seedOfflineDatabase, SEED_VERSION } from "./seed";

const MIRROR_FILENAME = "peoplenet-offline.sqlite";
const MARKER_TABLE = "POWERMETA4_OFFLINE_MIRROR";

export const offlineDatabasePath = (): string =>
  path.join(resolveLocalDataPaths().rootDir, MIRROR_FILENAME);

/** Fecha fija del espejo: las lecturas «vigentes» no cambian de un día a otro. */
const pad = (value: number): string => String(value).padStart(2, "0");

const isoDate = (date: Date): string =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

const isoDateTime = (date: Date): string =>
  `${isoDate(date)} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;

/** Funciones de SQL Server que las sentencias usan y SQLite no trae. */
const registerFunctions = (database: DatabaseSync): void => {
  type SqlFunction = Parameters<DatabaseSync["function"]>[1];
  const define = (name: string, implementation: SqlFunction): void => {
    database.function(name, implementation);
  };
  define("GETDATE", () => isoDate(new Date()));
  define("SYSDATETIME", () => isoDateTime(new Date()));
  define("DB_NAME", () => "M4PRENOMINA_DEBUG");
  define("LEN", (value) =>
    value === null || value === undefined ? null : String(value).trimEnd().length,
  );
  define("LEFT", (value, length) =>
    value === null || value === undefined ? null : String(value).slice(0, Number(length)),
  );
  define("RIGHT", (value, length) => {
    if (value === null || value === undefined) return null;
    const text = String(value);
    const size = Number(length);
    return size <= 0 ? "" : text.slice(Math.max(0, text.length - size));
  });
  define("CHARINDEX", (needle, haystack) => {
    if (needle === null || haystack === null) return null;
    return String(haystack).indexOf(String(needle)) + 1;
  });
  const datePart = (value: unknown, from: number, length: number): number | null => {
    if (value === null || value === undefined) return null;
    const text = String(value);
    const part = Number(text.slice(from, from + length));
    return Number.isFinite(part) ? part : null;
  };
  define("YEAR", (value) => datePart(value, 0, 4));
  define("MONTH", (value) => datePart(value, 5, 2));
  define("DAY", (value) => datePart(value, 8, 2));
  define("DATALENGTH", (value) => {
    if (value === null || value === undefined) return null;
    if (value instanceof Uint8Array) return value.byteLength;
    return Buffer.byteLength(String(value), "utf8");
  });
  define("SPACE", (length) => " ".repeat(Math.max(0, Number(length))));
  define("REPLICATE", (value, times) => String(value ?? "").repeat(Math.max(0, Number(times))));
};

/** Al cambiar la siembra el espejo se rehace: es una base desechable. */
const dropEverything = (database: DatabaseSync): void => {
  const tables = database
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'")
    .all() as { name: string }[];
  for (const table of tables) database.exec(`DROP TABLE IF EXISTS "${table.name}"`);
};

const createSchema = (database: DatabaseSync): void => {
  database.exec(`CREATE TABLE IF NOT EXISTS ${MARKER_TABLE} (seed_version INTEGER NOT NULL)`);
  for (const table of OFFLINE_TABLES.values()) database.exec(createTableStatement(table));
  database.exec(
    `CREATE TABLE IF NOT EXISTS ${INFORMATION_SCHEMA_TABLE} (TABLE_CATALOG TEXT, TABLE_SCHEMA TEXT, TABLE_NAME TEXT, COLUMN_NAME TEXT, DATA_TYPE TEXT, CHARACTER_MAXIMUM_LENGTH NUMERIC, ORDINAL_POSITION NUMERIC)`,
  );
  database.exec(
    `CREATE TABLE IF NOT EXISTS ${SEQUENCE_TABLE} (NAME TEXT PRIMARY KEY, VALUE INTEGER NOT NULL)`,
  );
};

/** `INFORMATION_SCHEMA.COLUMNS`: varias lecturas descubren columnas por ahí. */
const fillInformationSchema = (database: DatabaseSync): void => {
  database.exec(`DELETE FROM ${INFORMATION_SCHEMA_TABLE}`);
  const insert = database.prepare(
    `INSERT INTO ${INFORMATION_SCHEMA_TABLE} (TABLE_CATALOG, TABLE_SCHEMA, TABLE_NAME, COLUMN_NAME, DATA_TYPE, CHARACTER_MAXIMUM_LENGTH, ORDINAL_POSITION) VALUES (?, ?, ?, ?, ?, ?, ?)`,
  );
  for (const table of OFFLINE_TABLES.values()) {
    let ordinal = 0;
    for (const column of table.columns) {
      ordinal += 1;
      insert.run(
        "M4PRENOMINA_DEBUG",
        "dbo",
        table.name,
        column.name,
        column.type,
        column.length,
        ordinal,
      );
    }
  }
};

const fillSequences = (database: DatabaseSync): void => {
  const insert = database.prepare(
    `INSERT INTO ${SEQUENCE_TABLE} (NAME, VALUE) VALUES (?, 1) ON CONFLICT(NAME) DO NOTHING`,
  );
  for (const sequence of OFFLINE_SEQUENCES) insert.run(sequence);
};

/** Siguiente valor de una secuencia de Meta4 reproducida en el espejo. */
export const nextSequenceValue = (database: DatabaseSync, sequence: string): number => {
  database
    .prepare(
      `INSERT INTO ${SEQUENCE_TABLE} (NAME, VALUE) VALUES (?, 1) ON CONFLICT(NAME) DO NOTHING`,
    )
    .run(sequence);
  database.prepare(`UPDATE ${SEQUENCE_TABLE} SET VALUE = VALUE + 1 WHERE NAME = ?`).run(sequence);
  const row = database.prepare(`SELECT VALUE FROM ${SEQUENCE_TABLE} WHERE NAME = ?`).get(sequence);
  return Number((row as { VALUE?: number } | undefined)?.VALUE ?? 1);
};

/** Añade al vuelo una columna que una sentencia pide y el espejo no tenía. */
export const ensureOfflineColumn = (
  database: DatabaseSync,
  table: string,
  column: string,
): boolean => {
  try {
    database.exec(addColumnStatement(table, column));
    console.warn("[peoplenet-offline] columna añadida al espejo", { table, column });
    return true;
  } catch {
    return false;
  }
};

/** Crea al vuelo una tabla que el diccionario no traía. */
export const ensureOfflineTable = (database: DatabaseSync, table: string): boolean => {
  try {
    database.exec(`CREATE TABLE IF NOT EXISTS "${table}" ("ID_ORGANIZATION" TEXT)`);
    console.warn("[peoplenet-offline] tabla añadida al espejo", { table });
    return true;
  } catch {
    return false;
  }
};

type MirrorGlobal = {
  __powermeta4PeopleNetMirror?: DatabaseSync;
  __powermeta4PeopleNetMirrorPath?: string;
};

const mirrorGlobal = globalThis as MirrorGlobal;

const openMirror = (databasePath: string): DatabaseSync => {
  mkdirSync(path.dirname(databasePath), { recursive: true });
  const database = new DatabaseSync(databasePath, { allowExtension: false, timeout: 5000 });
  database.exec(
    "PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000; PRAGMA foreign_keys = OFF;",
  );
  registerFunctions(database);
  let rebuild = false;
  try {
    database.exec("BEGIN IMMEDIATE");
    database.exec(`CREATE TABLE IF NOT EXISTS ${MARKER_TABLE} (seed_version INTEGER NOT NULL)`);
    const marker = database.prepare(`SELECT seed_version FROM ${MARKER_TABLE}`).get();
    rebuild = marker?.seed_version !== SEED_VERSION;
    if (rebuild) dropEverything(database);
    createSchema(database);
    if (rebuild) {
      fillInformationSchema(database);
      fillSequences(database);
      seedOfflineDatabase(database);
      database.prepare(`INSERT INTO ${MARKER_TABLE} (seed_version) VALUES (?)`).run(SEED_VERSION);
    }
    database.exec("COMMIT");
  } catch (error) {
    if (database.isTransaction) database.exec("ROLLBACK");
    database.close();
    throw error;
  }
  if (rebuild)
    console.warn("[peoplenet-offline] espejo local sembrado", {
      path: databasePath,
      seedVersion: SEED_VERSION,
    });
  return database;
};

export const getOfflineDatabase = (): DatabaseSync => {
  const databasePath = offlineDatabasePath();
  if (
    mirrorGlobal.__powermeta4PeopleNetMirror?.isOpen &&
    mirrorGlobal.__powermeta4PeopleNetMirrorPath === databasePath
  ) {
    return mirrorGlobal.__powermeta4PeopleNetMirror;
  }
  if (mirrorGlobal.__powermeta4PeopleNetMirror?.isOpen) {
    mirrorGlobal.__powermeta4PeopleNetMirror.close();
  }
  mirrorGlobal.__powermeta4PeopleNetMirror = openMirror(databasePath);
  mirrorGlobal.__powermeta4PeopleNetMirrorPath = databasePath;
  return mirrorGlobal.__powermeta4PeopleNetMirror;
};

export const closeOfflineDatabase = (): void => {
  if (mirrorGlobal.__powermeta4PeopleNetMirror?.isOpen) {
    mirrorGlobal.__powermeta4PeopleNetMirror.close();
  }
  delete mirrorGlobal.__powermeta4PeopleNetMirror;
  delete mirrorGlobal.__powermeta4PeopleNetMirrorPath;
};
