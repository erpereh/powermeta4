import { z } from "zod/v4";

import { GENERATION_ID, knowledgeRoot, readPointer } from "./config";
import { calendarTerritory } from "./public-calendars";
import { httpsUrl, territoryKey } from "./public-inventory";
import { hasPublicIndex } from "./public-store";
import type { ManualEvidence, RetrievalReport } from "./retrieve";
import { readValidation } from "./seal";
import { openIndex } from "./store";
import { rankVectors } from "./vectors";

export const publicFilters = {
  coleccion: z
    .enum(["peoplenet", "publica"])
    .optional()
    .describe("publica para legislación, guías oficiales, convenios y jurisprudencia."),
  fecha: z.iso.date().optional().describe("Fecha de aplicación solicitada, AAAA-MM-DD."),
  territorio: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .optional()
    .describe("Territorio solicitado, por ejemplo Madrid, Cataluña, España o Unión Europea."),
};

type Filters = { fecha?: string; territorio?: string };
const PUBLIC_QUERY =
  /\b(?:sepe|tgss|insst|aepd|aeat|boe|tjue|jurisprudencia|sentencia|estatuto de los trabajadores|seguridad social|cotizaci[oó]n|noticias red|convenio (?:colectivo|provincial|sectorial|de)|tablas salariales|registro retributivo|prevenci[oó]n de riesgos|plan(?:es)? de igualdad|retenciones (?:del )?irpf|real decreto|ley org[aá]nica|diario oficial)\b|\bdelt@|\b(?:datos|control de acceso) biom[eé]tric[oa]s?\b/i;
const calendarQuestion =
  /\b(?:calendarios? laborales?|festivos?|fiestas (?:laborales|nacionales|auton[oó]micas))\b/i;
export const isPublicQuestion = (question: string) =>
  !/\b(?:peoplenet|meta4|ln4)\b/i.test(question) &&
  (PUBLIC_QUERY.test(question) || calendarQuestion.test(question));

const stop = new Set(
  "que cual cuales como cuanto cuando donde por para con del las los una uno unos unas sobre que al es de en y o un la el se me aplica dice dice".split(
    " ",
  ),
);
const words = (value: string) => territoryKey(value).match(/[a-z0-9]{2,}/g) ?? [];
const articleReference = /\barticulo\s+(\d{1,4}(?:\s+(?:bis|ter|quater|quinquies))?)\b/g;
const months =
  "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre".split(
    " ",
  );
const writtenDate = new RegExp(`\\b(\\d{1,2}) de (${months.join("|")}) de (\\d{4})\\b`, "i");
const twoDigits = (part: string | undefined) => part?.padStart(2, "0");

function requestedDate(question: string) {
  const iso = question.match(/\b\d{4}-\d{2}-\d{2}\b/)?.[0];
  const [, day, , month, year] = question.match(/\b(\d{1,2})([/.-])(\d{1,2})\2(\d{4})\b/) ?? [];
  const [, writtenDay, writtenMonth, writtenYear] = writtenDate.exec(question) ?? [];
  const exercise = question.match(
    /\b(?:en|durante|ano|ejercicio|edicion|version|a fecha de)\s+((?:19|20)\d{2})\b/,
  )?.[1];
  const date =
    iso ??
    (year && `${year}-${twoDigits(month)}-${twoDigits(day)}`) ??
    (writtenYear &&
      `${writtenYear}-${twoDigits(String(months.indexOf(writtenMonth ?? "") + 1))}-${twoDigits(writtenDay)}`) ??
    (exercise && `${exercise}-12-31`);
  if (!date) return undefined;
  const validated = z.iso.date().safeParse(date);
  return validated.success ? validated.data : null;
}

export function detectPublicFilters(question: string) {
  let fecha: ReturnType<typeof requestedDate>;
  let territorio: string | undefined;
  for (const line of territoryKey(question).split("\n").reverse()) {
    if (fecha === undefined) fecha = requestedDate(line);
    territorio ??= line.match(
      /\b(?:comunidad de madrid|madrid|cataluna|catalunya|comunitat valenciana|comunidad valenciana|valencia|andalucia|granada|cuenca|union europea|espana)\b/,
    )?.[0];
  }
  return { fecha, territorio };
}

function territoryFilters(territory: string) {
  switch (territoryKey(territory)) {
    case "madrid":
    case "comunidad de madrid":
      return ["madrid", "espana", "union europea"];
    case "catalunya":
    case "cataluna":
      return ["cataluna", "espana", "union europea"];
    case "valencia":
    case "comunidad valenciana":
    case "comunitat valenciana":
      return ["comunitat valenciana", "espana", "union europea"];
    case "granada":
      return ["granada", "andalucia", "espana", "union europea"];
    case "cuenca":
      return ["cuenca", "castilla-la mancha", "espana", "union europea"];
    case "andalucia":
      return ["andalucia", "espana", "union europea"];
    case "union europea":
      return ["union europea"];
    case "espana":
    case "estatal":
      return ["espana", "union europea"];
    default:
      return [territoryKey(territory), "espana", "union europea"];
  }
}

export function taxEditionApplies(title: string, edition: string, date: string) {
  if (!/^\d{4}$/.test(edition)) return true;
  if (!date.startsWith(edition + "-")) return false;
  const expression = new RegExp(`(\\d{1,2}) de (${months.join("|")})`, "gi");
  const dates = [...title.matchAll(expression)].map(
    ([, day, month]) =>
      `${edition}-${String(months.indexOf((month ?? "").toLowerCase()) + 1).padStart(2, "0")}-${day?.padStart(2, "0")}`,
  );
  const [first, second] = dates;
  if (!first) return true;
  if (second) return first <= date && date <= second;
  if (/hasta (?:el |la fecha )?\d/i.test(title)) return date <= first;
  if (/(?:a partir|desde)/i.test(title)) return date >= first;
  return true;
}

export async function searchPublic(
  root: string,
  generation: string,
  question: string,
  options: Filters & {
    allowLocal?: boolean;
    signal?: AbortSignal;
    vector?: () => Promise<Float32Array | undefined>;
  },
): Promise<RetrievalReport> {
  const start = performance.now();
  let embedding = 0;
  let mode: RetrievalReport["mode"] = "lexical";
  const finish = (evidence: ManualEvidence[]): RetrievalReport => ({
    evidence,
    mode,
    timings: {
      embedding,
      local: performance.now() - start - embedding,
      total: performance.now() - start,
    },
  });
  const terms = [...new Set(words(question).filter((term) => !stop.has(term)))].slice(0, 20);
  if (!terms.length) return finish([]);
  const normalizedQuestion = territoryKey(question);
  const requestedArticles = new Set(
    [...normalizedQuestion.matchAll(articleReference)].map((match) => match[1]),
  );
  const database = openIndex(root, generation);
  try {
    if (!hasPublicIndex(database)) return finish([]);
    const detected = detectPublicFilters(question);
    if (detected.fecha === null) return finish([]);
    const calendarQuery = calendarQuestion.test(question);
    const calendarYear = calendarQuery ? question.match(/\b(?:19|20)\d{2}\b/g)?.at(-1) : undefined;
    const territory =
      options.territorio ??
      detected.territorio ??
      (calendarQuery ? calendarTerritory(question) : undefined);
    const dated =
      options.fecha ?? detected.fecha ?? (calendarYear ? `${calendarYear}-12-31` : undefined);
    const fecha = z.iso.date().parse(
      dated ??
        new Intl.DateTimeFormat("sv-SE", {
          timeZone: "Europe/Madrid",
          dateStyle: "short",
        }).format(new Date()),
    );
    const territories = territory ? territoryFilters(territory) : [];
    const region = territories.map(calendarTerritory).find((area) => area !== undefined);
    const historical = Boolean(
      dated ||
      /\b(?:historic[oa]s?|archivad[oa]s?|derogad[oa]s?|redaccion original|1956)\b/.test(
        normalizedQuestion,
      ),
    );
    const identifiers = [
      ...new Set(
        question.match(
          /\b(?:BOE-[A-Z]-\d{4}-\d{1,8}|BNR-\d{4}-\d{2}|ECLI:[A-Z]{2}:[A-Z0-9]+:\d{4}:[A-Z0-9]+|\d{14})\b/gi,
        ) ?? [],
      ),
    ]
      .map((identifier) => identifier.toUpperCase())
      .slice(0, 5);
    const placeholders = (values: string[]) => values.map(() => "?").join(",");
    const wrongTaxEdition = /\b(?:irpf|retenci[oó]n|retenciones)\b/i.test(question)
      ? database
          .prepare(`SELECT id, title, json_extract(metadata, '$.edicion') AS edition
          FROM public_files WHERE authority='AEAT' AND state='indexed' AND category='fiscalidad'`)
          .all()
          .filter(
            (row) =>
              row.edition && !taxEditionApplies(String(row.title), String(row.edition), fecha),
          )
          .map((row) => String(row.id))
      : [];
    const scope = `
      f.state='indexed' AND (${options.allowLocal ? "1" : "f.external=1"})
      AND (f.published IS NULL OR f.published <= ?)
      AND (coalesce(p.valid_from, f.effective) IS NULL OR coalesce(p.valid_from, f.effective) <= ?)
      AND (p.valid_until IS NULL OR p.valid_until > ?)
      AND (p.version IS NULL OR p.version <= ?)
      AND NOT EXISTS (SELECT 1 FROM public_files r WHERE r.document=f.document
        AND r.state='indexed' AND r.representation='consolidado-versionado'
        AND json_extract(r.metadata,'$.finDeVigencia') <= ?)
      AND (p.valid_from IS NOT NULL OR f.representation <> 'consolidado-versionado')
      AND (${territories.length ? "f.territory IN (" + placeholders(territories) + ")" : "1"})
      AND (coalesce(json_extract(f.metadata,'$.reutilizacion.historical'),0)=0 OR ?=1)
      AND (coalesce(json_extract(f.metadata,'$.reutilizacion.profile'),'')<>'calendar'
        OR (json_extract(f.metadata,'$.edicion')=? AND (? IS NULL OR p.label LIKE ? OR p.label LIKE 'espana · %')))
      AND (f.authority<>'SEPE' OR coalesce(substr(json_extract(f.metadata,'$.edicion'),-4),'') NOT GLOB '[12][0-9][0-9][0-9]'
        OR (substr(json_extract(f.metadata,'$.edicion'),-4)<=?
          AND (coalesce(json_extract(f.metadata,'$.reutilizacion.historical'),0)=0 OR ?=0 OR substr(json_extract(f.metadata,'$.edicion'),-4)=?)))
      AND (${
        identifiers.length
          ? `upper(f.document) IN (${placeholders(identifiers)})
        OR upper(f.identifier) IN (${placeholders(identifiers)})`
          : "1"
      })
      AND (${wrongTaxEdition.length ? "f.id NOT IN (" + placeholders(wrongTaxEdition) + ")" : "1"})
      AND NOT EXISTS (SELECT 1 FROM screened_vectors s WHERE s.hash=p.embedding_hash)
    `;
    const args = [
      fecha,
      fecha,
      fecha,
      fecha,
      fecha,
      ...territories,
      Number(historical),
      fecha.slice(0, 4),
      region ?? null,
      region ? `${region} · %` : null,
      fecha.slice(0, 4),
      Number(Boolean(dated)),
      fecha.slice(0, 4),
      ...identifiers,
      ...identifiers,
      ...wrongTaxEdition,
    ];
    const columns =
      "p.id,p.position,p.label,p.body,p.version,p.valid_from,p.valid_until,p.embedding_hash,f.id AS file,f.document,f.title,f.published,f.updated,f.validity,f.type,f.identifier,f.authority,f.representation,f.notice,CASE WHEN json_extract(f.metadata,'$.reutilizacion.profile')='calendar' THEN substr(p.label,1,instr(p.label,' · ')-1) ELSE f.territory END AS territory,f.category,f.effective,json_extract(f.metadata,'$.edicion') AS edition";
    const join = "public_passages p JOIN public_files f ON f.id=p.file";
    const lexical = database
      .prepare(`
      SELECT ${columns}, bm25(public_search,1,3,5,4) AS bm FROM ${join}
      JOIN public_search ON p.id=public_search.rowid
      WHERE public_search MATCH ? AND ${scope} ORDER BY bm LIMIT 90
    `)
      .all(terms.map((term) => '"' + term + '"').join(" OR "), ...args);
    const lexicalRanks = new Map(lexical.map((row, index) => [row.id, index]));
    const candidates = new Map(lexical.map((row) => [row.id, row]));
    const denseRanks = new Map<string, number>();
    if (options.vector) {
      const hashes = database
        .prepare(`SELECT DISTINCT v.hash FROM ${join}
        JOIN vectors v ON v.hash=p.embedding_hash WHERE ${scope}`)
        .all(...args)
        .map((row) => String(row.hash));
      if (hashes.length) {
        const tick = performance.now();
        try {
          const vector = await options.vector();
          embedding = performance.now() - tick;
          if (vector) {
            const ranked = await rankVectors(
              root,
              generation,
              vector,
              65,
              "public",
              options.signal,
              hashes,
            );
            const compatible = ranked.filter(
              ({ score }) => score >= Math.max(0.31, (ranked[0]?.score ?? 0) - 0.13),
            );
            for (const [index, { hash }] of compatible.entries()) denseRanks.set(hash, index);
            if (compatible.length) {
              const rows = database
                .prepare(`
                SELECT ${columns} FROM ${join}
                WHERE p.embedding_hash IN (${compatible.map(() => "?").join(",")}) AND ${scope}
              `)
                .all(...compatible.map(({ hash }) => hash), ...args);
              for (const row of rows) candidates.set(row.id, row);
            }
            mode = "hybrid";
          }
        } catch {
          embedding = performance.now() - tick;
          options.signal?.throwIfAborted();
        }
      }
    }

    const ranked = [...candidates.values()]
      .flatMap((row) => {
        const haystack = new Set(
          words(
            [row.title, row.identifier, row.document, row.label, row.body, row.authority].join(" "),
          ),
        );
        const matched = terms.filter((term) => haystack.has(term)).length;
        const specific = terms.filter(
          (term) =>
            !/^\d{2,4}$/.test(term) &&
            !["madrid", "granada", "andalucia", "espana", "cataluna", "cuenca"].includes(term),
        );
        const targeted = specific.filter((term) => haystack.has(term)).length;
        const body = new Set(words([row.label, row.body].join(" ")));
        const inBody = specific.filter((term) => body.has(term)).length;
        const lex = lexicalRanks.get(row.id);
        const dense = denseRanks.get(String(row.embedding_hash));
        if (
          targeted < Math.min(2, specific.length) ||
          matched < Math.min(2, terms.length) ||
          (inBody < 1 && dense === undefined) ||
          (matched < Math.ceil(terms.length / 3) && dense === undefined)
        )
          return [];
        const exactTerritory = territories[0] && row.territory === territories[0] ? 0.12 : 0;
        const calendarMatch =
          calendarQuery && row.authority === "Punto de Acceso General"
            ? 0.35 + (region && row.territory === region ? 0.2 : 0)
            : 0;
        const versioned = row.representation === "consolidado-versionado" ? 0.08 : 0;
        const label = territoryKey(String(row.label));
        const exactArticle = [...label.matchAll(articleReference)].some((match) =>
          requestedArticles.has(match[1]),
        );
        const score =
          matched / terms.length +
          (0.18 * inBody) / Math.max(1, specific.length) +
          (exactArticle ? 0.6 : 0) +
          exactTerritory +
          calendarMatch +
          versioned +
          (lex === undefined ? 0 : 6 / (12 + lex)) +
          (dense === undefined ? 0 : 4 / (12 + dense));
        return [{ row, score }];
      })
      .sort((a, b) => b.score - a.score || Number(a.row.id) - Number(b.row.id));

    const used = new Map<string, number>();
    const evidence: ManualEvidence[] = [];
    for (const { row, score } of ranked) {
      const documentId = String(row.file);
      const key = String(row.document);
      if ((used.get(key) ?? 0) >= 2) continue;
      used.set(key, (used.get(key) ?? 0) + 1);
      const section = String(row.label);
      const version = String(row.version ?? row.updated ?? row.published ?? row.edition ?? "");
      evidence.push({
        id: Number(row.id),
        documentId,
        documentName: String(row.title),
        title: String(row.title),
        release: version,
        language: "",
        module: String(row.category),
        country: String(row.territory ?? ""),
        page: Number(row.position) + 1,
        section,
        text: String(row.body),
        score,
        publicSource: {
          id: documentId + "-" + String(row.position),
          generation,
          locator: section,
          authority: String(row.authority),
          identifier: String(row.identifier ?? row.document),
          type: String(row.type),
          representation: String(row.representation),
          published: String(row.published ?? ""),
          updated: String(row.updated ?? ""),
          effective: String(row.effective ?? ""),
          versionEffective: String(row.valid_from ?? ""),
          versionExpires: String(row.valid_until ?? ""),
          validity: String(row.validity ?? ""),
          notice: String(row.notice ?? ""),
        },
      });
      if (evidence.length >= 8) break;
    }
    return finish(evidence);
  } finally {
    database.close();
  }
}

export async function resolvePublicSource(id: string, generation: string) {
  const reference = /^([a-f0-9]{64})-(\d{1,5})$/.exec(id);
  if (!reference || !GENERATION_ID.test(generation)) return null;
  const root = knowledgeRoot();
  const active = await readPointer(root, "active");
  for (const candidate of new Set([generation, active])) {
    if (!candidate || !(await readValidation(root, candidate))) continue;
    const database = openIndex(root, candidate);
    try {
      if (!hasPublicIndex(database)) continue;
      const row = database
        .prepare(`SELECT p.url FROM public_passages p JOIN public_files f ON f.id=p.file
        WHERE p.file=? AND p.position=? AND f.state='indexed' AND f.external=1
        AND NOT EXISTS (SELECT 1 FROM screened_vectors s WHERE s.hash=p.embedding_hash)`)
        .get(reference[1] ?? "", Number(reference[2]));
      if (row) return httpsUrl(String(row.url));
    } finally {
      database.close();
    }
  }
  return null;
}
