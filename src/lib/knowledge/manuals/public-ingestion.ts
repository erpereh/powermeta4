import { lstat, readFile } from "node:fs/promises";
import path from "node:path";
import type { DatabaseSync } from "node:sqlite";

import { digestFile, sha256 } from "./config";
import {
  extractPublicPassages,
  MAX_PUBLIC_FILE_BYTES,
  officialDate,
  type OfficialPassage,
} from "./public-extraction";
import {
  documentTerritory,
  httpsUrl,
  publicCoverage,
  publicInventory,
  publicPublication,
  reuseDecision,
  reuseReview,
  type PublicDocument,
  type PublicFile,
  type ReuseReviewEntry,
} from "./public-inventory";
import { createOcrLanguageDirectory, createPdfReader } from "./pdf";
import { createPublicIndex, publicIndexStatus } from "./public-store";
import { embeddingText, transaction, writeMeta } from "./store";

const RECIPE = "official-structure-v1";
const VERSIONED_RECIPE = "official-time-interval-v2";
const WEB_RECIPE = "official-web-v2";
const SCHEMA_RECIPE = "official-xml-schema-v2";
const GRANADA_DATE_RECIPE = "official-bop-granada-v2";
const formatPriority: Readonly<Record<string, number>> = { xml: 0, html: 1, pdf: 2 };
const JSON_FILE = async (directory: string, name: string): Promise<unknown> =>
  JSON.parse(await readFile(path.join(directory, name + ".json"), "utf8"));

type Status = "indexed" | "equivalent" | "excluded" | "pending" | "error";
const present = (state: Status, reason: string, notice: string | null, external = false) => ({
  state,
  reason,
  notice,
  external,
});
type Decision = ReturnType<typeof present>;

const meses =
  "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre".split(
    " ",
  );
function gazetteDate(document: PublicDocument, passages: OfficialPassage[]) {
  if (document.organismo === "BOP de Granada") {
    const cve = passages
      .slice(0, 4)
      .map(({ text }) => text)
      .join(" ");
    const match =
      /CVE:\s*BOP-GRA-[\d-]+\s+N[º°.]\s*\d+\s*-\s*\p{L}+\s+(\d{1,2})\s+de\s+(\p{L}+)\s+de\s+(\d{4})/iu.exec(
        cve,
      );
    if (match) {
      const month = meses.indexOf(match[2]?.toLowerCase() ?? "") + 1;
      const date = officialDate(
        `${match[3]}-${String(month).padStart(2, "0")}-${match[1]?.padStart(2, "0")}`,
      );
      if (date) return date;
    }
  }
  return officialDate(document.publicacion);
}

function original(root: string, route: string) {
  const parts = route.split("/");
  if (
    !/^(convenios|jurisprudencia|normativa|organismos)$/.test(parts[0] ?? "") ||
    parts.some((part) => !part || part === "." || part === ".." || /[:\\\0]/.test(part))
  )
    throw new Error("Ruta fuera del corpus público.");
  return path.join(root, ...parts);
}

async function checkOriginal(root: string, file: PublicFile) {
  const local = original(root, file.ruta);
  const relative = path.relative(root, local).split(path.sep);
  let directory = root;
  for (const component of relative.slice(0, -1)) {
    directory = path.join(directory, component);
    const entry = await lstat(directory);
    if (!entry.isDirectory() || entry.isSymbolicLink())
      throw new Error("Carpeta de originales no válida.");
  }
  const digest = await digestFile(local);
  if (digest.bytes !== file.bytes || digest.checksum !== file.sha256)
    throw new Error("El original no coincide con su SHA-256 o tamaño.");
  return local;
}

function preferredGroup(file: PublicFile) {
  if (/^consolidado(?:-versionado)?$/.test(file.representacion)) return "consolidado";
  if (file.representacion === "publicacion-oficial" && file.formato in formatPriority)
    return "publicacion-oficial";
  return null;
}

function passageUrl(document: PublicDocument, file: PublicFile, passage: OfficialPassage) {
  const archived = file.representacion === "copia-de-archivo" ? httpsUrl(file.urlFinal) : null;
  const url = archived ?? httpsUrl(file.urlFinal);
  if (!url) throw new Error("Falta un enlace oficial HTTPS verificable.");
  if (
    file.representacion === "consolidado-versionado" &&
    /^BOE-[A-Z]-\d{4}-\d+$/.test(document.clave)
  ) {
    const consolidated = new URL("https://www.boe.es/buscar/act.php");
    consolidated.searchParams.set("id", document.clave);
    if (passage.publishedVersion)
      consolidated.searchParams.set("p", passage.publishedVersion.replaceAll("-", ""));
    if (passage.anchor) consolidated.hash = passage.anchor;
    return consolidated.href;
  }
  if (
    file.formato === "xml" &&
    url.hostname === "www.boe.es" &&
    url.pathname === "/diario_boe/xml.php"
  )
    url.pathname = "/diario_boe/txt.php";
  if (passage.anchor) url.hash = passage.anchor;
  return url.href;
}

async function loadInventory(root: string) {
  const [inventory, coverage, publication, review] = await Promise.all([
    JSON_FILE(root, "inventario-oficial").then((value) => publicInventory.parse(value)),
    JSON_FILE(root, "cobertura-oficial").then((value) => publicCoverage.parse(value)),
    JSON_FILE(root, "publicacion-github").then((value) => publicPublication.parse(value)),
    JSON_FILE(root, "reutilizacion-revisada").then((value) => reuseReview.parse(value)),
  ]);
  const excluded = new Map(
    publication.exclusiones.flatMap(({ motivo, aviso, rutas }) =>
      rutas.map((route) => [route, present("excluded", motivo, aviso)] as const),
    ),
  );
  const fileList = inventory.documentos.flatMap((document) => document.archivos);
  const files = new Map(fileList.map((file) => [file.ruta, file]));
  const published = [...files.values()].filter((file) => !excluded.has(file.ruta));
  const bytes = (items: Iterable<PublicFile>) =>
    [...items].reduce((sum, file) => sum + file.bytes, 0);
  if (
    files.size !== inventory.totales.archivos ||
    bytes(files.values()) !== inventory.totales.bytes ||
    new Set(inventory.documentos.map((document) => document.clave)).size !==
      inventory.totales.documentos ||
    inventory.documentos.length !== inventory.totales.documentos ||
    Object.entries(coverage.totales).some(
      ([key, value]) => inventory.totales[key as keyof typeof inventory.totales] !== value,
    ) ||
    published.length !== publication.archivosPublicados ||
    bytes(published) !== publication.bytesPublicados ||
    [...excluded.keys()].some((route) => !files.has(route)) ||
    fileList.some((file) => file.sha256 !== files.get(file.ruta)?.sha256)
  )
    throw new Error("El inventario, la cobertura y la publicación no coinciden.");
  const reuseByRoute = new Map<string, ReuseReviewEntry>();
  for (const { files: reviewFiles, ...group } of review.groups) {
    for (const { route, sha256, date } of reviewFiles) {
      if (files.get(route)?.sha256 !== sha256 || reuseByRoute.has(route))
        throw new Error("La revisión de reutilización no coincide con un original único: " + route);
      reuseByRoute.set(route, { ...group, date });
    }
  }
  return { inventory, excluded, published, review, reuseByRoute };
}

export async function ingestPublicCorpus(
  database: DatabaseSync,
  source: string,
  log: (line: string) => void,
) {
  const { inventory, excluded, published, review, reuseByRoute } = await loadInventory(source);
  const originals = new Map<string, string>();
  const tasks = published.entries();
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      for (const [, file] of tasks) originals.set(file.ruta, await checkOriginal(source, file));
    }),
  );
  createPublicIndex(database);
  const snapshot = sha256(
    JSON.stringify([
      RECIPE,
      VERSIONED_RECIPE,
      WEB_RECIPE,
      SCHEMA_RECIPE,
      GRANADA_DATE_RECIPE,
      inventory,
      [...excluded],
      review,
    ]),
  );
  writeMeta(database, "publicInventoryHash", "");
  const current = database.prepare("SELECT state FROM public_files WHERE id=?");
  const remove = database.prepare("DELETE FROM public_files WHERE document=? AND route=?");
  const save = database.prepare(`INSERT INTO public_files
    (id, document, route, sha, category, format, territory, published, effective, updated, validity,
     representation, identifier, authority, title, type, official_url, archived_url, notice,
     external, state, reason, metadata)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`);
  const addPassage = database.prepare(`INSERT INTO public_passages
    (file, position, label, url, valid_from, valid_until, version, body, embedding_hash)
    VALUES (?,?,?,?,?,?,?,?,?)`);
  const fts = database.prepare(
    "INSERT INTO public_search(rowid,body,label,title,codes) VALUES (?,?,?,?,?)",
  );
  const seen = new Set<string>();

  function record(
    id: string,
    document: PublicDocument,
    file: PublicFile,
    decision: Decision,
    passages: OfficialPassage[] = [],
  ) {
    const review = reuseByRoute.get(file.ruta);
    const updated = officialDate(document.actualizacion) ?? review?.date ?? null;
    const published = gazetteDate(document, passages) ?? review?.date ?? null;
    const authority = review?.attribution ?? document.organismo;
    transaction(database, () => {
      remove.run(document.clave, file.ruta);
      save.run(
        id,
        document.clave,
        file.ruta,
        file.sha256,
        document.categoria,
        file.formato,
        review?.territory ?? documentTerritory(document),
        published,
        officialDate(document.entradaEnVigor),
        updated,
        review?.historical ? "histórica" : (document.vigencia ?? null),
        file.representacion,
        document.identificador ?? null,
        authority,
        document.titulo,
        review?.profile === "description"
          ? "presentación archivada"
          : review?.profile === "ruling"
            ? "auto de corrección material"
            : document.tipo,
        file.url,
        file.representacion === "copia-de-archivo" ? file.urlFinal : null,
        decision.notice,
        Number(decision.external),
        decision.state,
        decision.reason,
        JSON.stringify({
          ...document,
          archivos: undefined,
          archivo: file,
          finDeVigencia: passages[0]?.documentEnd,
          reutilizacion: review,
        }),
      );
      for (const [position, passage] of passages.entries()) {
        const release = passage.publishedVersion ?? updated ?? published ?? "";
        const input = embeddingText(document.titulo, release, passage.label, passage.text);
        const row = addPassage.run(
          id,
          position,
          passage.label,
          passageUrl(document, file, passage),
          passage.validFrom ?? null,
          passage.validUntil ?? null,
          passage.publishedVersion ?? null,
          passage.text,
          decision.external ? sha256(input) : null,
        );
        fts.run(
          row.lastInsertRowid,
          passage.text,
          passage.label,
          document.titulo,
          [
            document.clave,
            document.identificador,
            authority,
            document.subcategoria,
            document.ambito,
          ].join(" "),
        );
      }
    });
  }

  const jobs = inventory.documentos.entries();
  let done = 0;
  await Promise.all(
    Array.from({ length: 3 }, async () => {
      for (const [, document] of jobs) {
        const groups = new Set<string>();
        const files = [...new Map(document.archivos.map((file) => [file.ruta, file])).values()];
        files.sort(
          (a, b) =>
            Number(b.representacion === "consolidado-versionado") -
              Number(a.representacion === "consolidado-versionado") ||
            (formatPriority[a.formato] ?? 9) - (formatPriority[b.formato] ?? 9),
        );
        for (const file of files) {
          const restriction = excluded.get(file.ruta);
          const review = reuseByRoute.get(file.ruta);
          const reviewedState =
            review?.disposition === "excluded" || review?.disposition === "equivalent"
              ? present(review.disposition, review.reason, review.notice)
              : null;
          const reuse = review
            ? {
                local: !reviewedState,
                external: review.disposition === "external",
                reason: review.reason,
                notice: review.notice,
              }
            : reuseDecision(document, file);
          const group = preferredGroup(file);
          const recipe =
            file.representacion === "consolidado-versionado"
              ? VERSIONED_RECIPE
              : file.formato === "html"
                ? WEB_RECIPE
                : file.formato === "xsd" || file.formato === "zip"
                  ? SCHEMA_RECIPE
                  : document.organismo === "BOP de Granada" && file.formato === "pdf"
                    ? GRANADA_DATE_RECIPE
                    : RECIPE;
          const id = sha256(
            JSON.stringify([
              recipe,
              { ...document, archivos: undefined },
              file,
              review ?? restriction ?? reuse,
            ]),
          );
          seen.add(id);
          const old = current.get(id)?.state;
          if (restriction || reviewedState || !reuse.local || (group && groups.has(group))) {
            const decision =
              restriction ??
              reviewedState ??
              (!reuse.local
                ? present("pending", reuse.reason, reuse.notice)
                : present(
                    "equivalent",
                    "Edición cubierta por un formato documental preferente.",
                    reuse.notice,
                  ));
            if (old !== decision.state) record(id, document, file, decision);
            continue;
          }
          if (old === "indexed") {
            if (group) groups.add(group);
            continue;
          }
          const local = originals.get(file.ruta);
          if (!local) throw new Error("Falta un original publicado.");
          if (file.bytes > MAX_PUBLIC_FILE_BYTES) {
            record(
              id,
              document,
              file,
              present("pending", "El original supera el límite de extracción.", reuse.notice),
            );
            continue;
          }
          try {
            const raw = await readFile(local);
            if (sha256(raw) !== file.sha256)
              throw new Error("El original cambió desde la verificación.");
            let passages = await extractPublicPassages(raw, file.formato, {
              profile: review?.profile,
              edition: document.edicion ?? undefined,
            });
            if (
              !passages.length &&
              !review?.profile &&
              file.formato === "pdf" &&
              file.bytes <= 20 * 1024 ** 2
            ) {
              const languages = await createOcrLanguageDirectory();
              const reader = createPdfReader(languages.directory);
              try {
                const manual = await reader.read(new Uint8Array(raw), {
                  source: file.ruta,
                  checksum: file.sha256,
                  title: document.titulo,
                  language: "es",
                  release: document.edicion ?? "",
                  format: "pdf",
                  approved: true,
                });
                if (!manual.pages.some(({ status }) => status === "review")) {
                  passages = manual.passages.map(({ page, text }) => ({
                    label: "Página " + page,
                    anchor: "page=" + page,
                    text,
                  }));
                }
              } finally {
                try {
                  await reader.close();
                } finally {
                  await languages.close();
                }
              }
            }
            if (!passages.length) {
              record(
                id,
                document,
                file,
                present(
                  "pending",
                  file.formato === "pdf"
                    ? "PDF sin texto extraíble. Requiere revisión u OCR."
                    : "El formato no contiene texto documental extraíble.",
                  reuse.notice,
                ),
              );
              continue;
            }
            record(
              id,
              document,
              file,
              present("indexed", reuse.reason, reuse.notice, reuse.external),
              passages,
            );
            if (group) groups.add(group);
          } catch (error) {
            const reason = error instanceof Error ? error.message : "Error de extracción.";
            record(
              id,
              document,
              file,
              present("error", reason.replace(/\s+/gu, " ").slice(0, 240), reuse.notice),
            );
          }
        }
        done += 1;
        if (done % 100 === 0 || done === inventory.documentos.length)
          log(`Documentos públicos contabilizados ${done}/${inventory.documentos.length}`);
      }
    }),
  );

  transaction(database, () => {
    const stale = database.prepare("DELETE FROM public_files WHERE id=?");
    for (const row of database.prepare("SELECT id FROM public_files").all()) {
      if (!seen.has(String(row.id))) stale.run(String(row.id));
    }
    if (
      database
        .prepare(`SELECT 1 FROM public_files f WHERE f.state='equivalent'
      AND json_extract(f.metadata,'$.reutilizacion.disposition')='equivalent'
      AND NOT EXISTS (SELECT 1 FROM public_files p WHERE p.document=f.document AND p.state='indexed')`)
        .get()
    )
      throw new Error("Falta la edición indexada de una representación equivalente revisada.");
    writeMeta(database, "publicInventoryHash", snapshot);
    writeMeta(database, "publicInventoryFiles", String(inventory.totales.archivos));
    writeMeta(database, "publicInventoryDocuments", String(inventory.totales.documentos));
    writeMeta(database, "validatedAt", "");
  });
  return publicIndexStatus(database);
}
