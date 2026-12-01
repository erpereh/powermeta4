/**
 * Modo de grabación del cambio de puesto o categoría, como el del alta
 * (`META4_HIRE_MODE`). `ensayo` es el valor por defecto: ejecuta las filas en
 * una transacción y la deshace siempre. `directo` confirma la transacción, y
 * aun así cada grabación exige confirmación expresa del usuario.
 *
 * La grabación definitiva la aprobó el usuario el 2026-11-30 para probar el
 * cambio con datos que se mantengan; la base es la prenómina de PRE, que se
 * recopia de producción cada día.
 */
import type { JobChangeMode } from "./types";

export const jobChangeMode = (env: NodeJS.ProcessEnv = process.env): JobChangeMode =>
  env.META4_JOB_CHANGE_MODE?.trim().toLowerCase() === "directo" ? "directo" : "ensayo";
