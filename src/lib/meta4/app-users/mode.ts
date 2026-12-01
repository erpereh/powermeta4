/**
 * Modo de grabación de «Usuarios de aplicación», como el del alta
 * (`META4_HIRE_MODE`) y el del cambio de puesto (`META4_JOB_CHANGE_MODE`).
 *
 * `ensayo` es el valor por defecto: ejecuta el `UPDATE` dentro de una
 * transacción y la deshace siempre. `directo` confirma la transacción, y aun
 * así cada grabación exige confirmación expresa del usuario.
 *
 * La edición la aprobó el usuario el 2026-12-01. `M4RSC_APPUSER` no tiene tabla
 * de auditoría en esta base, así que lo único que queda del cambio es
 * `ID_SECUSER`, `ID_APPROLE` y `DT_LAST_UPDATE` de la propia fila.
 */
export type AppUserWriteMode = "ensayo" | "directo";

export const appUserWriteMode = (env: NodeJS.ProcessEnv = process.env): AppUserWriteMode =>
  env.META4_APP_USER_MODE?.trim().toLowerCase() === "directo" ? "directo" : "ensayo";
