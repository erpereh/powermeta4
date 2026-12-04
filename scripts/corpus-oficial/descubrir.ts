import { createHash } from "node:crypto";

import { XMLParser } from "fast-xml-parser";
import { z } from "zod";

import {
  cosechaManual,
  boe,
  codigos,
  condicionesBOE,
  condicionesUE,
  conveniosSemilla,
  familias,
  normas,
  ue,
} from "./fuentes";
import type { Candidato, Documento, Familia, Formato, Revision, Vigencia } from "./modelo";
import { enParalelo, formatoDe, leerHtml, obtener, slug, type Enlace } from "./web";

const fecha = () => new Date().toISOString();
const dia = (fechaBoe?: string) =>
  fechaBoe
    ?.match(/^(\d{4})(\d{2})(\d{2})/)
    ?.slice(1)
    .join("-");
const identificadorBoe = /\bBOE-[AT]-\d{4}-\d+\b/i;
const formatosDescarga: Readonly<Record<string, Formato>> = {
  xlsx: "xlsx",
  xls: "xls",
  zip: "zip",
  xsd: "xsd",
  xml: "xml",
  docx: "docx",
  csv: "csv",
};
const robotsNavegacion =
  /[?&](?:changeLanguage|urile|lang|locale|share|p_p_id)=|\/!ut\/|\/rss\b|\/robots\.txt/i;
const edad = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Madrid" });
const fechaHoy = () => edad.format(new Date());

const meses = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];
const numeroRed = /\b((?:19|20)\d{2})\s*\/\s*(\d{1,2})\b/;

function edicionRed(texto: string) {
  if (/fe de erratas/i.test(texto)) return "fe de erratas";
  if (/nueva redacci[oó]n/i.test(texto)) return "nueva redacción";
  if (/bolet[ií]n especial/i.test(texto)) return "especial";
  const version = texto
    .match(/versi[oó]n\s*(\d+)|\bv(\d+)\b/i)
    ?.slice(1)
    .find(Boolean);
  return version ? `versión ${version}` : undefined;
}

function fechaRed(texto: string) {
  const numerica = texto.match(/\b(\d{2})\/(\d{2})\/(\d{4})\b/);
  return numerica ? `${numerica[3]}-${numerica[2]}-${numerica[1]}` : undefined;
}

function fechaBoletin(texto: string) {
  const partes = texto.toLowerCase().match(/\b(\d{1,2}) de ([a-z]+) de (\d{4})\b/);
  if (!partes) return undefined;
  const mes = meses.indexOf(partes[2]) + 1;
  if (!mes) return undefined;
  return `${partes[3]}-${String(mes).padStart(2, "0")}-${partes[1].padStart(2, "0")}`;
}

function nombreDeArchivo(url: URL) {
  const segmentos = url.pathname.split("/");
  const nombre =
    segmentos.findLast((s) => /\.(?:pdf|xml|xsd|zip|epub|docx|xlsx?|xlsm|ods|csv)$/i.test(s)) ??
    segmentos.at(-1) ??
    "";
  try {
    return decodeURIComponent(nombre);
  } catch {
    return nombre;
  }
}

function archivoDeEnlace(
  enlace: Enlace,
  familia: Familia,
  pagina: string,
  tituloPagina: string,
): Candidato | null {
  const url = new URL(enlace.url);
  const original = nombreDeArchivo(url);
  const tituloEnlace = enlace.texto.replace(/\s*\([\d.,]+\s*[KM]B(?:\s*[-–][^)]*)?\)\s*$/i, "");
  const desdeTabla = enlace.contexto.replace(
    /\(\w+,\s*[\d.,]+\s*[KM]B\)\s*(\d{2}\/\d{2}\/\d{4})?\s*$/i,
    "",
  );
  const formato =
    url.pathname.startsWith("/descarga/") && url.hostname.endsWith("seg-social.es")
      ? (formatosDescarga[
          enlace.texto.match(/\b(xlsx|xls|zip|xsd|xml|docx|csv)\b/i)?.[1]?.toLowerCase() ?? ""
        ] ?? formatoDe(url.href))
      : formatoDe(url.href);
  if (!formato) return null;
  const boletin = familia.subcategoria === "noticias-red";
  const esCompendio = boletin && /compendio/i.test([original, enlace.contexto].join(" "));
  const numero = boletin ? enlace.contexto.match(numeroRed) : null;
  const edicion = numero ? edicionRed(enlace.contexto) : undefined;
  const esNtp = familia.subcategoria === "notas-tecnicas";
  const ntp = esNtp ? original.match(/\bNTP[ _+-]*0*(\d{1,4})\b/i)?.[1] : undefined;
  const ntpPagina = esNtp ? tituloPagina.match(/^NTP\s+0*(\d{1,4})\b/i)?.[1] : undefined;
  if (
    esNtp &&
    (!/(?:^|\.)insst\.es$/.test(url.hostname) ||
      (ntpPagina && ntp && ntp !== ntpPagina) ||
      (!ntp && !(ntpPagina && /^descargar PDF/i.test(enlace.texto))))
  )
    return null;
  const codigo = numero
    ? `BNR-${numero[1]}-${numero[2].padStart(2, "0")}`
    : ntp || ntpPagina
      ? `NTP-${ntp ?? ntpPagina}`
      : undefined;
  const periodo = esCompendio
    ? enlace.contexto.match(/\b(20\d{2})\s*[-–]\s*(20\d{2})\b/)?.[0]
    : undefined;
  const ejercicio =
    numero?.[1] ??
    (esCompendio
      ? undefined
      : `${tituloPagina} ${tituloEnlace} ${original}`.match(/\b(20\d{2})\b/)?.[1]);
  const textoDescarga =
    !tituloEnlace ||
    /^\(?\s*(pdf|zip|xls[xm]?|descargar|descarga|ver|documento|edici[oó]n pdf)\b/i.test(
      tituloEnlace,
    );
  const textoTabla = desdeTabla.trim().length > 8 ? desdeTabla.trim() : "";
  const nombre = textoDescarga
    ? textoTabla || original.replace(/\.[^.]+$/, "").replace(/[_+]/g, " ")
    : tituloEnlace;
  const titulo =
    codigo && numero
      ? `Boletín de Noticias RED ${numero[2]}/${numero[1]}${edicion ? ` — ${edicion}` : ""}`
      : esCompendio && periodo
        ? `Compendio de Noticias RED ${periodo}`
        : ntpPagina && (!ntp || ntp === ntpPagina)
          ? tituloPagina
          : nombre;
  const id = codigo ?? (periodo ? `BNR-COMPENDIO-${periodo}` : undefined);
  const paginaBoletin = boletin && numeroRed.test(tituloPagina);
  if (
    !titulo ||
    (boletin &&
      !paginaBoletin &&
      !esCompendio &&
      !/bolet[ií]n|bnr|red|\d{4}\s*\/\s*\d+/i.test(`${original} ${enlace.contexto} ${titulo}`))
  )
    return null;
  const subcategoria = esCompendio ? "compendios-red" : familia.subcategoria;
  const carpeta = ["organismos", familia.organismo, subcategoria, ejercicio]
    .filter(Boolean)
    .join("/");
  const clave = numero
    ? `${codigo}:${edicion ?? "1"}:${original}`
    : ntp || ntpPagina
      ? `INSST:${codigo}`
      : `${familia.organismo}:${id ?? slug(titulo).slice(0, 130)}:${createHash("sha256")
          .update(url.hostname + url.pathname.replace(/\.[^.]+$/, ""))
          .digest("hex")
          .slice(0, 12)}`;
  return {
    documento: {
      clave,
      titulo,
      organismo: familia.organismo,
      categoria: familia.categoria,
      subcategoria,
      tipo: esCompendio ? "recopilación" : familia.tipo,
      carpeta,
      identificador: id,
      edicion: edicion ?? ejercicio,
      publicacion: boletin ? fechaBoletin(enlace.contexto) : undefined,
      actualizacion: fechaRed(enlace.contexto) ?? fechaBoletin(enlace.contexto),
      condiciones: familia.condiciones,
      vigencia: "no aplica",
    },
    url: url.href,
    origen: pagina,
    formato,
    representacion: "original",
  };
}

async function recorrer(
  familia: Familia,
  agregar: (c: Candidato) => void,
  log: (r: Revision) => void,
) {
  const visitadas = new Set([familia.url]);
  let paginas = [familia.url];
  let limite = false;
  const ntp = familia.subcategoria === "notas-tecnicas";
  const noticiasRed = familia.subcategoria === "noticias-red";
  const maxPaginas = noticiasRed ? 520 : ntp ? 520 : 120;
  for (let nivel = 0; paginas.length && nivel <= (familia.profundidad ?? 0); nivel++) {
    const nuevas: string[] = [];
    await enParalelo(paginas, 12, async (pagina) => {
      try {
        const { response, final } = await obtener(pagina, "text/html");
        const html = await response.text();
        const datos = leerHtml(html, final);
        if (
          !datos.titulo ||
          /^(aviso|página no encontrada|error|access denied)$/i.test(datos.titulo)
        )
          throw new Error("Respuesta sin la sección documental solicitada");
        let enlaces = 0;
        const boletin =
          noticiasRed &&
          /^(?:\d{4}\s*\/|bolet[ií]n|fe de erratas|nueva redacci[oó]n)/i.test(datos.titulo)
            ? datos.titulo.match(numeroRed)
            : null;
        if (boletin) {
          const identificador = `BNR-${boletin[1]}-${boletin[2].padStart(2, "0")}`;
          const edicion = edicionRed(datos.titulo);
          const documento: Documento = {
            clave: `${identificador}:${edicion ?? "1"}:web`,
            titulo: datos.titulo,
            organismo: "TGSS",
            categoria: familia.categoria,
            subcategoria: familia.subcategoria,
            tipo: familia.tipo,
            carpeta: `organismos/TGSS/noticias-red/${boletin[1]}`,
            identificador,
            edicion,
            publicacion: fechaBoletin(datos.titulo),
            vigencia: "no aplica",
            condiciones: familia.condiciones,
          };
          agregar({
            documento,
            url: pagina,
            origen: final,
            formato: "html",
            representacion: "edicion-web",
          });
          enlaces++;
        }
        if (familia.html && (nivel > 0 || familia.organismo === "SEPE")) {
          const documento: Documento = {
            clave: `${familia.organismo}:${final}`,
            titulo: datos.titulo,
            organismo: familia.organismo,
            categoria: familia.categoria,
            subcategoria: familia.subcategoria,
            tipo: familia.tipo,
            carpeta: `organismos/${familia.organismo}/${familia.subcategoria}`,
            vigencia: "no aplica",
            condiciones: familia.condiciones,
          };
          agregar({
            documento,
            url: pagina,
            origen: familia.url,
            formato: "html",
            representacion: "original",
          });
        }
        for (const enlace of datos.enlaces) {
          if (robotsNavegacion.test(enlace.url)) continue;
          const material = `${enlace.url} ${enlace.texto} ${enlace.contexto}`;
          if (familia.excluir?.test(material)) continue;
          const documento = archivoDeEnlace(enlace, familia, final, datos.titulo);
          if (
            documento &&
            (!familia.documentos ||
              familia.documentos.test(material) ||
              (ntp && /^NTP\b/i.test(datos.titulo)))
          ) {
            agregar(documento);
            enlaces++;
          }
          if (
            familia.subcategoria === "calendarios-laborales" &&
            identificadorBoe.test(enlace.url)
          ) {
            const id = enlace.url.match(identificadorBoe)?.[0];
            if (id) await diario(id, "calendarios-laborales", agregar, log);
          }
          const paginaNtp =
            ntp && /\/ntp-notas-tecnicas-de-prevencion\?start=\d+$/.test(enlace.url);
          if (
            familia.organismo === "AEPD" &&
            [...new URL(enlace.url).searchParams.keys()].filter((k) => k.startsWith("f[")).length >
              1
          )
            continue;
          const interesNtp =
            !ntp ||
            paginaNtp ||
            /trabaj|laboral|prevenci|psicosocial|ergon|seguridad|riesgo|acoso|equipo|amianto|químic|quimic|rad[oó]n|empresa|protecci|incendio|ruido|vibrac|ventila|acciden|carga|exposi|pantalla/i.test(
              `${enlace.texto} ${enlace.url.replace(/^.*\//, "")}`,
            );
          if (
            !documento &&
            !visitadas.has(enlace.url) &&
            (paginaNtp || familia.navegar?.test(material)) &&
            interesNtp
          ) {
            if (visitadas.size >= maxPaginas) {
              limite = true;
              continue;
            }
            visitadas.add(enlace.url);
            nuevas.push(enlace.url);
          }
        }
        log({
          fuente: familia.fuente,
          url: pagina,
          final,
          estado: "revisada",
          detalle: datos.titulo,
          enlaces,
          fecha: fecha(),
        });
      } catch (error) {
        log({
          fuente: familia.fuente,
          url: pagina,
          estado: "incidencia",
          detalle: String(error),
          fecha: fecha(),
        });
      }
    });
    paginas = nuevas;
  }
  if (limite || paginas.length)
    log({
      fuente: familia.fuente,
      url: familia.url,
      estado: "manual",
      detalle: `Quedan rutas por revisar fuera del alcance de esta pasada (${limite ? "límite de páginas" : `${paginas.length} enlaces de navegación`}).`,
      fecha: fecha(),
    });
}

const metadatos = z.object({
  titulo: z.string().min(1),
  ambito: z.string().optional(),
  fecha_publicacion: z.string().optional(),
  fecha_actualizacion: z.string().optional(),
  fecha_vigencia: z.string().optional(),
  estatus_derogacion: z.string().optional(),
  estatus_anulacion: z.string().optional(),
  vigencia_agotada: z.string().optional(),
  url_html_consolidada: z.string().optional(),
});

const temas = /ley|decreto|orden|reglamento|resoluci[oó]n/i;
const relevantes =
  /trabaj|salari|seguridad social|jurisdicci[oó]n social|sanciones en el orden social|cotizaci|empleo|sindical|igualdad|impuesto|fiscal|tributar|retenci|prevenci|riesgo|protecci[oó]n.{0,30}datos|extranjer|inmigraci|discapaci|mercantil|sociedad|contabili|derecho penal|c[oó]digo (?:penal|de comercio)|aut[oó]nom|informantes|corrupci[oó]n|blanqueo|jornada|calendario|fiestas laborales|convenio colectivo|digital|concursal|sector p[uú]blico|soberan[ií]a tecnol[oó]gica en el [aá]mbito cient[ií]fico/i;

const pdfDelDiario = (enlaces: Enlace[]) =>
  enlaces.find(({ url }) =>
    /\/boe\/dias\/\d{4}\/\d{2}\/\d{2}\/pdfs\/[^?#]+\.pdf(?:\?|$)/i.test(url),
  )?.url;

async function originalesDiario(
  documento: Documento,
  url: string,
  agregar: (c: Candidato) => void,
  log: (r: Revision) => void,
) {
  try {
    const { response, final } = await obtener(url, "text/html");
    const pagina = leerHtml(await response.text(), final);
    const pdf = pdfDelDiario(pagina.enlaces);
    const xml = pagina.enlaces.find(
      (e) => e.url.includes(documento.clave) && /\/xml\.php/i.test(e.url),
    );
    if (!pdf && !xml) throw new Error("El diario no enlaza PDF ni XML de esta publicación");
    agregar({
      documento,
      url: final,
      origen: url,
      formato: "html",
      representacion: "publicacion-oficial",
    });
    if (pdf)
      agregar({
        documento,
        url: pdf,
        origen: url,
        formato: "pdf",
        representacion: "publicacion-oficial",
      });
    if (xml)
      agregar({
        documento,
        url: xml.url,
        origen: url,
        formato: "xml",
        representacion: "publicacion-oficial",
      });
    log({
      fuente: "Diario BOE",
      url,
      final,
      estado: "revisada",
      detalle: documento.titulo,
      enlaces: 1 + Number(Boolean(pdf)) + Number(Boolean(xml)),
      fecha: fecha(),
    });
  } catch (error) {
    log({
      fuente: "Diario BOE",
      url,
      estado: "incidencia",
      detalle: String(error),
      fecha: fecha(),
    });
  }
}

async function norma(
  ref: string,
  categoria: string,
  agregar: (c: Candidato) => void,
  log: (r: Revision) => void,
) {
  const id = `BOE-A-${ref}`;
  const api = `${boe}/datosabiertos/api/legislacion-consolidada/id/${id}`;
  try {
    const { response, final } = await obtener(`${api}/metadatos`, "application/xml");
    const xml: unknown = new XMLParser({ parseTagValue: false }).parse(await response.text());
    const m = z.object({ response: z.object({ data: z.object({ metadatos }) }) }).parse(xml)
      .response.data.metadatos;
    if (!temas.test(m.titulo) || !relevantes.test(m.titulo))
      throw new Error("El título oficial queda fuera del ámbito del corpus");
    const comprobada = fechaHoy();
    const entrada = dia(m.fecha_vigencia);
    const vigencia: Vigencia =
      m.estatus_anulacion === "S"
        ? "anulada"
        : m.estatus_derogacion === "S"
          ? "derogada"
          : m.vigencia_agotada === "S"
            ? "agotada"
            : entrada && entrada > comprobada
              ? "pendiente"
              : entrada &&
                  m.estatus_derogacion === "N" &&
                  m.estatus_anulacion === "N" &&
                  m.vigencia_agotada === "N"
                ? "vigente"
                : "por verificar";
    const actualizacion = dia(m.fecha_actualizacion);
    const publicacion = dia(m.fecha_publicacion);
    const carpeta = `normativa/${categoria}/${vigencia === "por verificar" ? "vigencia-por-verificar" : vigencia}/${id.slice(6, 10)}`;
    const documento: Documento = {
      clave: id,
      titulo: m.titulo,
      organismo: "BOE",
      categoria,
      subcategoria: "normas",
      tipo: "norma",
      carpeta,
      identificador: id,
      ambito: m.ambito,
      publicacion,
      actualizacion,
      entradaEnVigor: entrada,
      vigencia,
      vigenciaComprobada: comprobada,
      condiciones: condicionesBOE,
      nota: "Las representaciones consolidadas del BOE son de carácter meramente informativo. El XML conserva las versiones que el BOE publica por bloque.",
    };
    const canon = m.url_html_consolidada ?? `${boe}/buscar/act.php?id=${id}`;
    const original = `${boe}/diario_boe/txt.php?id=${id}`;
    agregar({
      documento,
      url: api,
      origen: canon,
      formato: "xml",
      representacion: "consolidado-versionado",
    });
    agregar({
      documento,
      url: canon,
      origen: canon,
      formato: "html",
      representacion: "consolidado",
    });
    agregar({
      documento,
      url: `${boe}/buscar/pdf/${id.slice(6, 10)}/${id}-consolidado.pdf`,
      origen: canon,
      formato: "pdf",
      representacion: "consolidado",
    });
    log({
      fuente: "API BOE",
      url: `${api}/metadatos`,
      final,
      estado: "revisada",
      detalle: m.titulo,
      enlaces: 3,
      fecha: fecha(),
    });
    await originalesDiario(documento, original, agregar, log);
  } catch (error) {
    log({
      fuente: "API BOE",
      url: `${api}/metadatos`,
      estado: "incidencia",
      detalle: String(error),
      fecha: fecha(),
    });
    if (String(error).includes("HTTP 404")) await diario(id, categoria, agregar, log);
  }
}

async function diario(
  id: string,
  categoria: string,
  agregar: (c: Candidato) => void,
  log: (r: Revision) => void,
) {
  const url = `${boe}/diario_boe/txt.php?id=${id}`;
  try {
    const { response, final } = await obtener(url, "text/html");
    const html = await response.text();
    const datos = leerHtml(html, final);
    const titulo =
      html.match(/<h3[^>]*class="documento-tit"[^>]*>([\s\S]*?)<\/h3>/i)?.[1] ??
      html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1];
    const texto = titulo
      ? leerHtml(`<h1>${titulo}</h1>`, final).titulo.replace(
          /^BOE(?:\.[a-z]+)?\s*(?:-\s*)?(?:BOE-[AT]-[\d-]+)?\s*/i,
          "",
        )
      : "";
    const convenio = categoria === "convenios";
    const sentencia = categoria === "jurisprudencia";
    if (
      !texto ||
      (convenio
        ? !/convenio colectivo|tablas salariales/i.test(texto)
        : !sentencia && !relevantes.test(texto))
    )
      throw new Error("Título oficial ausente o fuera del ámbito");
    const pdf = pdfDelDiario(datos.enlaces);
    const date = pdf
      ?.match(/\/dias\/(\d{4})\/(\d{2})\/(\d{2})\//)
      ?.slice(1)
      .join("-");
    const codigo = convenio
      ? datos.texto.match(/(?:c[oó]digo (?:de |del )?convenio[^0-9]{0,20})(\d{14})/i)?.[1]
      : sentencia
        ? datos.texto.match(/ECLI:ES:TC:\d{4}:\d+/i)?.[0]
        : undefined;
    const raiz = convenio
      ? "convenios/estatal"
      : sentencia
        ? "jurisprudencia/tribunal-constitucional"
        : `normativa/${categoria}/publicacion-original`;
    const documento: Documento = {
      clave: id,
      titulo: texto,
      organismo: sentencia ? "Tribunal Constitucional" : "BOE",
      categoria: sentencia ? "laboral" : convenio ? "laboral" : categoria,
      subcategoria: categoria,
      tipo: convenio
        ? "convenio colectivo o revisión"
        : sentencia
          ? "sentencia"
          : "publicación oficial",
      carpeta: `${raiz}/${id.slice(6, 10)}`,
      identificador: codigo ?? id,
      ambito: convenio ? "Estatal (diario de publicación)" : undefined,
      publicacion: date,
      condiciones: condicionesBOE,
      vigencia: sentencia ? "no aplica" : "por verificar",
      nota: `Referencia de publicación ${id}.`,
    };
    agregar({
      documento,
      url: final,
      origen: url,
      formato: "html",
      representacion: "publicacion-oficial",
    });
    if (pdf)
      agregar({
        documento,
        url: pdf,
        origen: url,
        formato: "pdf",
        representacion: "publicacion-oficial",
      });
    const xml = datos.enlaces.find((e) => e.url.includes(id) && /\/xml\.php/i.test(e.url));
    if (xml)
      agregar({
        documento,
        url: xml.url,
        origen: url,
        formato: "xml",
        representacion: "publicacion-oficial",
      });
    log({
      fuente: "Diario BOE",
      url,
      final,
      estado: "revisada",
      detalle: texto,
      enlaces: 1 + Number(Boolean(pdf)) + Number(Boolean(xml)),
      fecha: fecha(),
    });
  } catch (error) {
    log({
      fuente: "Diario BOE",
      url,
      estado: "incidencia",
      detalle: String(error),
      fecha: fecha(),
    });
  }
}

async function biblioteca(agregar: (c: Candidato) => void, log: (r: Revision) => void) {
  const url = `${boe}/biblioteca_juridica/codigos/`;
  try {
    const { response, final } = await obtener(url, "text/html");
    const fichas = leerHtml(await response.text(), final).enlaces.flatMap(({ url, texto }) => {
      const codigo = new URL(url).searchParams.get("id")?.match(/^\d{3}(?=_|$)/)?.[0];
      return codigo && codigos[codigo]
        ? [{ codigo, url, titulo: texto.replace(/\s*\((?:actualizado|en revisi[oó]n)\)\s*$/i, "") }]
        : [];
    });
    log({
      fuente: "Biblioteca Jurídica Digital",
      url,
      final,
      estado: "revisada",
      enlaces: fichas.length,
      fecha: fecha(),
    });
    await enParalelo(fichas, 6, async (ficha) => {
      try {
        const { response, final } = await obtener(ficha.url, "text/html");
        const html = await response.text();
        const pagina = leerHtml(html, final);
        const categoria = codigos[ficha.codigo];
        const actualizacion = html.match(
          /(?:[UÚ]ltima modificaci[oó]n|[UÚ]ltima actualizaci[oó]n)\s*:\s*(?:<[^>]+>\s*)?(\d{1,2} de [a-z]+ de \d{4})/i,
        )?.[1];
        const documento: Documento = {
          clave: `AEBOE-CODIGO-${ficha.codigo}`,
          identificador: `AEBOE-CODIGO-${ficha.codigo}`,
          titulo: ficha.titulo,
          organismo: "BOE",
          categoria,
          subcategoria: "codigos-electronicos",
          tipo: "recopilación normativa",
          carpeta: `normativa/${categoria}/codigos-electronicos`,
          actualizacion: actualizacion ? fechaBoletin(actualizacion) : undefined,
          vigencia: "no aplica",
          condiciones: condicionesBOE,
          nota: "Recopilación de textos consolidados del BOE de carácter informativo.",
        };
        const descargas = pagina.enlaces.filter((e) => /abrir_(?:pdf|epub)\.php/.test(e.url));
        for (const enlace of descargas) {
          const formato = formatoDe(enlace.url);
          if (formato)
            agregar({
              documento,
              url: enlace.url,
              origen: final,
              formato,
              representacion: "compilacion-oficial",
            });
        }
        log({
          fuente: "Biblioteca Jurídica Digital",
          url: ficha.url,
          final,
          estado: "revisada",
          detalle: ficha.titulo,
          enlaces: descargas.length,
          fecha: fecha(),
        });
      } catch (error) {
        log({
          fuente: "Biblioteca Jurídica Digital",
          url: ficha.url,
          estado: "incidencia",
          detalle: String(error),
          fecha: fecha(),
        });
      }
    });
  } catch (error) {
    log({
      fuente: "Biblioteca Jurídica Digital",
      url,
      estado: "incidencia",
      detalle: String(error),
      fecha: fecha(),
    });
  }
}

export const fuentesDescubrimiento = [
  "BOE",
  "UE",
  ...familias.map(({ fuente }) => fuente),
  ...cosechaManual.map(({ fuente }) => fuente),
];

export const filtrosFuente = (filtro?: string) =>
  filtro?.split(",").map(slug).filter(Boolean) ?? [];

export async function descubrir(
  filtro: string | undefined,
  agregar: (c: Candidato) => void,
  log: (r: Revision) => void,
) {
  const filtros = filtrosFuente(filtro);
  const habilitada = (fuente: string) =>
    !filtros.length || filtros.some((f) => slug(fuente).includes(f));
  await Promise.all([
    enParalelo(
      familias.filter((f) => habilitada(f.fuente)),
      12,
      (familia) => recorrer(familia, agregar, log),
    ),
    habilitada("BOE")
      ? Promise.all([
          biblioteca(agregar, log),
          enParalelo(
            [
              ...new Map(
                Object.entries(normas).flatMap(([categoria, ids]) =>
                  ids.map((id) => [id, categoria] as const),
                ),
              ),
            ],
            10,
            ([id, categoria]) => norma(id, categoria, agregar, log),
          ),
          enParalelo([...conveniosSemilla], 6, (id) =>
            diario(`BOE-A-${id}`, "convenios", agregar, log),
          ),
        ])
      : undefined,
    (async () => {
      if (!habilitada("UE")) return;
      for (const [id, titulo] of Object.entries(ue)) {
        const sentencia = id.startsWith("6");
        const origen = `https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:${id}`;
        const url = `https://publications.europa.eu/resource/celex/${id}`;
        const documento: Documento = {
          clave: id,
          titulo,
          organismo: sentencia ? "TJUE" : "Unión Europea",
          categoria: sentencia ? "laboral" : "legislacion-europea",
          subcategoria: sentencia ? "jurisprudencia-ue" : "actos-juridicos",
          tipo: sentencia ? "sentencia" : "norma UE",
          carpeta: sentencia
            ? `jurisprudencia/tjue/${id.slice(1, 5)}`
            : `normativa/legislacion-europea/${id.slice(1, 5)}`,
          identificador: id,
          vigencia: sentencia ? "no aplica" : "por verificar",
          ambito: "Unión Europea",
          condiciones: condicionesUE,
        };
        agregar({
          documento,
          url,
          origen,
          formato: "pdf",
          representacion: "publicacion-oficial",
          alternativas:
            id === "32016R0679"
              ? [
                  "https://www.boe.es/doue/2016/119/L00001-00088.pdf",
                  origen.replace("/TXT/", "/TXT/PDF/"),
                ]
              : [origen.replace("/TXT/", "/TXT/PDF/")],
        });
        agregar({
          documento,
          url,
          origen,
          formato: "html",
          representacion: "publicacion-oficial",
          alternativas: [origen.replace("/TXT/", "/TXT/HTML/")],
        });
      }
    })(),
    (async () => {
      for (const caso of cosechaManual) {
        if (!habilitada(caso.fuente)) continue;
        if (caso.candidato) {
          agregar(caso.candidato);
          log({
            fuente: caso.fuente,
            url: caso.url,
            estado: "revisada",
            detalle: caso.candidato.documento.titulo,
            enlaces: 1,
            fecha: fecha(),
          });
        }
        if (caso.diario) await diario(caso.diario.id, caso.diario.categoria, agregar, log);
        if (caso.detalle)
          log({
            fuente: caso.fuente,
            url: caso.url,
            estado: "manual",
            detalle: caso.detalle,
            fecha: fecha(),
          });
      }
    })(),
  ]);
}
