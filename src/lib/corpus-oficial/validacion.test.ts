import { PDFDocument } from "pdf-lib";
import { describe, expect, it } from "vitest";

import { rutaDeArchivo, verificarFormato } from "../../../scripts/corpus-oficial/archivos";
import { formatoDe, leerHtml, obtener, urlOficial } from "../../../scripts/corpus-oficial/web";

const origen = "https://www.seg-social.es/wps/portal/archivo";

describe("recopilación de documentación oficial", () => {
  it("lee enlaces reales y el contexto de la tabla de Noticias RED", () => {
    const pagina = leerHtml(
      `
      <h1>Noticias RED</h1><script>var a='<a href="/privada">';</script>
      <table><tr><td>2026/12 versión 2</td><td><a href="/descarga/es/BNR 122026_v2">(PDF, 293 KB)</a></td></tr></table>`,
      origen,
    );
    expect(pagina.enlaces).toHaveLength(1);
    expect(pagina.enlaces[0].contexto).toContain("2026/12 versión 2");
    expect(formatoDe(pagina.enlaces[0].url)).toBe("pdf");
  });

  it("limita los enlaces a dominios oficiales y conserva los parámetros de edición", () => {
    expect(urlOficial("https://boe.es.example.test/a")).toBeNull();
    expect(
      urlOficial("http://www.boe.es/buscar/act.php?id=BOE-A-2015-11430&p=20151024#x")?.href,
    ).toBe("https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430&p=20151024");
    expect(() => rutaDeArchivo(process.cwd(), "normativa/../oficiales/ejemplo.pdf")).toThrow();
  });

  it("respeta las exclusiones de rastreo del portal y de la sede del SEPE", async () => {
    await expect(obtener("https://www.sepe.es/HomeSepe/empresas.html")).rejects.toThrow(
      "robots.txt",
    );
    await expect(obtener("https://sede.sepe.gob.es/dam/jcr/ejemplo.pdf")).rejects.toThrow(
      "robots.txt",
    );
  });

  it("rechaza archivos vacíos, PDF truncados y respuestas HTML presentadas como XML", async () => {
    const pdf = await PDFDocument.create();
    pdf.addPage();
    const original = Buffer.from(await pdf.save());
    await expect(verificarFormato(original, "pdf", origen)).resolves.toBeUndefined();
    await expect(
      verificarFormato(original.subarray(0, original.length - 12), "pdf", origen),
    ).rejects.toThrow();
    await expect(verificarFormato(Buffer.alloc(0), "pdf", origen)).rejects.toThrow();
    await expect(
      verificarFormato(Buffer.from("<html><title>Error</title></html>"), "xml", origen),
    ).rejects.toThrow();
  });
});
