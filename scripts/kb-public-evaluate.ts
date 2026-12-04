import { writeFile } from "node:fs/promises";
import path from "node:path";

import { digestFile, indexPath } from "../src/lib/knowledge/manuals/config";
import { embedTexts, getEmbeddingQuota } from "../src/lib/knowledge/manuals/embedding";
import {
  citedSources,
  groundedAnswer,
  NO_ANSWER_SENTENCE,
} from "../src/lib/knowledge/manuals/grounding";
import { httpsUrl } from "../src/lib/knowledge/manuals/public-inventory";
import { searchPublic } from "../src/lib/knowledge/manuals/public-search";
import { assertComplete, openIndex, readMeta } from "../src/lib/knowledge/manuals/store";

type Case = {
  id: string;
  question: string;
  fecha?: string;
  territorio?: string;
  authority?: string;
  title?: RegExp;
  section?: RegExp;
  place?: string;
  published?: string;
  versionFrom?: string;
  release?: string;
};

const cases: Case[] = [
  {
    id: "contratacion",
    question: "SEPE contrato para la formación en alternancia e incentivos",
    authority: "SEPE",
    title: /formaci[oó]n en alternancia|bonificaci[oó]n/i,
  },
  {
    id: "noticias-red",
    question: "TGSS Boletín de Noticias RED BNR-2025-07 cotización",
    authority: "TGSS",
    title: /Noticias RED 7\/2025/i,
  },
  {
    id: "fiscalidad",
    question: "AEAT algoritmo de cálculo del tipo de retención IRPF sobre rendimientos del trabajo",
    fecha: "2026-10-01",
    authority: "AEAT",
    title: /IRPF 2026.*a partir del 10 de septiembre/i,
  },
  {
    id: "igualdad",
    question: "BOE-A-2020-12215 registro retributivo de igualdad entre mujeres y hombres",
    authority: "BOE",
    title: /902\/2020/,
  },
  {
    id: "prevencion",
    question: "INSST NTP 756 salud laboral en el arte flamenco",
    authority: "INSST",
    title: /NTP 756/i,
  },
  {
    id: "convenio",
    question: "Hostelería Granada corrección tablas salariales anexo 2026-2028",
    territorio: "Granada",
    authority: "BOP de Granada",
    title: /hosteler[ií]a de Granada/i,
    place: "granada",
    published: "2026-11-05",
  },
  {
    id: "jurisprudencia",
    question: "BOE-A-2024-13994 sentencia 81/2024 despido discriminación",
    authority: "Tribunal Constitucional",
    title: /Sentencia 81\/2024/i,
  },
  {
    id: "historica",
    question: "¿Qué decía el artículo 34 del Estatuto de los Trabajadores a 01/01/2020?",
    authority: "BOE",
    title: /2\/2015/,
    section: /Art[ií]culo 34\b/i,
    versionFrom: "2019-03-13",
  },
  { id: "sin-identificador", question: "BOE-A-2026-99999999 artículo 34 duración de la jornada" },
  {
    id: "fuera-de-territorio",
    question: "BOE-A-2015-11430 Estatuto Trabajadores jornada",
    territorio: "Unión Europea",
  },
  {
    id: "antes-de-vigencia",
    question: "BOE-A-2020-12215 registro retributivo RD 902/2020",
    fecha: "2020-01-01",
  },
  {
    id: "tras-derogacion",
    question: "BOE-A-1995-7730 artículo 34 Estatuto de los Trabajadores vigente",
    fecha: "2020-01-01",
  },
];

const reviewedCases: Case[] = [
  {
    id: "calendario-madrid",
    question: "Calendario laboral de Madrid 2026 Día de la Comunidad de Madrid festivos",
    authority: "Punto de Acceso General",
    release: "2026",
    place: "madrid",
    section: /^madrid · Página/,
  },
  {
    id: "calendario-navarra",
    question: "Calendario laboral de Navarra 2022 San Francisco Javier festivos",
    authority: "Punto de Acceso General",
    release: "2022",
    place: "navarra",
    section: /^navarra · Página/,
  },
  {
    id: "aepd-biometria",
    question:
      "AEPD guía diciembre 2026 tratamiento datos biométricos en sistemas de control de acceso físico",
    authority: "AEPD",
    title: /tratamientos de datos biométricos/i,
    release: "2026-12-03",
    section: /^Página/,
  },
  {
    id: "delt-parte",
    question: "MITES guía Delt@ cumplimentación Parte Accidente Trabajo PAT",
    authority: "MITES",
    title: /cumplimentación del parte de accidente/i,
    section: /^Página/,
  },
  {
    id: "sepe-edicion-2020",
    question: "SEPE guía histórica bonificaciones contratación edición 2020",
    authority: "SEPE",
    title: /bonificaciones\/reducciones/i,
    release: "2020",
    section: /^Página/,
  },
  {
    id: "dogv-correccion-material",
    question:
      "DOGV auto corrección de errores sentencia 374/2025 convenio industria azulejos pavimentos baldosas cerámicas",
    authority: "Tribunales superiores de justicia",
    place: "comunitat valenciana",
    section: /Fundamentos y parte dispositiva/,
  },
];

export async function evaluatePublic(
  root: string,
  generation: string,
  lexical: boolean,
  output?: string,
) {
  const index = indexPath(root, generation);
  const database = openIndex(root, generation);
  const before = lexical ? null : await digestFile(index);
  try {
    const inventoryHash = readMeta(database, "publicInventoryHash");
    if (!inventoryHash)
      throw new Error("No hay inventario público completo en la generación seleccionada.");
    const activeCases = database
      .prepare(
        "SELECT 1 FROM public_files WHERE json_extract(metadata,'$.reutilizacion.id') IS NOT NULL LIMIT 1",
      )
      .get()
      ? [...cases, ...reviewedCases]
      : cases;
    if (!lexical) assertComplete(database);
    const expected = activeCases.filter(({ authority }) => authority);
    const quota = lexical ? null : await getEmbeddingQuota(1, root);
    if (!lexical && !quota) throw new Error("No hay cuota de consulta para la evaluación híbrida.");
    const vectors = quota
      ? await embedTexts(
          root,
          expected.map(({ question }) => question),
          "query",
          { slot: quota.slot },
        )
      : [];
    const results = [];
    for (const test of activeCases) {
      const {
        id,
        question,
        fecha,
        territorio,
        authority,
        title,
        section,
        place,
        published,
        versionFrom,
      } = test;
      const vector = vectors[expected.indexOf(test)];
      const { evidence, mode } = await searchPublic(root, generation, question, {
        fecha,
        territorio,
        vector: vector ? async () => vector : undefined,
      });
      if (!authority) {
        const passed =
          evidence.length === 0 &&
          groundedAnswer("Respuesta sin evidencia.", evidence, true, true) === NO_ANSWER_SENTENCE;
        results.push({ id, passed, abstention: true, mode });
        continue;
      }

      const hit = evidence.find(
        (item) =>
          item.publicSource?.authority === authority &&
          (!title || title.test(item.title)) &&
          (!section || section.test(item.section)) &&
          (!place || item.country === place) &&
          (!test.release || item.release === test.release) &&
          (!versionFrom || item.publicSource.versionEffective === versionFrom) &&
          (!published || item.publicSource.published === published),
      );
      const saved =
        hit?.publicSource &&
        database.prepare("SELECT url FROM public_passages WHERE id=?").get(hit.id);
      const url = saved && httpsUrl(String(saved.url));
      const citation = hit && citedSources("Fuente consultada. [[R1]]", [hit])[0];
      const passed = Boolean(
        hit &&
        url &&
        citation?.kind === "public-document" &&
        (!section || url.hash) &&
        (!versionFrom || hit.id === evidence[0]?.id) &&
        (!fecha || !hit.release || hit.release <= fecha) &&
        (lexical || mode === "hybrid"),
      );
      results.push({
        id,
        passed,
        abstention: false,
        mode,
        evidence: evidence.length,
        locator: hit?.section,
        authority: hit?.publicSource?.authority,
        officialUrl: url?.href,
      });
    }

    if (before && (await digestFile(index)).checksum !== before.checksum)
      throw new Error("El índice cambió durante la evaluación híbrida.");
    const report = {
      generation,
      inventoryHash,
      indexSha256: before?.checksum,
      lexical,
      passed: results.filter(({ passed }) => passed).length,
      abstentions: results.filter(({ passed, abstention }) => passed && abstention).length,
      cases: results,
    };
    if (output) await writeFile(path.resolve(output), JSON.stringify(report, null, 2));
    console.log(JSON.stringify(report, null, 2));
    if (report.passed !== activeCases.length) process.exitCode = 1;
  } finally {
    database.close();
  }
}
