import { createReadStream, createWriteStream } from "node:fs";
import { mkdir, mkdtemp, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";

import { z } from "zod";

import { importKnowledge } from "../src/lib/knowledge/manuals/bundle";
import { digestFile, knowledgeRoot, SHA256 } from "../src/lib/knowledge/manuals/config";

const DEFAULT_PART_BYTES = 96 * 1024 ** 2;
const MAX_PARTS = 64;
const MANIFEST = "manifest.json";
const DEFAULT_DIRECTORY = "data/rag-publico";
const digest = { bytes: z.number().int().positive(), checksum: z.string().regex(SHA256) };
const manifestSchema = z.strictObject({
  version: z.literal(1),
  archive: z.strictObject(digest),
  parts: z.array(z.strictObject(digest)).min(1).max(MAX_PARTS),
});

const partName = (index: number) => `rag-${String(index + 1).padStart(2, "0")}.part`;

async function splitArchive(archive: string, directory: string) {
  const identity = await digestFile(archive);
  const partBytes = Math.max(DEFAULT_PART_BYTES, Math.ceil(identity.bytes / MAX_PARTS));
  const parent = path.dirname(directory);
  await mkdir(parent, { recursive: true });
  const existing = await stat(directory).catch((error: NodeJS.ErrnoException) => {
    if (error.code !== "ENOENT") throw error;
  });
  if (existing) throw new Error("El destino ya existe. Usa un directorio nuevo.");
  const staging = await mkdtemp(path.join(parent, ".rag-split-"));
  try {
    const parts = [];
    for (let start = 0; start < identity.bytes; start += partBytes) {
      const file = path.join(staging, partName(parts.length));
      const end = Math.min(start + partBytes, identity.bytes) - 1;
      await pipeline(createReadStream(archive, { start, end }), createWriteStream(file));
      parts.push(await digestFile(file));
    }
    const manifest = manifestSchema.parse({ version: 1, archive: identity, parts });
    await writeFile(path.join(staging, MANIFEST), JSON.stringify(manifest, null, 2) + "\n");
    await rename(staging, directory);
    return manifest;
  } finally {
    await rm(staging, { recursive: true, force: true });
  }
}

async function installArchive(directory: string) {
  const manifest = manifestSchema.parse(
    JSON.parse(await readFile(path.join(directory, MANIFEST), "utf8")),
  );
  if (manifest.parts.reduce((sum, part) => sum + part.bytes, 0) !== manifest.archive.bytes)
    throw new Error("Los tamaños de las partes del paquete RAG no cuadran.");
  const root = knowledgeRoot();
  await mkdir(root, { recursive: true });
  const staging = await mkdtemp(path.join(root, "portable-"));
  const archive = path.join(staging, "rag.zip");
  try {
    async function* readParts() {
      for (const [index, expected] of manifest.parts.entries()) {
        const name = partName(index);
        const file = path.join(directory, name);
        const actual = await digestFile(file);
        if (actual.bytes !== expected.bytes || actual.checksum !== expected.checksum)
          throw new Error(
            `Parte RAG dañada o pendiente de Git LFS: ${name}. Ejecuta git lfs pull.`,
          );
        yield* createReadStream(file);
      }
    }
    await pipeline(Readable.from(readParts()), createWriteStream(archive, { flags: "wx" }));
    const combined = await digestFile(archive);
    if (
      combined.bytes !== manifest.archive.bytes ||
      combined.checksum !== manifest.archive.checksum
    )
      throw new Error("La huella del paquete RAG reconstruido no coincide.");
    return await importKnowledge(root, archive);
  } finally {
    await rm(staging, { recursive: true, force: true });
  }
}

async function main() {
  const [command, file, destination] = process.argv.slice(2);
  if (command === "split" && file) return splitArchive(file, destination ?? DEFAULT_DIRECTORY);
  if (command === "install" && !destination) return installArchive(file ?? DEFAULT_DIRECTORY);
  throw new Error(
    "Usa kb:portable -- install [directorio] o kb:portable -- split archivo.zip [directorio].",
  );
}

main()
  .then((result) => console.log(JSON.stringify(result, null, 2)))
  .catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : "Operación RAG portátil fallida.");
    process.exitCode = 1;
  });
