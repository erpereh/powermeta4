import "server-only";

import generated from "./schema.generated.json";

export type OfflineColumn = {
  readonly name: string;
  /** Tipo SQL Server del diccionario Meta4 (`varchar`, `numeric`, `datetime`…). */
  readonly type: string;
  readonly length: number | null;
};

export type OfflineTable = {
  readonly name: string;
  readonly columns: readonly OfflineColumn[];
};

type GeneratedSchema = {
  readonly sequences: readonly string[];
  readonly tables: Record<string, readonly (readonly [string, string, number | null])[]>;
};

const schema = generated as unknown as GeneratedSchema;

/** Tabla del espejo que reproduce `INFORMATION_SCHEMA.COLUMNS` de SQL Server. */
export const INFORMATION_SCHEMA_TABLE = "INFORMATION_SCHEMA_COLUMNS";

/** Tabla del espejo que numera las secuencias de Meta4 (`M4RDC_SEQUENCE`). */
export const SEQUENCE_TABLE = "M4RDC_SEQUENCES";

export const OFFLINE_SEQUENCES: readonly string[] = schema.sequences;

const buildTables = (): Map<string, OfflineTable> => {
  const tables = new Map<string, OfflineTable>();
  for (const [name, columns] of Object.entries(schema.tables)) {
    tables.set(name, {
      name,
      columns: columns.map(([column, type, length]) => ({ name: column, type, length })),
    });
  }
  return tables;
};

export const OFFLINE_TABLES: ReadonlyMap<string, OfflineTable> = buildTables();

export type OfflineValueKind = "text" | "number" | "date" | "datetime" | "blob";

/** Clase de valor de una columna, para convertir lo que devuelve SQLite. */
export const valueKindOf = (type: string): OfflineValueKind => {
  switch (type) {
    case "int":
    case "numeric":
    case "decimal":
    case "float":
    case "real":
    case "smallint":
    case "tinyint":
    case "bigint":
    case "money":
      return "number";
    case "date":
      return "date";
    case "datetime":
    case "datetime2":
    case "smalldatetime":
      return "datetime";
    case "image":
    case "binary":
    case "varbinary":
      return "blob";
    default:
      return "text";
  }
};

const sqliteTypeOf = (type: string): string => {
  const kind = valueKindOf(type);
  if (kind === "number") return "NUMERIC";
  if (kind === "blob") return "BLOB";
  return "TEXT";
};

const quote = (identifier: string): string => `"${identifier.replaceAll('"', '""')}"`;

export const createTableStatement = (table: OfflineTable): string => {
  const columns = table.columns
    .map((column) => `${quote(column.name)} ${sqliteTypeOf(column.type)}`)
    .join(", ");
  return `CREATE TABLE IF NOT EXISTS ${quote(table.name)} (${columns})`;
};

export const addColumnStatement = (table: string, column: string): string =>
  `ALTER TABLE ${quote(table)} ADD COLUMN ${quote(column)} TEXT`;

/**
 * Clase de valor por nombre de columna. Los nombres de Meta4 son estables entre
 * tablas (`STD_DT_START` es siempre una fecha), así que basta el nombre para
 * devolver fechas como `Date`, como hace el controlador de SQL Server.
 */
const buildColumnKinds = (): Map<string, OfflineValueKind> => {
  const kinds = new Map<string, OfflineValueKind>();
  const conflicting = new Set<string>();
  for (const table of OFFLINE_TABLES.values()) {
    for (const column of table.columns) {
      const kind = valueKindOf(column.type);
      const previous = kinds.get(column.name);
      if (previous === undefined) {
        kinds.set(column.name, kind);
        continue;
      }
      if (previous === kind) continue;
      // Fecha y fecha-hora se tratan igual; cualquier otra discrepancia deja el
      // valor tal como lo guarda SQLite.
      if (
        (previous === "date" || previous === "datetime") &&
        (kind === "date" || kind === "datetime")
      ) {
        kinds.set(column.name, "datetime");
        continue;
      }
      conflicting.add(column.name);
    }
  }
  for (const column of conflicting) kinds.delete(column);
  return kinds;
};

export const OFFLINE_COLUMN_KINDS: ReadonlyMap<string, OfflineValueKind> = buildColumnKinds();

export const offlineTable = (name: string): OfflineTable | undefined =>
  OFFLINE_TABLES.get(name.toUpperCase());
