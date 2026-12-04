import { setTimeout as pausa } from "node:timers/promises";

import { parse, type DefaultTreeAdapterTypes } from "parse5";

import type { Formato } from "./modelo";

const dominios = [
  "boe.es",
  "cpage.mpr.gob.es",
  "servicios.mpr.es",
  "seg-social.es",
  "mites.gob.es",
  "inclusion.gob.es",
  "administracion.gob.es",
  "igualdad.gob.es",
  "igualdadenlaempresa.es",
  "inmujeres.gob.es",
  "sepe.es",
  "sepe.gob.es",
  "agenciatributaria.gob.es",
  "insst.es",
  "oeitss.gob.es",
  "aepd.es",
  "fundae.es",
  "europa.eu",
  "tribunalconstitucional.es",
  "poderjudicial.es",
  "euskadi.eus",
  "madrid.org",
  "comunidad.madrid",
  "bocm.es",
  "gencat.cat",
  "juntadeandalucia.es",
  "xunta.gal",
  "diputaciondevalladolid.es",
  "dipucuenca.es",
  "bizkaia.eus",
  "dipgra.es",
  "diba.cat",
  "gva.es",
  "boa.aragon.es",
];

const formatos = new Set<string>([
  "pdf",
  "xml",
  "xsd",
  "html",
  "xls",
  "xlsx",
  "xlsm",
  "zip",
  "epub",
  "docx",
  "ods",
  "txt",
  "csv",
]);
const siguiente = new Map<string, number>();
const pausasPorDominio: Readonly<Record<string, number>> = {
  "bocm.es": 10_000,
};

export function urlOficial(valor: string, base?: string) {
  let url: URL;
  try {
    url = new URL(valor, base);
  } catch {
    return null;
  }
  if (
    !["https:", "http:"].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.port ||
    !dominios.some((dominio) => url.hostname === dominio || url.hostname.endsWith("." + dominio))
  )
    return null;
  url.protocol = "https:";
  url.hash = "";
  const seguimiento = Array.from(url.searchParams.keys()).filter((nombre) =>
    /^(?:utm_.+|fbclid|gclid|trk|CVID|CACHEID)$/i.test(nombre),
  );
  for (const nombre of seguimiento) url.searchParams.delete(nombre);
  return url;
}

export async function obtener(valor: string, accept = "*/*") {
  let url = urlOficial(valor);
  for (let salto = 0; url && salto < 6; salto++) {
    if (
      /^(?:www\.)?sepe\.es$/i.test(url.hostname) ||
      (url.hostname === "sede.sepe.gob.es" &&
        /^\/(?:dam\/jcr|autenticacionAAW20\/|portalSedeEstaticos\/Redirect\.do)/i.test(
          url.pathname,
        ))
    )
      throw new Error("El robots.txt del SEPE excluye esta ruta de la recopilación automatizada");
    let response: Response | undefined;
    for (let intento = 0; intento < 3; intento++) {
      const dominio = url.hostname.endsWith(".bocm.es") ? "bocm.es" : url.hostname;
      const turno = Math.max(Date.now(), siguiente.get(dominio) ?? 0);
      siguiente.set(dominio, turno + (pausasPorDominio[dominio] ?? 250));
      await pausa(Math.max(0, turno - Date.now()));
      try {
        response = await fetch(url, {
          headers: {
            Accept: accept,
            "Accept-Language": "es",
            "User-Agent": "PowerMeta4-corpus-oficial/1.0",
          },
          redirect: "manual",
          signal: AbortSignal.timeout(45_000),
        });
      } catch (error) {
        const causa = error instanceof Error ? error.cause : undefined;
        const codigo =
          causa && typeof causa === "object" && "code" in causa ? String(causa.code) : "";
        if (intento === 2 || /CERT|SIGNATURE|TLS/.test(codigo)) {
          throw new Error(codigo || (error instanceof Error ? error.message : String(error)));
        }
        await pausa(800 * (intento + 1));
        continue;
      }
      if (![429, 500, 502, 503, 504].includes(response.status) || intento === 2) break;
      const retryAfter = response.headers.get("retry-after");
      const espera =
        retryAfter && /^\d+$/.test(retryAfter)
          ? Number(retryAfter) * 1000
          : retryAfter
            ? Date.parse(retryAfter) - Date.now()
            : 1400 * (intento + 1);
      if (espera > 30_000) break;
      await response.body?.cancel();
      await pausa(Math.max(500, espera || 0));
    }
    if (!response) throw new Error("El servidor oficial no respondió");
    if ([301, 302, 303, 307, 308].includes(response.status)) {
      await response.body?.cancel();
      const destino = response.headers.get("location");
      url = destino ? urlOficial(destino, url.href) : null;
      continue;
    }
    if (response.status < 200 || response.status >= 300 || response.status === 202) {
      await response.body?.cancel();
      throw new Error(
        `HTTP ${response.status}${response.status === 202 ? " (respuesta provisional sin documento)" : ""}`,
      );
    }
    return { response, final: url.href };
  }
  throw new Error("Destino sin dominio oficial admitido o cadena de redirección incompleta");
}

export async function obtenerGuiaLaboral(url: string) {
  const sesion = await obtener(url, "text/html");
  const destino = "https://expinterweb.mites.gob.es/libreriavirtual/descargaGratuitaFormato";
  const cookies = sesion.response.headers
    .getSetCookie()
    .map((cookie) => cookie.split(";")[0])
    .join("; ");
  const formulario = await sesion.response.text();
  if (
    new URL(sesion.final).origin !== new URL(destino).origin ||
    !formulario.includes('action="/libreriavirtual/descargaGratuitaFormato"') ||
    !formulario.includes('value="pdf"')
  )
    throw new Error("El formulario público de descarga de la Guía Laboral ha cambiado");
  const response = await fetch(destino, {
    method: "POST",
    body: new URLSearchParams({ formato: "pdf" }),
    headers: { Cookie: cookies, Referer: sesion.final, Accept: "application/pdf" },
    redirect: "error",
    signal: AbortSignal.timeout(45_000),
  });
  if (!response.ok) {
    await response.body?.cancel();
    throw new Error(`Librería Virtual del MITES: HTTP ${response.status}`);
  }
  return { response, final: destino };
}

const limpiar = (value: string) => value.replace(/\s+/gu, " ").trim();

export function slug(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function formatoDe(valor: string): Formato | null {
  const url = new URL(valor);
  if (/\.html?$/i.test(url.pathname) && !url.searchParams.get("fich")) return null;
  const nombre = url.searchParams.get("fich") ?? url.pathname;
  const ext = nombre.match(/\.([a-z0-9]+)(?:$|\/[0-9a-f-]{36}$)/i)?.[1]?.toLowerCase();
  if (ext && formatos.has(ext)) return ext as Formato;
  if (url.hostname.endsWith(".seg-social.es") && url.pathname.startsWith("/descarga/"))
    return "pdf";
  return null;
}

type Nodo = DefaultTreeAdapterTypes.Node;
type Elemento = DefaultTreeAdapterTypes.Element;

function etiqueta(nodo: Nodo): nodo is Elemento {
  return "tagName" in nodo;
}

function visible(nodo: Nodo): string {
  if ("value" in nodo) return nodo.value;
  if (etiqueta(nodo) && /^(script|style|template|noscript)$/i.test(nodo.tagName)) return "";
  return "childNodes" in nodo ? nodo.childNodes.map(visible).join(" ") : "";
}

export type Enlace = { url: string; texto: string; contexto: string };

export function leerHtml(html: string, base: string) {
  const arbol = parse(html);
  const enlaces: Enlace[] = [];
  let titulo = "";
  let tituloPagina = "";
  let main = "";
  function recorrer(nodo: Nodo) {
    if (etiqueta(nodo)) {
      if (nodo.tagName === "title") tituloPagina = limpiar(visible(nodo));
      if (nodo.tagName === "h1" && !titulo) titulo = limpiar(visible(nodo));
      if (
        nodo.tagName === "main" ||
        nodo.attrs.some(({ name, value }) => name === "role" && value === "main")
      )
        main = limpiar(visible(nodo));
      if (nodo.tagName === "a") {
        const href = nodo.attrs.find(({ name }) => name === "href")?.value;
        const url = href && !href.startsWith("#") ? urlOficial(href, base) : null;
        if (url) {
          const texto =
            limpiar(visible(nodo)) || nodo.attrs.find(({ name }) => name === "title")?.value || "";
          let contexto = "";
          for (let padre = nodo.parentNode; padre && etiqueta(padre); padre = padre.parentNode) {
            if (["tr", "li", "article"].includes(padre.tagName)) {
              contexto = limpiar(visible(padre)).slice(0, 360);
              break;
            }
          }
          enlaces.push({ url: url.href, texto, contexto });
        }
      }
    }
    if ("childNodes" in nodo) nodo.childNodes.forEach(recorrer);
  }
  recorrer(arbol);
  return { titulo: titulo || tituloPagina, texto: main || limpiar(visible(arbol)), enlaces };
}

export async function enParalelo<T>(
  items: readonly T[],
  maximo: number,
  visitar: (item: T) => Promise<void>,
) {
  let siguienteItem = 0;
  await Promise.all(
    Array.from({ length: Math.min(maximo, items.length) }, async () => {
      for (;;) {
        const item = items[siguienteItem++];
        if (item === undefined) return;
        await visitar(item);
      }
    }),
  );
}
