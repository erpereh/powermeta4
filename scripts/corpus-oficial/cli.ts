import {
  appendFileSync,
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import { cp, mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { parseArgs } from "node:util";

import { guardar, rutaDeArchivo, sha256, verificarArchivo } from "./archivos";
import { descubrir, filtrosFuente, fuentesDescubrimiento } from "./descubrir";
import { condicionesPorOrganismo } from "./fuentes";
import type { Archivo, Candidato, Documento, Revision } from "./modelo";
import { enParalelo, slug } from "./web";

const raiz = path.resolve("manuales");
const estado = path.resolve("data", "corpus-documental-oficial");
const spool = path.join(estado, "temporales");
const archivos = path.join(estado, "archivos.ndjson");
const candidatos = path.join(estado, "candidatos.ndjson");
const revisiones = path.join(estado, "revisiones.ndjson");
const fallos = path.join(estado, "fallos.ndjson");
const equivalencias = path.join(estado, "equivalencias.ndjson");
const salidas = ["normativa", "organismos", "convenios", "jurisprudencia"] as const;

type Descarga = { candidato: Candidato; archivo: Archivo };
type Fallo = { candidato: Candidato; motivo: string; fecha: string };
type CopiaLocal = { candidato: Candidato; ruta: string; urlFinal: string };
type Equivalencia = { candidato: Candidato; claveDocumento: string; motivo: string };
type Lote = {
  candidatos: Candidato[];
  revisiones?: Revision[];
  copiasLocales?: CopiaLocal[];
  equivalencias?: Equivalencia[];
  pendientesManuales?: Omit<Fallo, "fecha">[];
};

function leerRegistros<T>(fichero: string): T[] {
  if (!existsSync(fichero)) return [];
  const contenido = readFileSync(fichero, "utf8");
  const lineas = contenido.split(/\r?\n/u);
  const ultima = lineas.pop() ?? "";
  if (ultima) {
    console.warn(`Se omite el último registro incompleto de ${path.basename(fichero)}.`);
    writeFileSync(fichero, lineas.length ? `${lineas.join("\n")}\n` : "");
  }
  return lineas.filter(Boolean).map((linea) => JSON.parse(linea) as T);
}

function registrar(fichero: string, valor: unknown) {
  appendFileSync(fichero, `${JSON.stringify(valor)}\n`, "utf8");
}

function json(fichero: string, valor: unknown) {
  const provisional = `${fichero}.${process.pid}.tmp`;
  writeFileSync(provisional, `${JSON.stringify(valor, null, 2)}\n`, "utf8");
  renameSync(provisional, fichero);
}

const clave = (c: Candidato) =>
  [c.documento.clave, c.formato, c.representacion, c.url].join("\u0000");
const perfil = (c: Candidato) => [c.documento.clave, c.formato, c.representacion].join("\u0000");
const claveArchivo = (r: Descarga) => `${clave(r.candidato)}\u0000${r.archivo.sha256}`;

const enlaceCandidato = (c: Candidato) =>
  [c.documento.organismo, c.formato, c.representacion, c.url].join("\u0000");

function claveDeDocumento(documento: Documento) {
  const codigo = documento.identificador;
  if (!codigo || !/^BNR-\d{4}-\d{2}$/.test(codigo)) return documento.clave;
  const edicion = documento.edicion;
  const variante =
    !edicion || /^\d{4}$/.test(edicion)
      ? "original"
      : /^\d+$/.test(edicion)
        ? `version-${edicion}`
        : slug(edicion);
  return `${codigo}:${variante}`;
}

function cuantas<T>(lista: Iterable<T>, claveDe: (item: T) => string) {
  const recuentos = new Map<string, number>();
  for (const item of lista) {
    const grupo = claveDe(item);
    recuentos.set(grupo, (recuentos.get(grupo) ?? 0) + 1);
  }
  return Object.fromEntries([...recuentos].sort(([a], [b]) => a.localeCompare(b, "es")));
}

function instruccionesPendiente(candidato: Candidato, motivo: string): string[] {
  const { documento, formato } = candidato;
  if (documento.organismo === "SEPE") {
    if (formato === "html")
      return [
        "Abre el enlace de la publicación y muestra todos los apartados del documento.",
        "Pulsa «Crear PDF» cuando aparezca y selecciona «Guardar como PDF» en el diálogo de impresión.",
      ];
    return [
      "Abre la ficha de procedencia en el navegador y despliega el apartado del documento y su idioma.",
      "Pulsa el enlace de descarga indicado. Si se abre el visor PDF, usa su botón de descarga para conservar el original.",
    ];
  }
  if (documento.subcategoria === "notas-tecnicas")
    return [
      "Abre la ficha del INSST y pulsa «Descargar PDF».",
      "Si vuelve a la ficha sin entregar el PDF, el enlace sigue sin servir el original.",
    ];
  if (/HTTP 404|CERT|SIGNATURE/.test(motivo))
    return [
      "Comprueba si la ficha de procedencia publica un enlace HTTPS válido a esa misma edición.",
      "Si el enlace sigue retirado o falla la validación del certificado, no hay una descarga manual verificada.",
    ];
  return [
    "Abre la ficha original y descarga la edición y el formato indicados si el portal los ofrece.",
  ];
}

function resultados() {
  const registros = [
    ...new Map(leerRegistros<Descarga>(archivos).map((r) => [claveArchivo(r), r])).values(),
  ];
  const documentosActuales = new Map<string, Documento>();
  const documentoPorCandidato = new Map<string, Documento>();
  const porEnlace = new Map<string, Documento>();
  const procedencias = new Map<string, Set<string>>();
  for (const candidato of leerRegistros<Candidato>(candidatos)) {
    documentosActuales.set(candidato.documento.clave, candidato.documento);
    if (candidato.actualizarMetadatos)
      documentoPorCandidato.set(clave(candidato), candidato.documento);
    porEnlace.set(enlaceCandidato(candidato), candidato.documento);
    const archivo = clave(candidato);
    const origenes = procedencias.get(archivo) ?? new Set<string>();
    origenes.add(candidato.origen);
    procedencias.set(archivo, origenes);
  }
  const vigentes = registros.filter(({ archivo }) => existsSync(rutaDeArchivo(raiz, archivo.ruta)));
  const fisicos = new Map(vigentes.map(({ archivo }) => [archivo.sha256, archivo]));
  const ultimas = new Map(vigentes.map((r) => [perfil(r.candidato), r.archivo.sha256]));
  const grupos = new Map<string, { documento: Documento; archivos: Archivo[] }>();
  const formatosVistos = new Set<string>();
  for (const registro of vigentes) {
    const archivo = registro.archivo;
    const historica = ultimas.get(perfil(registro.candidato)) !== archivo.sha256;
    const d = historica
      ? registro.candidato.documento
      : (documentoPorCandidato.get(clave(registro.candidato)) ??
        porEnlace.get(enlaceCandidato(registro.candidato)) ??
        documentosActuales.get(registro.candidato.documento.clave) ??
        registro.candidato.documento);
    const canon = claveDeDocumento(d);
    const llave = historica ? `${canon}:historial:${archivo.sha256}` : canon;
    const grupo = grupos.get(llave) ?? {
      documento: historica
        ? {
            ...d,
            clave: llave,
            edicion: d.edicion ?? archivo.descarga.slice(0, 10),
            nota: [
              d.nota,
              "Copia histórica del formato que el portal servía en la fecha de descarga.",
            ]
              .filter(Boolean)
              .join(" "),
          }
        : { ...d, clave: llave },
      archivos: [],
    };
    const llaveFormato = [
      llave,
      archivo.formato,
      archivo.representacion,
      archivo.url,
      archivo.origen,
      archivo.sha256,
    ].join("\u0000");
    if (!formatosVistos.has(llaveFormato))
      grupo.archivos.push({
        ...archivo,
        origenes: [
          ...(procedencias.get(clave(registro.candidato)) ?? new Set([archivo.origen])),
        ].sort(),
      });
    formatosVistos.add(llaveFormato);
    grupos.set(llave, grupo);
  }
  const documentos = [...grupos.values()].sort(
    (a, b) =>
      a.documento.carpeta.localeCompare(b.documento.carpeta, "es") ||
      a.documento.titulo.localeCompare(b.documento.titulo, "es"),
  );
  return { documentos, fisicos, registros: vigentes };
}

function publicar() {
  const { documentos, fisicos, registros } = resultados();
  const exito = new Set(registros.map((r) => clave(r.candidato)));
  const perfiles = new Set(registros.map((r) => perfil(r.candidato)));
  const enlaces = new Set(registros.map((r) => enlaceCandidato(r.candidato)));
  const documentosPorClave = new Map(documentos.map((grupo) => [grupo.documento.clave, grupo]));
  const publicados = [
    ...new Map(
      leerRegistros<Equivalencia>(equivalencias).map((e) => [clave(e.candidato), e]),
    ).values(),
  ].flatMap((e) => {
    const grupo = documentosPorClave.get(e.claveDocumento);
    if (!grupo) return [];
    return [{ ...e, archivos: grupo.archivos }];
  });
  const equivalentes = new Set(publicados.map((e) => clave(e.candidato)));
  const resuelto = (c: Candidato) =>
    exito.has(clave(c)) ||
    equivalentes.has(clave(c)) ||
    enlaces.has(enlaceCandidato(c)) ||
    (c.documento.organismo === "BOE" &&
      c.documento.tipo === "norma" &&
      c.representacion === "publicacion-oficial" &&
      perfiles.has(perfil(c)));
  const encontrados = new Map(leerRegistros<Candidato>(candidatos).map((c) => [clave(c), c]));
  const errores = [
    ...new Map(leerRegistros<Fallo>(fallos).map((f) => [clave(f.candidato), f])).values(),
  ].filter((f) => !resuelto(f.candidato));
  const pendientes = errores.filter((f) => encontrados.has(clave(f.candidato)));
  const fuentes = [
    ...new Map(
      leerRegistros<Revision>(revisiones)
        .filter((r) => /^https?:\/\//i.test(r.url))
        .map((r) => [`${r.fuente}\u0000${r.url}`, r]),
    ).values(),
  ].sort((a, b) => a.fuente.localeCompare(b.fuente, "es") || a.url.localeCompare(b.url));
  const totales = {
    documentos: documentos.length,
    archivos: fisicos.size,
    bytes: [...fisicos.values()].reduce((suma, a) => suma + a.bytes, 0),
    duplicadosEvitados: registros.filter((r) => r.archivo.duplicado).length,
    formatos: cuantas(fisicos.values(), (a) => a.formato),
    porOrganismo: cuantas(documentos, ({ documento }) => documento.organismo),
    porCategoria: cuantas(documentos, ({ documento }) => documento.categoria),
    porSubcategoria: cuantas(documentos, ({ documento }) => documento.subcategoria),
    porVigencia: cuantas(documentos, ({ documento }) => documento.vigencia ?? "por verificar"),
    descargasConIncidencia: pendientes.length,
    descargasPendientes: [...encontrados.values()].filter((c) => !resuelto(c)).length,
    formatosAlternativos: registros.filter((r) => r.archivo.formatoSolicitado).length,
    paginasRevisadas: fuentes.filter((f) => f.estado === "revisada").length,
    paginasConIncidencia: fuentes.filter((f) => f.estado === "incidencia").length,
  };
  const generado = new Date().toISOString();
  json(path.join(raiz, "inventario-oficial.json"), {
    version: 1,
    generado,
    totales,
    documentos: documentos.map(({ documento, archivos }) => ({
      identificador: null,
      edicion: null,
      ambito: null,
      publicacion: null,
      actualizacion: null,
      entradaEnVigor: null,
      vigencia: "por verificar",
      vigenciaComprobada: null,
      condiciones: condicionesPorOrganismo[documento.organismo] ?? null,
      ...documento,
      archivos,
    })),
  });
  json(path.join(raiz, "cobertura-oficial.json"), {
    version: 1,
    generado,
    totales,
    fuentes,
    incidenciasDeDescarga: pendientes.map(({ candidato, ...incidencia }) => ({
      ...incidencia,
      candidato,
      destino: `manuales/${candidato.documento.carpeta}/`,
      instrucciones: instruccionesPendiente(candidato, incidencia.motivo),
    })),
    intentosDeAmpliacionSinArchivo: errores.filter((f) => !encontrados.has(clave(f.candidato))),
    incidenciasCubiertasPorPublicacionOficial: publicados,
    edicionesConFormatoAlternativo: registros
      .filter((r) => r.archivo.formatoSolicitado)
      .map(({ candidato, archivo }) => ({
        titulo: candidato.documento.titulo,
        urlFormatoOriginal: candidato.url,
        ...archivo,
      })),
    coberturaNoticiasRED: fuentes.filter((f) => f.fuente === "Noticias RED"),
  });
  console.log(JSON.stringify(totales, null, 2));
}

async function prepararPeopleNet() {
  const entrada = path.resolve("data", "entrada-peoplenet");
  const provisional = `${entrada}.${process.pid}.tmp`;
  await mkdir(provisional, { recursive: false });
  try {
    await cp(path.join(raiz, "oficiales"), path.join(provisional, "oficiales"), {
      recursive: true,
      errorOnExist: true,
    });
    await cp(path.join(raiz, "README.md"), path.join(provisional, "README.md"), {
      errorOnExist: true,
    });
    if (existsSync(entrada))
      throw new Error(
        `Ya existe ${entrada}. Usa la copia existente o retírala antes de preparar otra.`,
      );
    renameSync(provisional, entrada);
  } finally {
    await rm(provisional, { recursive: true, force: true });
  }
  console.log(entrada);
}

async function descargar(fuente: string | undefined, actualizar: boolean, lote?: Lote) {
  const anteriores = leerRegistros<Descarga>(archivos);
  const intentos = new Map(leerRegistros<Fallo>(fallos).map((f) => [clave(f.candidato), f.motivo]));
  const completas = new Map<string, Descarga>();
  const huellas = new Map<string, Archivo>();
  for (const registro of anteriores) {
    const archivo = registro.archivo;
    const local = rutaDeArchivo(raiz, archivo.ruta);
    if (!existsSync(local) || lstatSync(local).size !== archivo.bytes) continue;
    completas.set(clave(registro.candidato), registro);
    if (!huellas.has(archivo.sha256)) huellas.set(archivo.sha256, archivo);
  }
  const copias = new Map(lote?.copiasLocales?.map((c) => [clave(c.candidato), c]));
  const pedidos = [
    ...new Map(
      (lote
        ? [...lote.candidatos, ...[...copias.values()].map((c) => c.candidato)]
        : leerRegistros<Candidato>(candidatos)
      ).map((c) => [clave(c), c]),
    ).values(),
  ];
  const filtros = filtrosFuente(fuente);
  const clavesDocumentos = new Set(
    [...completas.values()].map(({ candidato }) => claveDeDocumento(candidato.documento)),
  );
  const equivalentes = new Set(
    leerRegistros<Equivalencia>(equivalencias)
      .filter((e) => clavesDocumentos.has(e.claveDocumento))
      .map((e) => clave(e.candidato)),
  );
  if (lote)
    for (const pedido of pedidos) {
      const completo = completas.get(clave(pedido));
      if (completo && JSON.stringify(completo.candidato) !== JSON.stringify(pedido))
        registrar(candidatos, { ...pedido, actualizarMetadatos: true } satisfies Candidato);
    }
  const pendientes = pedidos.filter(
    (c) =>
      (actualizar || (!completas.has(clave(c)) && !equivalentes.has(clave(c)))) &&
      (!filtros.length ||
        filtros.some((f) =>
          slug(`${c.documento.organismo} ${c.documento.subcategoria}`).includes(f),
        )),
  );
  let procesados = 0;
  await enParalelo(pendientes, 12, async (candidato) => {
    try {
      const priorizarWeb =
        candidato.documento.subcategoria === "notas-tecnicas" &&
        intentos.get(clave(candidato)) === "Error: Cabecera o final PDF no válidos";
      const archivo = await guardar(
        candidato,
        raiz,
        spool,
        huellas,
        priorizarWeb,
        copias.get(clave(candidato)),
      );
      if (lote) registrar(candidatos, candidato);
      const ultimo = completas.get(clave(candidato));
      if (!ultimo || ultimo.archivo.sha256 !== archivo.sha256)
        registrar(archivos, { candidato, archivo } satisfies Descarga);
    } catch (error) {
      registrar(fallos, {
        candidato,
        motivo: String(error),
        fecha: new Date().toISOString(),
      } satisfies Fallo);
    } finally {
      procesados++;
      if (procesados % 50 === 0)
        console.log(`Descargas procesadas ${procesados}/${pendientes.length}`);
    }
  });
}

async function verificar(soloPublicados: boolean) {
  const inventario = JSON.parse(
    readFileSync(path.join(raiz, "inventario-oficial.json"), "utf8"),
  ) as {
    totales: { archivos: number; bytes: number };
    documentos: { archivos: Archivo[] }[];
  };
  const porRuta = new Map(
    inventario.documentos.flatMap((d) => d.archivos.map((a) => [a.ruta, a] as const)),
  );
  const sumarBytes = (lista: readonly Archivo[]) => lista.reduce((total, a) => total + a.bytes, 0);
  const originales = [...porRuta.values()];
  if (
    originales.length !== inventario.totales.archivos ||
    sumarBytes(originales) !== inventario.totales.bytes
  )
    throw new Error("Los totales no coinciden con las rutas del inventario oficial.");

  let seleccion = originales;
  if (soloPublicados) {
    const publicacion = JSON.parse(
      readFileSync(path.join(raiz, "publicacion-github.json"), "utf8"),
    ) as {
      archivosPublicados: number;
      bytesPublicados: number;
      exclusiones: { rutas: string[] }[];
    };
    const excluidas = new Set(publicacion.exclusiones.flatMap((grupo) => grupo.rutas));
    if ([...excluidas].some((ruta) => !porRuta.has(ruta)))
      throw new Error("La publicación excluye rutas que no figuran en el inventario oficial.");
    seleccion = originales.filter((a) => !excluidas.has(a.ruta));
    if (
      seleccion.length !== publicacion.archivosPublicados ||
      sumarBytes(seleccion) !== publicacion.bytesPublicados
    )
      throw new Error("Los totales de GitHub no coinciden con la selección publicada.");
  }

  const errores: string[] = [];
  await enParalelo(seleccion, 6, async (archivo) => {
    try {
      await verificarArchivo(raiz, archivo);
    } catch (error) {
      errores.push(`${archivo.ruta}: ${String(error)}`);
    }
  });
  for (const nombre of salidas) {
    const directorio = path.join(raiz, nombre);
    if (!existsSync(directorio)) continue;
    for (const item of await readdir(directorio, { recursive: true, withFileTypes: true })) {
      if (item.isDirectory()) continue;
      const ruta = path
        .relative(raiz, path.join(item.parentPath, item.name))
        .split(path.sep)
        .join("/");
      if (!porRuta.has(ruta)) errores.push(`Archivo fuera del inventario: ${ruta}`);
    }
  }
  if (errores.length) throw new Error(errores.join("\n"));
  console.log(
    `Verificados SHA-256, tamaño e inventario de ${seleccion.length} originales${soloPublicados ? " publicados" : ""}.`,
  );
}

async function main() {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: {
      fuente: { type: "string" },
      actualizar: { type: "boolean" },
      lote: { type: "string" },
      publicados: { type: "boolean" },
    },
  });
  const comando = positionals[0] ?? "todo";
  if (
    !["todo", "descubrir", "descargar", "verificar", "resumen", "preparar-peoplenet"].includes(
      comando,
    ) ||
    positionals.length > 1
  )
    throw new Error("Usa todo, descubrir, descargar, verificar, resumen o preparar-peoplenet.");
  const fuente = values.fuente;
  if (values.lote && comando !== "descargar")
    throw new Error("--lote solo se utiliza con descargar.");
  if (values.publicados && comando !== "verificar")
    throw new Error("--publicados solo se utiliza con verificar.");
  if (comando === "verificar") {
    await verificar(Boolean(values.publicados));
    return;
  }
  const lote = values.lote
    ? (JSON.parse(readFileSync(values.lote, "utf8").replace(/^\uFEFF/, "")) as Lote)
    : undefined;
  if (
    ["descubrir", "todo"].includes(comando) &&
    filtrosFuente(fuente).some(
      (f) => !fuentesDescubrimiento.some((nombre) => slug(nombre).includes(f)),
    )
  )
    throw new Error(`Fuente de descubrimiento desconocida: ${fuente}`);
  mkdirSync(spool, { recursive: true });
  const bloqueo = new DatabaseSync(path.join(estado, "recolector.sqlite"), { timeout: 500 });
  try {
    bloqueo.exec("BEGIN IMMEDIATE");
    if (comando === "descubrir" || comando === "todo") {
      const catalogo = new Map(
        leerRegistros<Candidato>(candidatos).map((c) => [clave(c), sha256(JSON.stringify(c))]),
      );
      await descubrir(
        fuente,
        (c) => {
          const id = clave(c);
          const checksum = sha256(JSON.stringify(c));
          if (catalogo.get(id) === checksum) return;
          registrar(candidatos, c);
          catalogo.set(id, checksum);
        },
        (r) => registrar(revisiones, r),
      );
      console.log(`${catalogo.size} descargas identificadas.`);
    }
    if (comando === "descargar" || comando === "todo")
      await descargar(comando === "todo" ? undefined : fuente, Boolean(values.actualizar), lote);
    for (const revision of lote?.revisiones ?? []) registrar(revisiones, revision);
    for (const equivalencia of lote?.equivalencias ?? []) registrar(equivalencias, equivalencia);
    for (const pendiente of lote?.pendientesManuales ?? []) {
      registrar(candidatos, pendiente.candidato);
      registrar(fallos, { ...pendiente, fecha: new Date().toISOString() } satisfies Fallo);
    }
    if (comando === "preparar-peoplenet") await prepararPeopleNet();
    if (comando !== "preparar-peoplenet") publicar();
  } finally {
    bloqueo.close();
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
