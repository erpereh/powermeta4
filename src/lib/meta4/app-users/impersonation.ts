/**
 * Suplantación de usuarios, como la escribe PeopleNet. Son tres tablas y tres
 * nodos distintos:
 *
 * - `SRTC_MT_USERS_TO_IMPERSONATE` → `M4RSC_USERS_TO_IMPERSONATE`: la clave son
 *   las dos columnas (`ID_USER`, `ID_IMPERSONATE_USER`), así que una fila solo
 *   se da de alta o de baja; no hay nada que actualizar. La pantalla de Meta4
 *   elige los usuarios de una lista con `MULTISELECTION` y `VALIDATE`.
 * - `SSC_DEBUG_USERS` → `M4RSC_DEBUG_USERS`: la clave es `ID_USER` y
 *   `ID_DEBUG_USER` es obligatorio, así que cada usuario tiene **un** usuario
 *   de depuración: alta, cambio o baja.
 * - `SSC_USER_IMPERSONATION` → `M4RSC_USER_IMPERS`: la clave es
 *   `ID_DEBUG_USER`, con `ID_IMPERS_USER` obligatorio y `REASON` opcional. Es
 *   la identidad en curso (`NEW_IMPERSONATION`).
 *
 * Todo esto es seguridad: una fila en `M4RSC_USERS_TO_IMPERSONATE` autoriza a
 * un usuario a actuar como otro. El plan solo trabaja con las filas del
 * usuario conectado y con cuentas de la sociedad activa.
 */

export type ImpersonationIdentityRow = {
  readonly debugUser: string;
  readonly impersonatedUser: string;
  readonly reason: string | null;
};

export type ImpersonationTargetOperation =
  | { readonly kind: "insert"; readonly appUserId: string }
  | { readonly kind: "delete"; readonly appUserId: string };

export type ImpersonationDebugOperation =
  | { readonly kind: "insert"; readonly debugUser: string }
  | { readonly kind: "update"; readonly debugUser: string }
  | { readonly kind: "delete" };

export type ImpersonationIdentityOperation =
  | { readonly kind: "insert"; readonly row: ImpersonationIdentityRow }
  | { readonly kind: "update"; readonly row: ImpersonationIdentityRow }
  | { readonly kind: "delete"; readonly debugUser: string };

export type ImpersonationPlan = {
  readonly targets: readonly ImpersonationTargetOperation[];
  readonly debugUser: readonly ImpersonationDebugOperation[];
  readonly identities: readonly ImpersonationIdentityOperation[];
  readonly errors: readonly string[];
};

export type ImpersonationCurrentState = {
  readonly targets: readonly string[];
  readonly debugUser: string | null;
  readonly identities: readonly ImpersonationIdentityRow[];
};

export type ImpersonationSubmission = {
  readonly targets: readonly string[];
  readonly debugUser: string;
  readonly identities: readonly ImpersonationIdentityRow[];
};

const APP_USER_ID = /^[A-Za-z0-9ÁÉÍÓÚÑÜáéíóúñü._@-]{1,30}$/;
const REASON_MAX_LENGTH = 255;

/**
 * Plan de las tres tablas. `accounts` son las cuentas de la sociedad activa:
 * ninguna fila puede apuntar a una cuenta de fuera.
 */
export const planImpersonation = (
  current: ImpersonationCurrentState,
  submitted: ImpersonationSubmission,
  accounts?: readonly string[],
): ImpersonationPlan => {
  const errors: string[] = [];
  const known = (appUserId: string): boolean => !accounts || accounts.includes(appUserId);

  const targets: ImpersonationTargetOperation[] = [];
  const seen = new Set<string>();
  for (const raw of submitted.targets) {
    const appUserId = raw.trim();
    if (!APP_USER_ID.test(appUserId)) {
      errors.push("Cada usuario suplantado necesita un identificador de cuenta válido.");
      continue;
    }
    if (seen.has(appUserId)) {
      errors.push(`El usuario ${appUserId} está repetido.`);
      continue;
    }
    if (!known(appUserId)) {
      errors.push(`La cuenta ${appUserId} no pertenece a la sociedad activa.`);
      continue;
    }
    seen.add(appUserId);
    if (!current.targets.includes(appUserId)) targets.push({ kind: "insert", appUserId });
  }
  for (const appUserId of current.targets) {
    if (!seen.has(appUserId)) targets.push({ kind: "delete", appUserId });
  }

  const debugUser: ImpersonationDebugOperation[] = [];
  const nextDebugUser = submitted.debugUser.trim();
  if (nextDebugUser === "") {
    if (current.debugUser !== null) debugUser.push({ kind: "delete" });
  } else if (!APP_USER_ID.test(nextDebugUser)) {
    errors.push("El usuario de depuración necesita un identificador de cuenta válido.");
  } else if (!known(nextDebugUser)) {
    errors.push(`La cuenta ${nextDebugUser} no pertenece a la sociedad activa.`);
  } else if (current.debugUser === null) {
    debugUser.push({ kind: "insert", debugUser: nextDebugUser });
  } else if (current.debugUser !== nextDebugUser) {
    debugUser.push({ kind: "update", debugUser: nextDebugUser });
  }

  const identities: ImpersonationIdentityOperation[] = [];
  const byDebugUser = new Map(current.identities.map((row) => [row.debugUser, row]));
  const keptIdentities = new Set<string>();
  for (const raw of submitted.identities) {
    const owner = raw.debugUser.trim();
    const impersonated = raw.impersonatedUser.trim();
    const reason = raw.reason === null ? null : raw.reason.trim() || null;
    if (!APP_USER_ID.test(owner) || !APP_USER_ID.test(impersonated)) {
      errors.push("La identidad en curso necesita un usuario de depuración y una cuenta válidos.");
      continue;
    }
    if (keptIdentities.has(owner)) {
      errors.push(`El usuario de depuración ${owner} está repetido.`);
      continue;
    }
    if (!known(impersonated)) {
      errors.push(`La cuenta ${impersonated} no pertenece a la sociedad activa.`);
      continue;
    }
    // Meta4 solo deja suplantar a quien está autorizado en la otra tabla.
    if (!seen.has(impersonated)) {
      errors.push(`La cuenta ${impersonated} no está entre los usuarios suplantados autorizados.`);
      continue;
    }
    if (reason !== null && reason.length > REASON_MAX_LENGTH) {
      errors.push(`El motivo admite ${REASON_MAX_LENGTH} caracteres.`);
      continue;
    }
    keptIdentities.add(owner);
    const row: ImpersonationIdentityRow = {
      debugUser: owner,
      impersonatedUser: impersonated,
      reason,
    };
    const existing = byDebugUser.get(owner);
    if (!existing) {
      identities.push({ kind: "insert", row });
      continue;
    }
    if (existing.impersonatedUser !== impersonated || existing.reason !== reason) {
      identities.push({ kind: "update", row });
    }
  }
  for (const row of current.identities) {
    if (!keptIdentities.has(row.debugUser)) {
      identities.push({ kind: "delete", debugUser: row.debugUser });
    }
  }

  return { targets, debugUser, identities, errors };
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const textOf = (value: unknown): string => (typeof value === "string" ? value : "");

/** Lo que llega del navegador, con la forma ya comprobada. */
export const parseImpersonationSubmission = (input: unknown): ImpersonationSubmission => {
  const record = isRecord(input) ? input : {};
  const targets = Array.isArray(record.targets)
    ? record.targets.flatMap((item) => (typeof item === "string" ? [item.trim()] : []))
    : [];
  const identities = Array.isArray(record.identities)
    ? record.identities.flatMap((item) => {
        if (!isRecord(item)) return [];
        const reason = textOf(item.reason).trim();
        return [
          {
            debugUser: textOf(item.debugUser).trim(),
            impersonatedUser: textOf(item.impersonatedUser).trim(),
            reason: reason === "" ? null : reason,
          },
        ];
      })
    : [];
  return { targets, debugUser: textOf(record.debugUser).trim(), identities };
};
