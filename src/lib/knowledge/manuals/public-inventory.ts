import { z } from "zod";

const text = z.string().min(1);
const optional = z.string().nullish();
const file = z
  .object({
    ruta: text,
    sha256: z.string().regex(/^[a-f0-9]{64}$/),
    bytes: z.number().int().positive(),
    formato: text,
    representacion: text,
    origen: text,
    url: text,
    urlFinal: text,
  })
  .passthrough();
const document = z
  .object({
    clave: text,
    titulo: text,
    organismo: text,
    categoria: text,
    subcategoria: text,
    tipo: text,
    identificador: optional,
    edicion: optional,
    publicacion: optional,
    actualizacion: optional,
    entradaEnVigor: optional,
    ambito: optional,
    vigencia: optional,
    condiciones: optional,
    nota: optional,
    archivos: z.array(file).min(1),
  })
  .passthrough();

export const publicInventory = z.object({
  version: z.literal(1),
  totales: z.object({
    archivos: z.number().int(),
    documentos: z.number().int(),
    bytes: z.number().int(),
  }),
  documentos: z.array(document),
});
export const publicCoverage = z.object({
  version: z.literal(1),
  totales: publicInventory.shape.totales,
});
export const publicPublication = z.object({
  version: z.literal(1),
  archivosPublicados: z.number().int(),
  bytesPublicados: z.number().int(),
  exclusiones: z.array(z.object({ rutas: z.array(text), motivo: text, aviso: text })),
});
const reviewLink = z.string().refine((value) => httpsUrl(value) !== null);
export const reuseReview = z.strictObject({
  version: z.literal(1),
  groups: z
    .array(
      z.strictObject({
        id: text,
        disposition: z.enum(["external", "local", "excluded", "equivalent"]),
        notice: reviewLink,
        evidence: z.array(reviewLink).min(1),
        reason: text,
        historical: z.boolean().optional(),
        profile: z.enum(["calendar", "description", "ruling"]).optional(),
        attribution: text.optional(),
        territory: text.optional(),
        files: z
          .array(
            z.strictObject({
              route: text,
              sha256: file.shape.sha256,
              date: z.string().date().optional(),
            }),
          )
          .min(1),
      }),
    )
    .min(1),
});

export type ReuseReviewEntry = Omit<z.infer<typeof reuseReview>["groups"][number], "files"> & {
  date?: string;
};

export type PublicFile = z.infer<typeof file>;
export type PublicDocument = z.infer<typeof document>;

const sepe = "https://www.sepe.es/HomeSepe/mas-informacion-contacto/aviso-legal.html";
const security = "https://www.seg-social.es/wps/portal/wss/internet/InformacionUtil/596";
const eu = "https://eur-lex.europa.eu/content/legal-notice/legal-notice.html?locale=es";
const officialActs = "https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930#a13";
const boe = "https://www.boe.es/informacion/aviso_legal/index.php";

type Rule = { hosts: readonly string[]; notice: string; local: boolean; external: boolean };
const rule = (hosts: string[], notice: string, external = true): Rule => ({
  hosts,
  notice,
  local: true,
  external,
});
const reviewed: Readonly<Record<string, Rule>> = {
  BOE: rule(["boe.es"], boe),
  "Tribunal Constitucional": rule(["boe.es"], officialActs),
  "Tribunal Supremo": rule(["boe.es"], officialActs),
  "Audiencia Nacional": rule(["boe.es"], officialActs),
  BOJA: rule(["juntadeandalucia.es"], officialActs),
  DOGC: rule(["gencat.cat"], "https://web.gencat.cat/ca/avis-legal"),
  DOGV: rule(["gva.es"], officialActs),
  BOCM: rule(["bocm.es"], officialActs),
  "BOP de Cuenca": rule(["dipucuenca.es"], officialActs),
  "BOP de Granada": rule(["dipgra.es"], officialActs),
  SEPE: rule(["sepe.es", "sepe.gob.es"], sepe),
  INSS: rule(["seg-social.es", "seg-social.gob.es"], security),
  TGSS: rule(["seg-social.es", "seg-social.gob.es"], security),
  INSST: rule(["insst.es"], "https://www.insst.es/informacion-general/aviso-legal"),
  AEAT: rule(
    ["agenciatributaria.gob.es", "agenciatributaria.es"],
    "https://sede.agenciatributaria.gob.es/Sede/condiciones-uso-sede-electronica/aviso-legal/utilizacion-informacion-contenida-web-aeat.html",
  ),
  Igualdad: rule(
    ["igualdadenlaempresa.es"],
    "https://www.igualdadenlaempresa.es/avisoLegal/home.htm",
  ),
  MITES: rule(
    ["mites.gob.es"],
    "https://www.mites.gob.es/ficheros/ministerio/datosabiertos/AVISO_LEGAL.pdf",
  ),
  "Unión Europea": rule(["eur-lex.europa.eu", "publications.europa.eu", "op.europa.eu"], eu),
  TJUE: rule(["eur-lex.europa.eu", "publications.europa.eu", "op.europa.eu"], eu),
};
const curia = rule(
  ["curia.europa.eu"],
  "https://curia.europa.eu/site/jcms/d2_5167/es/derechos-de-autor",
);
const inspection = rule(["oeitss.gob.es"], "https://oeitss.gob.es/aviso-legal.html", false);

export function httpsUrl(value: string) {
  const parsed = URL.parse(value);
  return parsed?.protocol === "https:" && !parsed.username && !parsed.password ? parsed : null;
}

function matchesHost(actual: string, expected: string) {
  return actual === expected || actual.endsWith("." + expected);
}

export function reuseDecision(document: PublicDocument, file: PublicFile) {
  const urls = [file.url, file.origen, file.urlFinal].map(httpsUrl);
  const source = urls[0];
  const isOfficialBoe =
    source &&
    matchesHost(source.hostname, "boe.es") &&
    /^(?:\/boe\/dias\/|\/doue\/|\/diario_boe\/)/i.test(source.pathname);
  const review = isOfficialBoe
    ? rule(["boe.es"], officialActs)
    : source &&
        matchesHost(source.hostname, "oeitss.gob.es") &&
        ["ITSS", "INSST"].includes(document.organismo)
      ? inspection
      : document.organismo === "TJUE" && source && matchesHost(source.hostname, "curia.europa.eu")
        ? curia
        : Object.hasOwn(reviewed, document.organismo)
          ? reviewed[document.organismo]
          : undefined;
  const pending = (reason: string) => ({
    local: false,
    external: false,
    notice: document.condiciones ?? null,
    reason,
  });
  if (urls.some((url) => url && /(^|\.)poderjudicial\.es$/.test(url.hostname)))
    return pending("Fuente judicial del CGPJ/CENDOJ sin autorización de reutilización verificada.");
  if (!review || !source || !review.hosts.some((host) => matchesHost(source.hostname, host)))
    return pending("Condiciones de reutilización sin verificar para este origen.");
  const final = urls[2];
  const archived =
    file.representacion === "copia-de-archivo" && final?.hostname === "web.archive.org";
  if (!final || (!archived && !review.hosts.some((host) => matchesHost(final.hostname, host))))
    return pending("La descarga termina en un origen sin condiciones verificadas.");
  if (
    review.notice === officialActs &&
    !/^(?:publicacion-oficial|original)$/.test(file.representacion)
  )
    return pending("El alcance verificado se limita a la publicación del acto oficial.");
  return {
    local: review.local,
    external: review.external,
    notice: review.notice,
    reason: review.external
      ? "Reutilización verificada con atribución y metadatos de la edición."
      : "Reproducción local con atribución. Envío externo pendiente de verificación.",
  };
}

export function territoryKey(value: string) {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
}

export function documentTerritory(document: PublicDocument) {
  const area = territoryKey(document.ambito ?? "");
  if (/^(estatal|espana|estatal \(diario de publicacion\))$/.test(area)) return "espana";
  if (area === "union europea" || ["Unión Europea", "TJUE"].includes(document.organismo))
    return "union europea";
  if (area && !area.includes("diario de publicacion"))
    return area === "comunidad de madrid" ? "madrid" : area;
  if (
    !document.subcategoria.includes("convenios") &&
    ["BOE", "AEAT", "SEPE", "TGSS", "INSS", "INSST", "Igualdad"].includes(document.organismo)
  )
    return "espana";
  return null;
}
