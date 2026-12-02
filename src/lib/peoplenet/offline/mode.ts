import "server-only";

import { isDebugAuthEnabled } from "@/lib/auth/debug-config";
import { getDatabase } from "@/server/database/client";

/**
 * El espejo local sustituye a PeopleNet cuando la sesión abierta es la del
 * usuario DEBUG. No hace falta ninguna variable de entorno nueva: entrar con
 * DEBUG es lo que decide que powermeta4 trabaje contra los datos locales, y
 * un inicio de sesión Meta4 borra la sesión de DEBUG, así que nunca conviven.
 *
 * Un inicio de sesión Meta4 real sigue hablando con la base de verdad aunque
 * `POWERMETA4_DEBUG_AUTH` esté activado.
 */
const CACHE_MS = 1000;

type ModeCache = {
  __powermeta4OfflineMode?: { readonly value: boolean; readonly until: number };
  __powermeta4OfflineForced?: boolean;
  __powermeta4OfflineDisabled?: boolean;
};

const cache = globalThis as ModeCache;

const hasLiveDebugSession = (): boolean => {
  try {
    const database = getDatabase();
    const row = database
      .prepare(
        `SELECT auth_mode FROM local_browser_sessions
         WHERE revoked_at IS NULL AND expires_at > ?
         ORDER BY CASE auth_mode WHEN 'meta4' THEN 0 ELSE 1 END
         LIMIT 1`,
      )
      .get(new Date().toISOString()) as { auth_mode?: string } | undefined;
    return row?.auth_mode === "debug";
  } catch {
    return false;
  }
};

/**
 * Fuerza el espejo local en este proceso. Solo para los comprobadores y las
 * pruebas (`npm run peoplenet:offline-check`); en producción no tiene efecto.
 */
export const forcePeopleNetOffline = (value = true): void => {
  if (process.env.NODE_ENV === "production") return;
  cache.__powermeta4OfflineForced = value;
  delete cache.__powermeta4OfflineMode;
};

/**
 * Un inicio de sesión Meta4 real lee el perfil antes de guardar su sesión, así
 * que mientras dura tiene que hablar con la base de verdad aunque la sesión
 * abierta siga siendo la de DEBUG.
 */
export const withPeopleNetOnline = async <Result>(run: () => Promise<Result>): Promise<Result> => {
  cache.__powermeta4OfflineDisabled = true;
  delete cache.__powermeta4OfflineMode;
  try {
    return await run();
  } finally {
    delete cache.__powermeta4OfflineDisabled;
    delete cache.__powermeta4OfflineMode;
  }
};

/** `true` cuando las lecturas y escrituras de PeopleNet van al espejo local. */
export const isPeopleNetOffline = (): boolean => {
  if (cache.__powermeta4OfflineDisabled) return false;
  if (cache.__powermeta4OfflineForced && process.env.NODE_ENV !== "production") return true;
  if (!isDebugAuthEnabled()) return false;
  const cached = cache.__powermeta4OfflineMode;
  const currentTime = Date.now();
  if (cached && cached.until > currentTime) return cached.value;
  const value = hasLiveDebugSession();
  cache.__powermeta4OfflineMode = { value, until: currentTime + CACHE_MS };
  return value;
};

/** Olvida la decisión cacheada (tras iniciar o cerrar sesión). */
export const resetPeopleNetOfflineCache = (): void => {
  delete cache.__powermeta4OfflineMode;
};
