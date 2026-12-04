import { Uint8ArrayReader, Uint8ArrayWriter, ZipReader } from "@zip.js/zip.js";
import { JSDOM, VirtualConsole } from "jsdom";
import { read, utils } from "xlsx";

import { validateZipEntries } from "@/lib/backups/zip-safety";
import { redact } from "./layout";
import { openManualPdf } from "./pdf";
import { calendarPassages } from "./public-calendars";
import type { ReuseReviewEntry } from "./public-inventory";

export const MAX_PUBLIC_FILE_BYTES = 90 * 1024 ** 2;
const MAX_SECTION = 2100;
const MAX_PASSAGES = 20_000;
const ARCHIVE_LIMITS = {
  entries: 1500,
  compressedBytes: MAX_PUBLIC_FILE_BYTES,
  uncompressedBytes: 120 * 1024 ** 2,
  singleFileBytes: 40 * 1024 ** 2,
};

export type OfficialPassage = {
  label: string;
  text: string;
  anchor?: string;
  validFrom?: string;
  validUntil?: string;
  publishedVersion?: string;
  documentEnd?: string;
};

const clean = (value: string) => value.replace(/\s+/gu, " ").trim();
const heading =
  /^(?:art[ií]culo|cap[ií]tulo|t[ií]tulo|secci[oó]n|anexo|disposici[oó]n|fallo|fundamentos de derecho)\b/i;
export const officialDate = (raw?: string | null) => {
  const date = raw
    ?.match(/^(\d{4})-?(\d{2})-?(\d{2})(?=$|T)/)
    ?.slice(1)
    .join("-");
  if (!date) return null;
  const parsed = new Date(date);
  return Number.isNaN(parsed.valueOf()) || parsed.toISOString().slice(0, 10) !== date ? null : date;
};

function split(passage: OfficialPassage): OfficialPassage[] {
  const text = redact(passage.text.trim());
  if (!/\p{L}{2}/u.test(text)) return [];
  const parts: OfficialPassage[] = [];
  let start = 0;
  while (start < text.length) {
    let end = Math.min(start + MAX_SECTION, text.length);
    if (end < text.length) {
      const newline = text.lastIndexOf("\n", end);
      const space = text.lastIndexOf(" ", end);
      if (newline > start + MAX_SECTION / 2) end = newline;
      else if (space > start + MAX_SECTION / 2) end = space;
    }
    parts.push({ ...passage, text: text.slice(start, end).trim() });
    start = end;
  }
  return parts;
}

function paragraphs(root: ParentNode, selector: string, defaultLabel: string) {
  const sections: OfficialPassage[] = [];
  let label = defaultLabel;
  let anchor: string | undefined;
  let lines: string[] = [];
  function flush() {
    if (lines.length) sections.push({ label, anchor, text: lines.join("\n") });
    lines = [];
  }
  for (const element of root.querySelectorAll(selector)) {
    if (element.closest("script, style, nav, footer, [hidden], [aria-hidden=true]")) continue;
    const table = element.closest("table");
    if (table && table !== element) continue;
    if (table) {
      const rows = [...table.querySelectorAll("tr")].map((row) =>
        [...row.querySelectorAll(":scope > th, :scope > td")]
          .map((cell) => clean(cell.textContent ?? ""))
          .join(" | "),
      );
      if (rows.length) lines.push(rows.join("\n"));
      continue;
    }
    const value = clean(element.textContent ?? "");
    if (!value) continue;
    const isHeading =
      /^h[1-6]$/i.test(element.localName) ||
      /^(?:articulo|capitulo|titulo|seccion|anexo|disposicion)\b/.test(
        element.getAttribute("class") ?? "",
      ) ||
      (value.length < 190 && heading.test(value));
    if (isHeading) {
      flush();
      label = value.slice(0, 180);
      anchor =
        element.getAttribute("id") ??
        element.previousElementSibling?.getAttribute("name") ??
        undefined;
    }
    lines.push(value);
  }
  flush();
  return sections;
}

function html(text: string, label: string) {
  const dom = new JSDOM(text, {
    virtualConsole: new VirtualConsole().forwardTo(console, { jsdomErrors: "none" }),
  });
  try {
    const document = dom.window.document;
    const main =
      document.querySelector("#textoxslt, #texto, #documento") ??
      document.querySelector("main, [role=main], article") ??
      document.body;
    const preferred = paragraphs(main, "h1,h2,h3,h4,h5,h6,p,li,table,pre,dl", label).filter(
      ({ label }) => !/^(?:contenido relacionado|enlaces relacionados|compartir)$/i.test(label),
    );
    return preferred.length ? preferred : [{ label, text: clean(main.textContent ?? "") }];
  } finally {
    dom.window.close();
  }
}

function xml(text: string, label: string) {
  if (/<!DOCTYPE|<!ENTITY/i.test(text)) throw new Error("XML con DTD o entidades declaradas.");
  const dom = new JSDOM(text, { contentType: "text/xml" });
  try {
    const document = dom.window.document;
    if (document.documentElement.localName === "schema") {
      return [...document.documentElement.children].map((element) => ({
        label: element.getAttribute("name") ?? element.localName,
        text: element.outerHTML.replace(/>\s*</g, ">\n<"),
      }));
    }
    const blocks = [...document.querySelectorAll("bloque[id]")];
    if (blocks.length) {
      const documentEnd = officialDate(
        document.querySelector("metadatos > fecha_derogacion")?.textContent,
      );
      return blocks.flatMap((block) => {
        const label = clean(
          block.getAttribute("titulo") ?? block.querySelector("titulo")?.textContent ?? block.id,
        );
        const versions = [...block.querySelectorAll(":scope > version")]
          .map((element) => ({
            element,
            validFrom: officialDate(element.getAttribute("fecha_vigencia")),
            publishedVersion: officialDate(element.getAttribute("fecha_publicacion")),
          }))
          .sort(
            (a, b) =>
              (a.validFrom ?? "").localeCompare(b.validFrom ?? "") ||
              (a.publishedVersion ?? "").localeCompare(b.publishedVersion ?? ""),
          );
        return versions.map(({ element, validFrom, publishedVersion }, index) => {
          const next = [versions[index + 1]?.validFrom, documentEnd]
            .flatMap((date) => (date ? [date] : []))
            .sort()[0];
          const sections = paragraphs(element, "p,table", label);
          return {
            label,
            anchor: block.id,
            validFrom: validFrom ?? undefined,
            validUntil: next ?? undefined,
            publishedVersion: publishedVersion ?? undefined,
            documentEnd: documentEnd ?? undefined,
            text:
              sections.map((section) => section.text).join("\n") ||
              clean(element.textContent ?? ""),
          };
        });
      });
    }
    const body = document.querySelector("texto") ?? document.documentElement;
    const content = paragraphs(body, "p,table", label);
    return content.length ? content : [{ label, text: clean(body.textContent ?? "") }];
  } finally {
    dom.window.close();
  }
}

async function pdf(bytes: Uint8Array) {
  const task = openManualPdf(bytes);
  try {
    const document = await task.promise;
    if (document.numPages > 2500) throw new Error("El PDF supera el límite de páginas.");
    const passages: OfficialPassage[] = [];
    for (let index = 1; index <= document.numPages; index += 1) {
      const page = await document.getPage(index);
      try {
        const content = await page.getTextContent();
        const text = content.items
          .flatMap((item) => ("str" in item ? [item.str + (item.hasEOL ? "\n" : " ")] : []))
          .join("");
        passages.push({ label: "Página " + index, anchor: "page=" + index, text });
      } finally {
        page.cleanup();
      }
    }
    return passages;
  } finally {
    await task.destroy();
  }
}

async function workbook(bytes: Uint8Array, format: string) {
  if (format !== "xls") {
    const archive = new ZipReader(new Uint8ArrayReader(bytes));
    try {
      validateZipEntries(await archive.getEntries(), ARCHIVE_LIMITS);
    } finally {
      await archive.close();
    }
  }
  const book = read(bytes, { type: "array", bookVBA: false });
  if (book.SheetNames.length > 50) throw new Error("El libro supera el límite de hojas.");
  return book.SheetNames.flatMap((name) => {
    const sheet = book.Sheets[name];
    if (!sheet?.["!ref"]) return [];
    const cells = Object.keys(sheet).filter(
      (key) => /^[A-Z]+[0-9]+$/.test(key) && sheet[key]?.v != null,
    );
    if (cells.length > 200_000)
      throw new Error("La hoja supera el límite de celdas con contenido.");
    const populated = new Map<number, Map<number, string>>();
    for (const cell of cells) {
      const { r, c } = utils.decode_cell(cell);
      const row = populated.get(r) ?? new Map<number, string>();
      row.set(c, utils.format_cell(sheet[cell]));
      populated.set(r, row);
    }
    return [
      {
        label: "Hoja " + name,
        text: [...populated]
          .sort(([a], [b]) => a - b)
          .map(
            ([row, values]) =>
              row +
              1 +
              " | " +
              [...values]
                .sort(([a], [b]) => a - b)
                .map(([column, value]) => utils.encode_col(column) + ": " + value)
                .join(" | "),
          )
          .join("\n"),
      },
    ];
  });
}

async function container(bytes: Uint8Array, format: string) {
  const archive = new ZipReader(new Uint8ArrayReader(bytes));
  try {
    const entries = await archive.getEntries();
    validateZipEntries(entries, ARCHIVE_LIMITS);
    const passages: OfficialPassage[] = [];
    for (const entry of entries) {
      if (entry.directory) continue;
      const name = entry.filename;
      const ext = name.split(".").at(-1)?.toLowerCase();
      if (!ext) continue;
      const documentary =
        format === "docx"
          ? name === "word/document.xml"
          : format === "epub"
            ? /^(?:html|xhtml|htm)$/.test(ext)
            : /^(?:pdf|txt|html?|csv|xsd|xml)$/.test(ext) && !/(?:^|\/)__MACOSX\//.test(name);
      if (!documentary) continue;
      if (entry.encrypted) continue;
      const payload = await entry.getData(new Uint8ArrayWriter(), { checkSignature: true });
      if (format === "docx") {
        const decoded = new TextDecoder()
          .decode(payload)
          .replace(/<\/?w:/g, (tag) => tag.replace("w:", ""));
        passages.push(...xml(decoded, name));
      } else {
        for (const passage of await extractPublicPassages(
          payload,
          ext === "htm" || ext === "xhtml" ? "html" : ext,
        ))
          passages.push({ ...passage, label: name + " · " + passage.label, anchor: undefined });
      }
    }
    return passages;
  } finally {
    await archive.close();
  }
}

export async function extractPublicPassages(
  bytes: Uint8Array,
  format: string,
  review?: {
    profile?: ReuseReviewEntry["profile"];
    edition?: string;
  },
) {
  if (bytes.byteLength > MAX_PUBLIC_FILE_BYTES)
    throw new Error("El original supera el límite de extracción.");
  const decode = () => {
    const utf8 = new TextDecoder().decode(bytes);
    return utf8.includes("\ufffd") ? new TextDecoder("windows-1252").decode(bytes) : utf8;
  };
  let passages: OfficialPassage[];
  switch (format) {
    case "xml":
    case "xsd":
      passages = xml(decode(), "Texto estructurado");
      break;
    case "html":
      passages = html(decode(), "Edición web");
      break;
    case "pdf":
      passages = await pdf(bytes);
      break;
    case "xls":
    case "xlsm":
    case "xlsx":
    case "ods":
      passages = await workbook(bytes, format);
      break;
    case "zip":
    case "epub":
    case "docx":
      passages = await container(bytes, format);
      break;
    case "txt":
    case "csv":
      passages = [{ label: "Texto", text: decode() }];
      break;
    default:
      throw new Error("Formato documental sin extractor.");
  }
  if (review?.profile === "calendar") {
    if (format !== "pdf" || !/^\d{4}$/.test(review.edition ?? ""))
      throw new Error("El calendario revisado debe conservar su edición anual y sus páginas PDF.");
    passages = calendarPassages(passages, review.edition ?? "");
  }
  if (review?.profile === "ruling") {
    passages = passages.flatMap((passage) => {
      const operative =
        /Fundamentos de derecho\b[\s\S]+?(?=\n\s*(?:CVE:|Así lo acuerda|Lo acuerdan|València,)|$)/iu.exec(
          passage.text,
        )?.[0];
      return operative && /Parte dispositiva/iu.test(operative)
        ? [{ ...passage, label: "Fundamentos y parte dispositiva", text: operative }]
        : [];
    });
  }
  const splitPassages = passages.flatMap(split);
  if (splitPassages.length > MAX_PASSAGES)
    throw new Error("El original supera el límite de pasajes.");
  return splitPassages;
}
