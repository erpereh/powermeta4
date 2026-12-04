import { readFileSync } from "node:fs";
import path from "node:path";
import { Worker } from "node:worker_threads";

import { DIMENSIONS, indexPath } from "./config";

export type VectorRank = { hash: string; score: number };
type Collection = "manual" | "public";

function createWorker(file: string, collection: Collection) {
  const source = readFileSync(path.join(process.cwd(), "scripts", "kb-vector-worker.cjs"), "utf8");
  const worker = new Worker(source, {
    eval: true,
    workerData: { file, dimensions: DIMENSIONS, collection },
    execArgv: [],
  });
  let sequence = 0;
  let failure: Error | null = null;
  const pending = new Map<
    number,
    { resolve: (value: VectorRank[]) => void; reject: (error: Error) => void }
  >();
  const failed = (error: Error) => {
    failure = error;
    for (const request of pending.values()) request.reject(error);
    pending.clear();
  };
  worker.on("error", failed);
  worker.on("exit", () => failed(new Error("El worker de búsqueda vectorial se cerró.")));
  worker.on("message", ({ id, ranked }: { id: number; ranked: VectorRank[] }) => {
    pending.get(id)?.resolve(ranked);
    pending.delete(id);
    if (!pending.size) worker.unref();
  });
  worker.unref();
  return {
    run(query: Float32Array, top: number, signal?: AbortSignal, allowed?: string[]) {
      if (failure) return Promise.reject(failure);
      signal?.throwIfAborted();
      return new Promise<VectorRank[]>((resolve, reject) => {
        sequence += 1;
        const id = sequence;
        const abort = () => {
          pending.delete(id);
          if (!pending.size) worker.unref();
          reject(signal?.reason);
        };
        signal?.addEventListener("abort", abort, { once: true });
        pending.set(id, {
          resolve(value) {
            signal?.removeEventListener("abort", abort);
            resolve(value);
          },
          reject(error) {
            signal?.removeEventListener("abort", abort);
            reject(error);
          },
        });
        worker.ref();
        worker.postMessage({ id, query, top, allowed });
      });
    },
    close: () => worker.terminate(),
  };
}

let loadedFile: string | undefined;
const workers = new Map<Collection, ReturnType<typeof createWorker>>();

export async function rankVectors(
  root: string,
  generation: string,
  query: Float32Array,
  top: number,
  collection: Collection,
  signal?: AbortSignal,
  allowed?: string[],
) {
  const file = indexPath(root, generation);
  if (loadedFile !== file) {
    for (const worker of workers.values()) void worker.close();
    workers.clear();
    loadedFile = file;
  }
  let worker = workers.get(collection);
  if (!worker) {
    worker = createWorker(file, collection);
    workers.set(collection, worker);
  }
  return worker.run(query, top, signal, allowed);
}
