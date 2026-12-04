import { createHash, randomUUID } from "node:crypto";
import { existsSync, lstatSync, mkdirSync, renameSync, writeFileSync } from "node:fs";
import { readFile, rm } from "node:fs/promises";
import path from "node:path";

import { Uint8ArrayReader, Uint8ArrayWriter, ZipReader } from "@zip.js/zip.js";
import { XMLValidator } from "fast-xml-parser";
import { PDFDocument } from "pdf-lib";
import { getDocumentProxy } from "unpdf";
import { read as leerExcel } from "xlsx";

import type { Archivo, Candidato, Formato } from "./modelo";
import { leerHtml, obtener, obtenerGuiaLaboral, slug, urlOficial } from "./web";

export const sha256 = (bytes: Uint8Array | string) =>
  createHash("sha256").update(bytes).digest("hex");
const maximoMiB = 256;
const maximo = maximoMiB * 1024 * 1024;
const excesoDeTamano = `Archivo superior a ${maximoMiB} MiB. Verificar y descargar manualmente.`;
const tipos: Partial<Record<Formato, string>> = {
  pdf: "application/pdf",
  html: "text/html,application/xhtml+xml",
  xml: "application/xml",
  xsd: "application/xml",
};

function esCopiaDeArchivo(url: string, original: string) {
  const copia = URL.parse(url);
  if (!copia || copia.origin !== "https://web.archive.org" || copia.username || copia.password)
    return false;
  const archivada = /^\/web\/\d{14}id_\/(https:\/\/.+)$/u.exec(copia.pathname)?.[1];
  const fuente = archivada ? urlOficial(archivada + copia.search) : null;
  return fuente !== null && fuente.href === urlOficial(original)?.href;
}

export function rutaDeArchivo(raiz: string, ruta: string) {
  if (
    !/^(?:normativa|organismos|convenios|jurisprudencia)\/[\p{L}\p{N} ._/-]+$/u.test(ruta) ||
    ruta.split("/").some((parte) => !parte || parte.endsWith(" ") || parte.endsWith("."))
  )
    throw new Error(`Ruta documental no válida: ${ruta}`);
  const destino = path.join(raiz, ruta);
  for (let entrada = destino; entrada !== raiz; entrada = path.dirname(entrada)) {
    if (existsSync(entrada) && lstatSync(entrada).isSymbolicLink())
      throw new Error(`Enlace simbólico en el destino documental: ${ruta}`);
  }
  return destino;
}

async function zipValido(bytes: Uint8Array, formato: Formato) {
  const zip = new ZipReader(new Uint8ArrayReader(bytes), { useWebWorkers: false });
  try {
    const entradas = (await zip.getEntries()).filter((e) => !e.directory);
    if (
      !entradas.length ||
      entradas.some(
        (e) =>
          e.encrypted ||
          e.filename.split(/[/\\]/u).includes("..") ||
          /^[/\\]|^[a-z]:/i.test(e.filename),
      )
    )
      throw new Error("Contenedor vacío, cifrado o con rutas no válidas");
    const requerida =
      formato === "docx"
        ? "word/document.xml"
        : formato === "epub"
          ? "META-INF/container.xml"
          : formato === "ods"
            ? "content.xml"
            : undefined;
    if (requerida && !entradas.some((e) => e.filename === requerida))
      throw new Error(`El contenedor no contiene ${requerida}`);
    const expansion = entradas.reduce((suma, e) => suma + e.uncompressedSize, 0);
    if (expansion > maximo * 2)
      throw new Error("Contenedor con expansión demasiado grande para validar");
    if (
      formato === "zip" &&
      !entradas.some((e) =>
        /\.(?:pdf|xml|xsd|html?|txt|csv|docx?|xlsx?|xlsm|ods|epub|af[ui]|rnt|rlc|cra|fie|fdi|dtd|json)$/i.test(
          e.filename,
        ),
      )
    )
      throw new Error("El ZIP no contiene documentación ni formatos admitidos de ejemplo");
    for (const entrada of entradas) {
      if (!entrada.directory)
        await entrada.getData(new Uint8ArrayWriter(), { checkSignature: true });
    }
  } finally {
    await zip.close();
  }
}

export async function verificarFormato(bytes: Buffer, formato: Formato, url: string) {
  if (!bytes.length) throw new Error("Archivo vacío");
  if (formato === "pdf") {
    if (!bytes.subarray(0, 1024).includes("%PDF-") || !bytes.subarray(-4096).includes("%%EOF"))
      throw new Error("Cabecera o final PDF no válidos");
    try {
      const pdf = await PDFDocument.load(bytes, {
        updateMetadata: false,
        throwOnInvalidObject: true,
      });
      if (
        !pdf.getPageCount() ||
        pdf.getPages().some((p) => p.getWidth() <= 0 || p.getHeight() <= 0)
      )
        throw new Error("PDF sin páginas legibles");
    } catch (error) {
      // Algunos formularios oficiales híbridos se abren en PDF.js aunque pdf-lib no lee su AcroForm.
      const pdf = await getDocumentProxy(Uint8Array.from(bytes), {
        isEvalSupported: false,
        stopAtErrors: true,
      });
      try {
        if (!pdf.numPages) throw error;
        const primera = await pdf.getPage(1);
        const ultima = await pdf.getPage(pdf.numPages);
        for (const pagina of [primera, ultima]) {
          const { width, height } = pagina.getViewport({ scale: 1 });
          if (width <= 0 || height <= 0) throw error;
        }
      } finally {
        await pdf.destroy();
      }
    }
    return;
  }
  if (["zip", "docx", "epub", "ods"].includes(formato)) {
    await zipValido(bytes, formato);
    return;
  }
  if (formato === "xlsx" || formato === "xlsm" || formato === "xls") {
    const firma = bytes.subarray(0, 8).toString("hex");
    if (
      formato === "xls"
        ? firma !== "d0cf11e0a1b11ae1" && !/^(?:0908|0904|0902|504b0304)/.test(firma)
        : !firma.startsWith("504b0304")
    )
      throw new Error("Firma de libro Excel no válida");
    const libro = leerExcel(bytes, { type: "buffer", bookSheets: true });
    if (!libro.SheetNames.length) throw new Error("Libro Excel sin hojas");
    return;
  }
  const texto = bytes.toString("utf8");
  if (formato === "xml" || formato === "xsd") {
    if (
      XMLValidator.validate(texto) !== true ||
      /<(?:html|!doctype\s+html)\b/i.test(texto.slice(0, 500))
    )
      throw new Error("El servidor no entregó XML legible");
    if (/<status>\s*<code>[45]\d\d<\/code>/i.test(texto))
      throw new Error("El XML contiene un error de la API");
    if (formato === "xsd" && !/<(?:\w+:)?schema(?:\s|>)/i.test(texto))
      throw new Error("XML sin esquema XSD");
    return;
  }
  if (formato === "html") {
    const pagina = leerHtml(texto, url);
    const sentenciaCuria =
      urlOficial(url)?.hostname === "juris.curia.europa.eu" &&
      /^CURIA - Documentos\b/i.test(pagina.texto) &&
      /SENTENCIA DEL TRIBUNAL DE JUSTICIA/.test(pagina.texto) &&
      /(?:declara|decide):/i.test(pagina.texto);
    if (
      !/<(?:html|body)\b/i.test(texto) ||
      (!pagina.titulo && !sentenciaCuria) ||
      pagina.texto.length < 230 ||
      /access denied|request rejected|p[aá]gina no encontrada|captcha|just a moment|habilitar javascript/i.test(
        pagina.titulo,
      )
    )
      throw new Error("Respuesta HTML sin documento legible");
    return;
  }
  if (formato === "txt") {
    if (
      texto.trim().length < 20 ||
      bytes.some((byte) => byte < 9) ||
      /<(?:html|!doctype\s+html)\b/i.test(texto.slice(0, 1000))
    )
      throw new Error("Archivo de texto sin contenido legible");
    return;
  }
  if (
    !texto.trim() ||
    /<(?:html|!doctype\s+html)\b/i.test(texto.slice(0, 500)) ||
    !/[;,\t]/.test(texto)
  )
    throw new Error("CSV sin contenido tabular legible");
}

async function leerRespuesta(response: Response) {
  if (Number(response.headers.get("content-length")) > maximo) {
    await response.body?.cancel();
    throw new Error(excesoDeTamano);
  }
  const reader = response.body?.getReader();
  if (!reader) throw new Error("Respuesta sin cuerpo");
  const bloques: Uint8Array[] = [];
  let total = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return Buffer.concat(bloques, total);
      total += value.byteLength;
      if (total > maximo) throw new Error(excesoDeTamano);
      bloques.push(value);
    }
  } finally {
    await reader.cancel();
  }
}

export async function guardar(
  candidato: Candidato,
  raiz: string,
  temporal: string,
  huellas: Map<string, Archivo>,
  priorizarWeb = false,
  copiaLocal?: { ruta: string; urlFinal: string },
): Promise<Archivo> {
  const { documento, formato, origen, representacion } = candidato;
  let ultimoError: unknown;
  const destinos = priorizarWeb ? [origen, candidato.url] : [candidato.url];
  const alternativa = candidato.edicionAlternativa;
  const urls = copiaLocal
    ? [copiaLocal.urlFinal]
    : [...destinos, ...(candidato.alternativas ?? []), ...(alternativa ? [alternativa.url] : [])];
  for (const url of new Set(urls)) {
    const provisional = path.join(temporal, `${randomUUID()}.part`);
    try {
      const edicion = alternativa?.url === url ? alternativa : undefined;
      let formatoGuardado = edicion?.formato ?? formato;
      let representacionGuardada = edicion?.representacion ?? representacion;
      let final = url;
      let bytes: Buffer;
      let tipo: string | null = null;
      const procedeDeArchivo =
        Boolean(copiaLocal) &&
        edicion?.representacion === "copia-de-archivo" &&
        esCopiaDeArchivo(final, candidato.url);
      if (copiaLocal) {
        if ((!urlOficial(final) && !procedeDeArchivo) || lstatSync(copiaLocal.ruta).size > maximo)
          throw new Error("Origen oficial o tamaño de la copia local no válido");
        bytes = await readFile(copiaLocal.ruta);
      } else {
        const resultado =
          candidato.formulario === "guia-laboral-mites"
            ? await obtenerGuiaLaboral(url)
            : await obtener(url, tipos[formatoGuardado]);
        final = resultado.final;
        bytes = await leerRespuesta(resultado.response);
        tipo = resultado.response.headers.get("content-type");
      }
      if (
        documento.subcategoria === "notas-tecnicas" &&
        formato === "pdf" &&
        final.startsWith(
          "https://www.insst.es/documentacion/colecciones-tecnicas/ntp-notas-tecnicas-de-prevencion/",
        ) &&
        tipo?.includes("text/html")
      ) {
        const pagina = leerHtml(bytes.toString("utf8"), final);
        const numero = pagina.titulo
          .match(/\bNTP[\s-]+0*(\d(?:[.\s]?\d){0,3})\b/i)?.[1]
          ?.replace(/[.\s]/g, "");
        const inicio = pagina.texto.search(/contenido del documento en formato texto/i);
        if (
          `NTP-${numero}` === documento.identificador &&
          inicio >= 0 &&
          pagina.texto.length - inicio > 1800
        ) {
          formatoGuardado = "html";
          representacionGuardada = "edicion-web-insst";
        }
      }
      await verificarFormato(bytes, formatoGuardado, final);
      const checksum = sha256(bytes);
      const previo = huellas.get(checksum);
      const id = documento.identificador ? `${slug(documento.identificador)}-` : "";
      const nombre = `${id}${slug(documento.titulo).slice(0, 70)}-${slug(representacionGuardada)}-${checksum.slice(0, 12)}.${formatoGuardado}`;
      const ruta = previo?.ruta ?? `${documento.carpeta}/${nombre}`;
      const destino = rutaDeArchivo(raiz, ruta);
      if (!existsSync(destino)) {
        mkdirSync(path.dirname(destino), { recursive: true });
        writeFileSync(provisional, bytes, { flag: "wx" });
        renameSync(provisional, destino);
      }
      const archivo: Archivo = {
        formato: formatoGuardado,
        formatoSolicitado: formato !== formatoGuardado ? formato : undefined,
        representacion: representacionGuardada,
        url: procedeDeArchivo ? candidato.url : url,
        urlFinal: final,
        origen,
        ruta,
        sha256: checksum,
        bytes: bytes.length,
        descarga: new Date().toISOString(),
        duplicado: Boolean(previo),
      };
      if (!previo) huellas.set(checksum, archivo);
      return archivo;
    } catch (error) {
      await rm(provisional, { force: true });
      ultimoError = error;
    }
  }
  throw ultimoError;
}

export async function verificarArchivo(raiz: string, archivo: Archivo) {
  const ruta = rutaDeArchivo(raiz, archivo.ruta);
  const bytes = await readFile(ruta);
  if (bytes.length !== archivo.bytes || sha256(bytes) !== archivo.sha256)
    throw new Error(`No coincide SHA-256 o tamaño de ${archivo.ruta}`);
}
