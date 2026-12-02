/**
 * Traducción de las sentencias T-SQL que powermeta4 envía a PeopleNet al
 * dialecto de SQLite, para el espejo local del modo DEBUG. No es un traductor
 * general: cubre exactamente las construcciones que usan las consultas del
 * repositorio y rechaza con un error claro las que no sabe reproducir.
 */

export class OfflineSqlUnsupportedError extends Error {
  constructor(readonly construct: string) {
    super(
      `El espejo local de PeopleNet no reproduce «${construct}»; esa lectura no está disponible sin la base real.`,
    );
    this.name = "OfflineSqlUnsupportedError";
  }
}

/** Construcciones de SQL Server sin equivalente en SQLite. */
const UNSUPPORTED: readonly (readonly [RegExp, string])[] = [
  [/\bPIVOT\s*\(/i, "PIVOT"],
  [/\bUNPIVOT\s*\(/i, "UNPIVOT"],
  [/\bOPENJSON\s*\(/i, "OPENJSON"],
  [/\bFOR\s+XML\b/i, "FOR XML"],
  [/\bFOR\s+JSON\b/i, "FOR JSON"],
];

const SEQUENCE_PATTERN = /\bNEXT\s+VALUE\s+FOR\s+\[?([A-Za-z0-9_]+)\]?/i;

/** Secuencia pedida por la sentencia (`SELECT NEXT VALUE FOR …`), si la hay. */
export const sequenceRequest = (statement: string): string | null =>
  SEQUENCE_PATTERN.exec(statement)?.[1]?.toUpperCase() ?? null;

/** Recorre la sentencia saltando literales de texto y comentarios. */
const skipLiteral = (statement: string, index: number): number => {
  const quote = statement[index];
  if (quote !== "'" && quote !== '"') return index;
  let position = index + 1;
  while (position < statement.length) {
    if (statement[position] === quote) {
      if (statement[position + 1] === quote) {
        position += 2;
        continue;
      }
      return position + 1;
    }
    position += 1;
  }
  return position;
};

/**
 * Fin del ámbito de la `SELECT` que empieza en `from`: el paréntesis que la
 * cierra o el final de la sentencia.
 */
const scopeEnd = (statement: string, from: number): number => {
  let depth = 0;
  let position = from;
  while (position < statement.length) {
    const character = statement[position];
    if (character === "'" || character === '"') {
      position = skipLiteral(statement, position);
      continue;
    }
    if (character === "(") depth += 1;
    else if (character === ")") {
      if (depth === 0) return position;
      depth -= 1;
    }
    position += 1;
  }
  return statement.length;
};

/** Argumentos de una llamada cuyo `(` está en `open`, separados por comas de primer nivel. */
const callArguments = (
  statement: string,
  open: number,
): { readonly args: readonly string[]; readonly end: number } => {
  const args: string[] = [];
  let depth = 0;
  let start = open + 1;
  let position = start;
  while (position < statement.length) {
    const character = statement[position];
    if (character === "'" || character === '"') {
      position = skipLiteral(statement, position);
      continue;
    }
    if (character === "(") depth += 1;
    else if (character === ")") {
      if (depth === 0) {
        args.push(statement.slice(start, position));
        return { args, end: position + 1 };
      }
      depth -= 1;
    } else if (character === "," && depth === 0) {
      args.push(statement.slice(start, position));
      start = position + 1;
    }
    position += 1;
  }
  return { args, end: statement.length };
};

/** Encuentra la siguiente llamada a `name(` fuera de literales. */
const findCall = (statement: string, name: string, fromIndex = 0): number => {
  const pattern = new RegExp(`\\b${name}\\s*\\(`, "gi");
  pattern.lastIndex = fromIndex;
  for (let match = pattern.exec(statement); match; match = pattern.exec(statement)) {
    let position = 0;
    let inside = false;
    while (position < match.index) {
      if (statement[position] === "'") {
        const next = skipLiteral(statement, position);
        if (match.index < next) {
          inside = true;
          break;
        }
        position = next;
        continue;
      }
      position += 1;
    }
    if (!inside) return match.index;
  }
  return -1;
};

const TEXT_TYPES = /^(?:n?varchar|n?char|n?text|sysname|uniqueidentifier)/i;
const DATE_TYPES = /^date$/i;
const DATETIME_TYPES = /^(?:datetime2?|smalldatetime|time)/i;
const NUMBER_TYPES = /^(?:int|bigint|smallint|tinyint|numeric|decimal|float|real|money|bit)/i;

/** `A + ' ' + B` concatena texto en T-SQL; en SQLite es `||`. */
export const plusToConcat = (expression: string): string => {
  let result = "";
  let depth = 0;
  let position = 0;
  while (position < expression.length) {
    const character = expression[position];
    if (character === "'" || character === '"') {
      const next = skipLiteral(expression, position);
      result += expression.slice(position, next);
      position = next;
      continue;
    }
    if (character === "(") depth += 1;
    if (character === ")") depth -= 1;
    if (character === "+" && depth === 0) {
      result += "||";
      position += 1;
      continue;
    }
    result += character;
    position += 1;
  }
  return result;
};

/** Convierte a `||` los `+` pegados a un literal de texto. */
const literalConcat = (statement: string): string => {
  let result = "";
  let position = 0;
  while (position < statement.length) {
    const character = statement[position];
    if (character === "'" || character === '"') {
      const next = skipLiteral(statement, position);
      result += statement.slice(position, next);
      position = next;
      continue;
    }
    if (character === "+") {
      const before = result.trimEnd().at(-1);
      const after = statement.slice(position + 1).trimStart().at(0);
      if (before === "'" || after === "'") {
        result += "||";
        position += 1;
        continue;
      }
    }
    result += character;
    position += 1;
  }
  return result;
};

const textExpression = (expression: string): string => `CAST(${plusToConcat(expression)} AS TEXT)`;

/** Fecha ISO guardada como texto: `substr` reproduce los estilos 23 y 120. */
const datePrefix = (expression: string, length: number): string =>
  `substr(${textExpression(expression)}, 1, ${length})`;

/** Índice del paréntesis que cierra el que empieza en `open`. */
const matchingParen = (statement: string, open: number): number => {
  let depth = 0;
  let position = open;
  while (position < statement.length) {
    const character = statement[position];
    if (character === "'" || character === '"') {
      position = skipLiteral(statement, position);
      continue;
    }
    if (character === "(") depth += 1;
    else if (character === ")") {
      depth -= 1;
      if (depth === 0) return position;
    }
    position += 1;
  }
  return statement.length;
};

/** Separa `WHERE …` de `ORDER BY …` al nivel de la propia subconsulta. */
const splitOrderBy = (rest: string): { readonly where: string; readonly order: string } => {
  let depth = 0;
  let position = 0;
  let found = -1;
  while (position < rest.length) {
    const character = rest[position];
    if (character === "'" || character === '"') {
      position = skipLiteral(rest, position);
      continue;
    }
    if (character === "(") depth += 1;
    else if (character === ")") depth -= 1;
    else if (depth === 0 && /^ORDER\s+BY\b/i.test(rest.slice(position))) found = position;
    position += 1;
  }
  return found < 0
    ? { where: rest, order: "" }
    : { where: rest.slice(0, found), order: rest.slice(found) };
};

const APPLY_SUBQUERY =
  /^\s*SELECT\s+TOP\s+1\s+(?:\*|[A-Za-z0-9_]+\s*\.\s*\*)\s+FROM\s+\[?([A-Za-z0-9_]+)\]?\s+(?:AS\s+)?([A-Za-z0-9_]+)([\s\S]*)$/i;

/**
 * `OUTER APPLY (SELECT TOP 1 * FROM T X WHERE … ORDER BY …) A` → `LEFT JOIN T A`
 * cuya condición elige esa misma fila con una subconsulta correlacionada, que
 * SQLite sí admite en el `ON`. `CROSS APPLY` se traduce como `JOIN`.
 */
const rewriteApply = (statement: string): string => {
  let result = statement;
  for (let safety = 0; safety < 20; safety += 1) {
    const match = /\b(CROSS|OUTER)\s+APPLY\s*\(/i.exec(result);
    if (!match) break;
    const open = match.index + match[0].length - 1;
    const close = matchingParen(result, open);
    const body = result.slice(open + 1, close);
    const aliasMatch = /^\s*(?:AS\s+)?([A-Za-z0-9_]+)/i.exec(result.slice(close + 1));
    const parsed = APPLY_SUBQUERY.exec(body);
    if (!parsed || !aliasMatch) throw new OfflineSqlUnsupportedError(`${match[1]} APPLY`);
    const [, table, inner, rest] = parsed;
    const alias = aliasMatch[1];
    const { where, order } = splitOrderBy(rest);
    const join = match[1].toUpperCase() === "CROSS" ? "JOIN" : "LEFT JOIN";
    const replacement = `${join} ${table} ${alias} ON ${alias}.rowid = (SELECT ${inner}.rowid FROM ${table} ${inner}${where}${order} LIMIT 1)`;
    result = `${result.slice(0, match.index)}${replacement}${result.slice(close + 1 + aliasMatch[0].length)}`;
  }
  return result;
};

/** `DATEFROMPARTS(a, m, d)` → la fecha ISO que forman sus partes. */
const rewriteDateFromParts = (statement: string): string => {
  let result = statement;
  for (let safety = 0; safety < 100; safety += 1) {
    const index = findCall(result, "DATEFROMPARTS");
    if (index < 0) break;
    const open = result.indexOf("(", index);
    const { args, end } = callArguments(result, open);
    const [year = "0", month = "1", day = "1"] = args.map((argument) => argument.trim());
    const replacement = `(printf('%04d-%02d-%02d', ${year}, ${month}, ${day}))`;
    result = `${result.slice(0, index)}${replacement}${result.slice(end)}`;
  }
  return result;
};

/** `EOMONTH(x[, n])` → último día de ese mes, con las funciones de fecha de SQLite. */
const rewriteEndOfMonth = (statement: string): string => {
  let result = statement;
  for (let safety = 0; safety < 100; safety += 1) {
    const index = findCall(result, "EOMONTH");
    if (index < 0) break;
    const open = result.indexOf("(", index);
    const { args, end } = callArguments(result, open);
    const value = (args[0] ?? "").trim();
    const months = Number((args[1] ?? "0").trim() || "0") + 1;
    const replacement = `date(substr(CAST(${value} AS TEXT), 1, 10), 'start of month', '+${months} month', '-1 day')`;
    result = `${result.slice(0, index)}${replacement}${result.slice(end)}`;
  }
  return result;
};

/** `DATEPART(YY, x)` → `YEAR(x)`: la parte es una palabra, no una expresión. */
const DATE_PARTS: Readonly<Record<string, string>> = {
  YY: "YEAR",
  YYYY: "YEAR",
  YEAR: "YEAR",
  MM: "MONTH",
  M: "MONTH",
  MONTH: "MONTH",
  DD: "DAY",
  D: "DAY",
  DAY: "DAY",
};

const rewriteDatePart = (statement: string): string => {
  let result = statement;
  for (let safety = 0; safety < 100; safety += 1) {
    const index = findCall(result, "DATEPART");
    if (index < 0) break;
    const open = result.indexOf("(", index);
    const { args, end } = callArguments(result, open);
    const part = DATE_PARTS[(args[0] ?? "").trim().toUpperCase()];
    if (!part) throw new OfflineSqlUnsupportedError(`DATEPART(${(args[0] ?? "").trim()})`);
    result = `${result.slice(0, index)}${part}(${(args[1] ?? "").trim()})${result.slice(end)}`;
  }
  return result;
};

/** `CONVERT(tipo, expr[, estilo])` → expresión equivalente en SQLite. */
const rewriteConvert = (statement: string): string => {
  let result = statement;
  for (let safety = 0; safety < 200; safety += 1) {
    const index = findCall(result, "CONVERT");
    if (index < 0) break;
    const open = result.indexOf("(", index);
    const { args, end } = callArguments(result, open);
    const [rawType = "", rawValue = "", rawStyle = ""] = args;
    const type = rawType.trim();
    const value = rawValue.trim();
    const style = Number(rawStyle.trim());
    let replacement: string;
    if (DATE_TYPES.test(type)) replacement = datePrefix(value, 10);
    else if (DATETIME_TYPES.test(type)) replacement = datePrefix(value, 19);
    else if (TEXT_TYPES.test(type)) {
      if (style === 23 || style === 102 || style === 111 || style === 112) {
        replacement = datePrefix(value, 10);
      } else if (style === 120 || style === 121 || style === 20 || style === 126) {
        replacement = datePrefix(value, 19);
      } else replacement = textExpression(value);
    } else if (NUMBER_TYPES.test(type)) {
      replacement = `CAST(${plusToConcat(value)} AS NUMERIC)`;
    } else replacement = `(${plusToConcat(value)})`;
    result = `${result.slice(0, index)}${replacement}${result.slice(end)}`;
  }
  return result;
};

/** `CAST(expr AS tipo)`: SQLite daría afinidad numérica a `DATE`, así que se traduce. */
const rewriteCast = (statement: string): string => {
  let result = statement;
  let searchFrom = 0;
  for (let safety = 0; safety < 400; safety += 1) {
    const index = findCall(result, "CAST", searchFrom);
    if (index < 0) break;
    const open = result.indexOf("(", index);
    const { args, end } = callArguments(result, open);
    const body = args.join(",");
    const separator = /\s+AS\s+(?![\s\S]*\s+AS\s+)/i.exec(body);
    if (!separator) {
      searchFrom = index + 4;
      continue;
    }
    const value = body.slice(0, separator.index).trim();
    const type = body.slice(separator.index + separator[0].length).trim();
    let replacement: string;
    if (DATE_TYPES.test(type)) replacement = datePrefix(value, 10);
    else if (DATETIME_TYPES.test(type)) replacement = datePrefix(value, 19);
    else if (NUMBER_TYPES.test(type)) replacement = `CAST(${plusToConcat(value)} AS NUMERIC)`;
    else replacement = textExpression(value);
    result = `${result.slice(0, index)}${replacement}${result.slice(end)}`;
    searchFrom = index;
  }
  return result;
};

/** `SELECT TOP n …` → `… LIMIT n` al final del ámbito de esa `SELECT`. */
const rewriteTop = (statement: string): string => {
  let result = statement;
  for (let safety = 0; safety < 100; safety += 1) {
    const match = /\bTOP\s*\(?\s*(\d+)\s*\)?\s+/i.exec(result);
    if (!match) break;
    const limit = match[1];
    const withoutTop = `${result.slice(0, match.index)}${result.slice(match.index + match[0].length)}`;
    const end = scopeEnd(withoutTop, match.index);
    result = `${withoutTop.slice(0, end)} LIMIT ${limit}${withoutTop.slice(end)}`;
  }
  return result;
};

/** Parámetros `@nombre` citados por la sentencia (SQLite rechaza los que sobran). */
export const referencedParameters = (statement: string): Set<string> => {
  const names = new Set<string>();
  let position = 0;
  while (position < statement.length) {
    const character = statement[position];
    if (character === "'" || character === '"') {
      position = skipLiteral(statement, position);
      continue;
    }
    if (character === "@") {
      const match = /^@([A-Za-z0-9_]+)/.exec(statement.slice(position));
      if (match) {
        names.add(match[1]);
        position += match[0].length;
        continue;
      }
    }
    position += 1;
  }
  return names;
};

export type TranslateOptions = {
  /** Nombre de la tabla que reproduce `INFORMATION_SCHEMA.COLUMNS`. */
  readonly informationSchemaTable: string;
};

export const translateTSql = (statement: string, options: TranslateOptions): string => {
  for (const [pattern, construct] of UNSUPPORTED) {
    if (pattern.test(statement)) throw new OfflineSqlUnsupportedError(construct);
  }
  let result = statement.replaceAll(
    /\bINFORMATION_SCHEMA\s*\.\s*COLUMNS\b/gi,
    options.informationSchemaTable,
  );
  result = result.replaceAll(/\bISNULL\s*\(/gi, "IFNULL(");
  // Literales ODBC de fecha: `{d '4000-01-01'}` / `{ts '…'}` → el texto.
  result = result.replaceAll(/\{\s*(?:d|t|ts)\s*('(?:[^']|'')*')\s*\}/gi, "$1");
  // Pistas de bloqueo de SQL Server: en el espejo la transacción ya es exclusiva.
  result = result.replaceAll(
    /\s+WITH\s*\(\s*(?:UPDLOCK|HOLDLOCK|ROWLOCK|NOLOCK|TABLOCK|TABLOCKX|READPAST|XLOCK|READCOMMITTED|SERIALIZABLE)\b[^)]*\)/gi,
    "",
  );
  result = result.replace(/^(\s*)WITH\s+(?!RECURSIVE\b)/i, "$1WITH RECURSIVE ");
  result = rewriteApply(result);
  result = rewriteDatePart(result);
  result = rewriteEndOfMonth(result);
  result = rewriteDateFromParts(result);
  result = rewriteConvert(result);
  result = rewriteCast(result);
  result = rewriteTop(result);
  result = literalConcat(result);
  return result;
};
