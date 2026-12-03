/**
 * Genera el esquema del espejo local de PeopleNet
 * (`src/lib/peoplenet/offline/schema.generated.json`).
 *
 * Solo usa metadatos ya versionados en el repositorio: las columnas reales de
 * `docs/portal/implementacion/evidencias-vm/contracts.json` (volcado del
 * diccionario, sin datos de personas) y el modelo del alta
 * (`src/lib/meta4/hire/direct/model.generated.json`). Las tablas se descubren
 * leyendo las sentencias SQL del propio código, de modo que el espejo cubra
 * exactamente lo que powermeta4 consulta.
 *
 *   npm run peoplenet:offline-schema
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

type ContractColumn = {
  readonly table: string;
  readonly column: string;
  readonly type: string;
  readonly length: number | null;
  readonly precision?: number | null;
  readonly scale?: number | null;
};

type ContractsFile = { readonly columns: Record<string, readonly ContractColumn[]> };

type HireModelColumn = {
  readonly name: string;
  readonly sqlType: string;
  readonly length?: number;
  readonly precision?: number;
  readonly scale?: number;
  readonly pk?: number;
};

type HireModelFile = {
  readonly tables: Record<string, { readonly columns: readonly HireModelColumn[] }>;
};

export type OfflineColumn = {
  readonly name: string;
  readonly type: string;
  readonly length: number | null;
};

const ROOT = process.cwd();
const CONTRACTS = path.join(ROOT, "docs/portal/implementacion/evidencias-vm/contracts.json");
const HIRE_MODEL = path.join(ROOT, "src/lib/meta4/hire/direct/model.generated.json");
const OUTPUT = path.join(ROOT, "src/lib/peoplenet/offline/schema.generated.json");
const SCAN_DIRECTORIES = ["src", "scripts"];

/** Prefijos de los objetos físicos de Meta4 / PeopleNet. */
const TABLE_PREFIX = /^(?:M4[A-Z]{2,4}_|STD_|AUC_|SR[A-Z]{2}_|CYC_|SNTC_)/;

/** Nombres que parecen tabla pero no lo son. */
const NOT_A_TABLE = new Set([
  "M4PRENOMINA", // nombre de la base, no de una tabla
  "M4CSP_AC_HR_", // prefijo citado en comentarios
  "M4SCO_AC_HR_",
  "STD_HR_PERIOD_ROW", // alias de un CTE
]);

const isSource = (file: string): boolean =>
  (file.endsWith(".ts") || file.endsWith(".tsx")) && !file.endsWith(".d.ts");

const walk = (directory: string): string[] => {
  const files: string[] = [];
  for (const entry of readdirSync(directory)) {
    const absolute = path.join(directory, entry);
    if (statSync(absolute).isDirectory()) {
      files.push(...walk(absolute));
      continue;
    }
    if (isSource(absolute)) files.push(absolute);
  }
  return files;
};

/**
 * Tablas citadas en el código: tras `FROM` / `JOIN` / `INTO` / `UPDATE` y en los
 * literales de los contratos del registro del portal (`tables: [...]`).
 */
export const collectReferencedTables = (
  sources: readonly string[],
  known: ReadonlySet<string>,
): Set<string> => {
  const tables = new Set<string>();
  const add = (name: string | undefined, onlyKnown: boolean): void => {
    if (!name) return;
    const upper = name.toUpperCase();
    if (!TABLE_PREFIX.test(upper) || NOT_A_TABLE.has(upper)) return;
    // Un literal suelto puede ser el nombre de una columna: solo cuenta si el
    // diccionario lo conoce como tabla. Tras FROM/JOIN sí es una tabla.
    if (onlyKnown && !known.has(upper)) return;
    tables.add(upper);
  };
  for (const file of sources) {
    const code = readFileSync(file, "utf8");
    for (const match of code.matchAll(/\b(?:FROM|JOIN|INTO|UPDATE)\s+\[?([A-Za-z0-9_]{4,})\]?/gi)) {
      add(match[1], false);
    }
    for (const match of code.matchAll(/["']([A-Za-z0-9_]{4,})["']/g)) add(match[1], true);
  }
  return tables;
};

const normalizeType = (type: string): string => type.trim().toLowerCase();

const fromContracts = (contracts: ContractsFile): Map<string, OfflineColumn[]> => {
  const tables = new Map<string, OfflineColumn[]>();
  for (const [table, columns] of Object.entries(contracts.columns)) {
    tables.set(
      table.toUpperCase(),
      columns.map((column) => ({
        name: column.column.toUpperCase(),
        type: normalizeType(column.type),
        length: column.length ?? null,
      })),
    );
  }
  return tables;
};

const fromHireModel = (model: HireModelFile): Map<string, OfflineColumn[]> => {
  const tables = new Map<string, OfflineColumn[]>();
  for (const [table, definition] of Object.entries(model.tables)) {
    tables.set(
      table.toUpperCase(),
      definition.columns.map((column) => ({
        name: column.name.toUpperCase(),
        type: normalizeType(column.sqlType),
        length: column.length ?? null,
      })),
    );
  }
  return tables;
};

/**
 * Tablas que el volcado del diccionario no trae y que powermeta4 sí consulta.
 * Las columnas son las que aparecen en las sentencias del propio código; el
 * espejo las crea vacías cuando no se siembran.
 */
const EXTRA_TABLES: Record<string, readonly OfflineColumn[]> = {
  M4CSP_INF_RESULT1: [
    { name: "ID_ORGANIZATION", type: "varchar", length: 4 },
    { name: "CSP_ID_INFORME", type: "varchar", length: 30 },
    { name: "CSP_DT_RUN", type: "datetime", length: null },
    { name: "SCO_DT_ACCRUED", type: "datetime", length: null },
    { name: "SCO_ID_PAY_FREQ", type: "varchar", length: 3 },
    { name: "CSP_FECHA_EJEC", type: "datetime", length: null },
    { name: "CSP_ID_LINEA", type: "numeric", length: null },
    { name: "CSP_RESULTADO", type: "image", length: null },
    { name: "DT_LAST_UPDATE", type: "datetime", length: null },
  ],
  M4CSP_VPT: [
    { name: "ID_ORGANIZATION", type: "varchar", length: 4 },
    { name: "CSP_ID_VPT", type: "varchar", length: 30 },
    { name: "CSP_N_VPT", type: "varchar", length: 120 },
    { name: "DT_LAST_UPDATE", type: "datetime", length: null },
  ],
  M4CYC_ESTRUCTURA: [
    { name: "ID_ORGANIZATION", type: "varchar", length: 4 },
    { name: "ID_ESTRUCTURA", type: "varchar", length: 6 },
    { name: "N_ESTRUCTURA", type: "varchar", length: 120 },
    { name: "DT_START", type: "datetime", length: null },
    { name: "DT_END", type: "datetime", length: null },
    { name: "SCO_ID_HR", type: "varchar", length: 30 },
    { name: "CYC_ID_ESTRUCTURA", type: "varchar", length: 30 },
    { name: "CYC_N_ESTRUCTURA", type: "varchar", length: 120 },
    { name: "DT_LAST_UPDATE", type: "datetime", length: null },
  ],
  M4RSC_USR_TYPES: [
    { name: "ID_USR_TYPE", type: "varchar", length: 30 },
    { name: "N_USR_TYPE", type: "varchar", length: 120 },
    { name: "DT_LAST_UPDATE", type: "datetime", length: null },
  ],
  M4SCO_HR_PAY_DOC1: [
    { name: "ID_ORGANIZATION", type: "varchar", length: 4 },
    { name: "SCO_ID_HR", type: "varchar", length: 30 },
    { name: "SCO_OR_PAY_DOC", type: "numeric", length: null },
    { name: "SCO_ID_LINE", type: "numeric", length: null },
    { name: "SCO_DOC", type: "image", length: null },
    { name: "DT_LAST_UPDATE", type: "datetime", length: null },
  ],
  M4SCO_PAY_FR_NUM: [
    { name: "ID_ORGANIZATION", type: "varchar", length: 4 },
    { name: "SCO_ID_PAY_FREQ", type: "varchar", length: 30 },
    { name: "SCO_NUM_PAY_MON", type: "numeric", length: null },
    { name: "SCO_NUM_PAYS", type: "numeric", length: null },
    { name: "DT_LAST_UPDATE", type: "datetime", length: null },
  ],
  M4SSP_IR_COLUMNS_CONFIG: [
    { name: "ID_ORGANIZATION", type: "varchar", length: 4 },
    { name: "SSP_ID_OUTPUT", type: "varchar", length: 30 },
    { name: "SSP_ID_COLUMN", type: "varchar", length: 30 },
    { name: "ID_ITEM", type: "varchar", length: 60 },
    { name: "ID_NODE", type: "varchar", length: 60 },
    { name: "OPERATION", type: "numeric", length: null },
    { name: "DT_LAST_UPDATE", type: "datetime", length: null },
  ],
  M4SSP_IR_ITEM_MAP_ACUM: [
    { name: "ID_ORGANIZATION", type: "varchar", length: 4 },
    { name: "ID_TI_ACUM", type: "varchar", length: 60 },
    { name: "ID_TI", type: "varchar", length: 60 },
    { name: "SCO_SEQUENCE", type: "numeric", length: null },
    { name: "ID_ITEM_ACUM", type: "varchar", length: 60 },
    { name: "ID_ITEM_CLAS", type: "varchar", length: 60 },
    { name: "SCO_VALUE_CLAS", type: "varchar", length: 60 },
    { name: "ID_ITEM_SUBCLAS", type: "varchar", length: 60 },
    { name: "SCO_VALUE_SUBCLAS", type: "varchar", length: 60 },
    { name: "ID_ITEM_NORMA", type: "varchar", length: 60 },
    { name: "SCO_VALUE_NORMA", type: "varchar", length: 60 },
    { name: "DT_LAST_UPDATE", type: "datetime", length: null },
  ],
  M4SSP_OUTPUT_COLUMNS: [
    { name: "ID_ORGANIZATION", type: "varchar", length: 4 },
    { name: "SSP_ID_OUTPUT", type: "varchar", length: 30 },
    { name: "SSP_ID_COLUMN", type: "varchar", length: 30 },
    { name: "SSP_NM_COLUMN", type: "varchar", length: 120 },
    { name: "SSP_NM_GROUP", type: "varchar", length: 120 },
    { name: "SSP_ORDER", type: "numeric", length: null },
    { name: "OPERATION", type: "numeric", length: null },
    { name: "DT_LAST_UPDATE", type: "datetime", length: null },
  ],
  M4RCH_ORG_TREE: [
    { name: "ID_ORGANIZATION", type: "varchar", length: 4 },
    { name: "ID_PAR_ORGANIZATIO", type: "varchar", length: 4 },
    { name: "DISTANCE", type: "numeric", length: null },
    { name: "DT_LAST_UPDATE", type: "datetime", length: null },
  ],
  M4SSP_REL_LAB: [
    { name: "ID_ORGANIZATION", type: "varchar", length: 4 },
    { name: "SSP_ID_REL_LAB", type: "varchar", length: 30 },
    { name: "SSP_N_REL_LAB", type: "varchar", length: 120 },
    { name: "DT_LAST_UPDATE", type: "datetime", length: null },
  ],
  SRCO_VALIDATION: [
    { name: "ID_ORGANIZATION", type: "varchar", length: 4 },
    { name: "ID_VALIDATION", type: "varchar", length: 60 },
    { name: "N_VALIDATION", type: "varchar", length: 120 },
    { name: "DT_LAST_UPDATE", type: "datetime", length: null },
  ],
};

/** Secuencias de Meta4 que el espejo numera en una tabla propia. */
const SEQUENCES = ["M4RDC_SEQUENCE"] as const;

const main = (): void => {
  const contracts = JSON.parse(readFileSync(CONTRACTS, "utf8")) as ContractsFile;
  const hireModel = JSON.parse(readFileSync(HIRE_MODEL, "utf8")) as HireModelFile;
  const contractTables = fromContracts(contracts);
  const hireTables = fromHireModel(hireModel);

  const sources = SCAN_DIRECTORIES.flatMap((directory) => walk(path.join(ROOT, directory))).filter(
    (file) => !file.includes(".test."),
  );
  const known = new Set([
    ...contractTables.keys(),
    ...hireTables.keys(),
    ...Object.keys(EXTRA_TABLES),
  ]);
  const referenced = collectReferencedTables(sources, known);
  for (const table of Object.keys(EXTRA_TABLES)) referenced.add(table);
  for (const table of hireTables.keys()) referenced.add(table);

  const tables: Record<string, (readonly [string, string, number | null])[]> = {};
  const unknown: string[] = [];
  for (const table of [...referenced].sort()) {
    const columns =
      contractTables.get(table) ?? hireTables.get(table) ?? EXTRA_TABLES[table] ?? null;
    if (!columns) {
      unknown.push(table);
      continue;
    }
    // Una tabla sin columnas no se puede crear en SQLite.
    if (columns.length === 0) {
      unknown.push(table);
      continue;
    }
    const seen = new Set<string>();
    tables[table] = columns
      .filter((column) => {
        if (seen.has(column.name)) return false;
        seen.add(column.name);
        return true;
      })
      .map((column) => [column.name, column.type, column.length] as const);
  }

  const payload = {
    generatedFrom: {
      contracts: path.relative(ROOT, CONTRACTS).replaceAll("\\", "/"),
      hireModel: path.relative(ROOT, HIRE_MODEL).replaceAll("\\", "/"),
      scanned: SCAN_DIRECTORIES,
      note: "Solo metadatos: nombres de tabla, columna, tipo y longitud. Nunca datos de personas.",
    },
    sequences: SEQUENCES,
    tables,
  };
  writeFileSync(OUTPUT, `${JSON.stringify(payload, null, 2)}\n`, "utf8");

  const columnCount = Object.values(tables).reduce((total, columns) => total + columns.length, 0);
  console.log(
    `[peoplenet-offline] ${Object.keys(tables).length} tablas y ${columnCount} columnas en ${path
      .relative(ROOT, OUTPUT)
      .replaceAll("\\", "/")}`,
  );
  if (unknown.length > 0) {
    console.log(
      `[peoplenet-offline] sin columnas en el diccionario (${unknown.length}): ${unknown.join(", ")}`,
    );
  }
};

main();
