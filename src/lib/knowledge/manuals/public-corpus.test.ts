import { describe, expect, it } from "vitest";

import { calendarPassages } from "./public-calendars";
import { extractPublicPassages } from "./public-extraction";
import { publicInventory, reuseDecision } from "./public-inventory";
import { detectPublicFilters, isPublicQuestion, taxEditionApplies } from "./public-search";

describe("documentación pública del RAG", () => {
  it("conserva los festivos textuales, el año y la página territorial del calendario", () => {
    expect(
      calendarPassages(
        [
          { label: "Página 1", anchor: "page=1", text: "NIPO: 000-00-000-0" },
          {
            label: "Página 3",
            anchor: "page=3",
            text: "Comunidad de Madrid\nMayo 2026\nL M X J V S D\n1 2 3\n2 de Mayo, Fiesta de la Comunidad de Madrid",
          },
        ],
        "2026",
      ),
    ).toEqual([
      {
        label: "madrid · Página 3",
        anchor: "page=3",
        text: "Calendario laboral 2026 · madrid\nComunidad de Madrid\n2 de Mayo, Fiesta de la Comunidad de Madrid",
      },
    ]);
    expect(isPublicQuestion("¿Qué festivos hay en Navarra en 2026?")).toBe(true);
  });
  it("respeta la fecha civil escrita por el usuario y el territorio del turno más reciente", () => {
    expect(detectPublicFilters("Texto en vigor a 12/03/2019").fecha).toBe("2019-03-12");
    expect(detectPublicFilters("Texto en vigor a 3 de marzo de 2019").fecha).toBe("2019-03-03");
    expect(detectPublicFilters("Texto en vigor a 29/02/2019").fecha).toBeNull();
    expect(detectPublicFilters("Convenio de Madrid en 2025\nY en Granada a 12-03-2019")).toEqual({
      fecha: "2019-03-12",
      territorio: "granada",
    });
    expect(isPublicQuestion("¿Qué dice el convenio de hostelería de Granada?")).toBe(true);
  });
  it("distingue las ediciones fiscales anterior y posterior a un cambio dentro del ejercicio", () => {
    const first = "Aplicable desde 1 de enero hasta 09 de septiembre de 2026";
    const second = "Aplicable a partir del 10 de septiembre de 2026";
    expect(taxEditionApplies(first, "2026", "2026-09-09")).toBe(true);
    expect(taxEditionApplies(first, "2026", "2026-09-10")).toBe(false);
    expect(taxEditionApplies(second, "2026", "2026-09-10")).toBe(true);
    expect(taxEditionApplies(second, "2026", "2025-12-31")).toBe(false);
  });
  it("preserva el artículo, los intervalos publicados y la derogación del BOE", async () => {
    const xml = `<response><data>
      <metadatos><fecha_derogacion>20220301</fecha_derogacion></metadatos>
      <texto><bloque id="a4" titulo="Artículo 4">
        <version fecha_publicacion="20190110" fecha_vigencia="20190201"><p>Redacción original.</p></version>
        <version fecha_publicacion="20200110" fecha_vigencia="20200201"><p>Redacción modificada.</p></version>
      </bloque></texto>
    </data></response>`;
    const passages = await extractPublicPassages(Buffer.from(xml), "xml");
    expect(passages).toMatchObject([
      {
        anchor: "a4",
        label: "Artículo 4",
        validFrom: "2019-02-01",
        validUntil: "2020-02-01",
        publishedVersion: "2019-01-10",
        text: "Redacción original.",
      },
      {
        anchor: "a4",
        label: "Artículo 4",
        validFrom: "2020-02-01",
        validUntil: "2022-03-01",
        publishedVersion: "2020-01-10",
        text: "Redacción modificada.",
      },
    ]);
  });

  it("conserva capítulos, celdas y el anclaje de una guía HTML", async () => {
    const html = `<main><h2 id="capitulo">Capítulo de prueba</h2>
      <table><tr><th>Concepto</th><th>Valor</th></tr><tr><td>Bonificación</td><td>Ejemplo</td></tr></table>
      <h2>Contenido relacionado</h2><p>Texto ajeno al capítulo.</p></main>`;
    expect(await extractPublicPassages(Buffer.from(html), "html")).toEqual([
      {
        anchor: "capitulo",
        label: "Capítulo de prueba",
        text: "Capítulo de prueba\nConcepto | Valor\nBonificación | Ejemplo",
      },
    ]);
  });

  it("mantiene CENDOJ y los orígenes sin revisar fuera del índice y del proveedor", () => {
    const [document] = publicInventory.shape.documentos.parse([
      {
        clave: "tribunal:prueba",
        titulo: "Resolución de prueba",
        organismo: "Tribunal Supremo",
        categoria: "laboral",
        subcategoria: "jurisprudencia",
        tipo: "sentencia",
        archivos: [
          {
            ruta: "jurisprudencia/prueba.html",
            sha256: "a".repeat(64),
            bytes: 42,
            formato: "html",
            representacion: "publicacion-oficial",
            origen: "https://www.poderjudicial.es/search/",
            url: "https://www.poderjudicial.es/search/",
            urlFinal: "https://www.poderjudicial.es/search/",
          },
        ],
      },
    ]);
    if (!document || !document.archivos[0]) throw new Error("Falta la muestra de prueba.");
    expect(reuseDecision(document, document.archivos[0])).toMatchObject({
      local: false,
      external: false,
      reason: expect.stringContaining("CENDOJ"),
    });
    expect(
      reuseDecision(
        { ...document, organismo: "otro" },
        {
          ...document.archivos[0],
          url: "https://example.com",
          urlFinal: "https://example.com",
          origen: "https://example.com",
        },
      ),
    ).toMatchObject({
      local: false,
      external: false,
      reason: expect.stringContaining("sin verificar"),
    });
    expect(
      reuseDecision(
        { ...document, organismo: "ITSS" },
        {
          ...document.archivos[0],
          url: "https://oeitss.gob.es/content/criterio.pdf",
          urlFinal: "https://oeitss.gob.es/content/criterio.pdf",
          origen: "https://oeitss.gob.es/criterios/",
        },
      ),
    ).toMatchObject({
      local: true,
      external: false,
      notice: "https://oeitss.gob.es/aviso-legal.html",
    });
    expect(detectPublicFilters("Convenio de Granada vigente a fecha de 2025-01-20")).toEqual({
      fecha: "2025-01-20",
      territorio: "granada",
    });
  });
});
