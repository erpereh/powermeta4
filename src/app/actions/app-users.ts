"use server";

import { requireAuthContext } from "@/lib/auth/session";
import { isMeta4AppUsersError } from "@/lib/meta4/app-users/errors";
import { parseAppUserUpdate } from "@/lib/meta4/app-users/editable";
import { parseImpersonationSubmission } from "@/lib/meta4/app-users/impersonation";
import {
  getImpersonationEditor,
  runImpersonationUpdate,
} from "@/lib/meta4/app-users/impersonation-service";
import {
  getUserMaintenanceEditor,
  runUserMaintenanceUpdate,
  type UserMaintenanceUpdateInput,
} from "@/lib/meta4/app-users/maintenance-service";
import {
  getAppUserEditor,
  getImpersonationAuthorization,
  runAppUserUpdate,
  listAppUserIdentities,
} from "@/lib/meta4/app-users/service";
import type {
  AppUserEditorView,
  ImpersonationEditorView,
  ImpersonationWriteResult,
  UserMaintenanceEditorView,
  UserMaintenanceWriteResult,
  AppUserWriteResult,
  AppUsersListView,
  ImpersonationAuthorizationView,
} from "@/lib/meta4/app-users/types";
import { SessionExpiredError } from "@/lib/meta4/authenticated-soap-client";
import { isMeta4ProfileError } from "@/lib/meta4/profile-errors";

const GENERIC_MESSAGE = "No se han podido cargar los usuarios de aplicación desde PeopleNet.";

const resolveMessage = (error: unknown): string => {
  if (isMeta4AppUsersError(error)) return error.message;
  if (isMeta4ProfileError(error)) return error.message;
  if (error instanceof SessionExpiredError) return error.message;
  return GENERIC_MESSAGE;
};

/** Cuentas de la sociedad activa. La sociedad la resuelve el servidor. */
export async function listAppUsersAction(): Promise<AppUsersListView> {
  const authSession = await requireAuthContext();
  try {
    const { users } = await listAppUserIdentities(authSession);
    return { available: true, data: users };
  } catch (error) {
    return { available: false, message: resolveMessage(error) };
  }
}

/**
 * Lo que PeopleNet guarda sobre la suplantación del usuario conectado. No
 * recibe nada del navegador: la cuenta y la sociedad salen de la sesión.
 */
export async function getImpersonationAuthorizationAction(): Promise<ImpersonationAuthorizationView> {
  const authSession = await requireAuthContext();
  try {
    return { available: true, data: await getImpersonationAuthorization(authSession) };
  } catch (error) {
    return { available: false, message: resolveMessage(error) };
  }
}

/** Ficha editable de la cuenta, con sus catálogos y el modo de grabación. */
export async function getAppUserEditorAction(appUserId: string): Promise<AppUserEditorView> {
  const authSession = await requireAuthContext();
  try {
    return { available: true, data: await getAppUserEditor(authSession, appUserId) };
  } catch (error) {
    return { available: false, message: resolveMessage(error) };
  }
}

/** Ensaya el cambio en PeopleNet: la transacción se deshace siempre. */
export async function rehearseAppUserAction(input: unknown): Promise<AppUserWriteResult> {
  const parsed = parseAppUserUpdate(input);
  if (!parsed.ok) return { ok: false, message: parsed.message };
  const authSession = await requireAuthContext();
  return runAppUserUpdate(authSession, parsed.value);
}

/**
 * Graba el cambio en PeopleNet. Solo está disponible con
 * `META4_APP_USER_MODE=directo`; en cualquier otro caso devuelve el aviso.
 */
export async function saveAppUserAction(input: unknown): Promise<AppUserWriteResult> {
  const parsed = parseAppUserUpdate(input);
  if (!parsed.ok) return { ok: false, message: parsed.message };
  const authSession = await requireAuthContext();
  return runAppUserUpdate(authSession, parsed.value, { commit: true });
}

/** Ficha editable de «Mantenimiento de usuarios», con sus catálogos. */
export async function getUserMaintenanceEditorAction(
  appUserId: string,
): Promise<UserMaintenanceEditorView> {
  const authSession = await requireAuthContext();
  try {
    return { available: true, data: await getUserMaintenanceEditor(authSession, appUserId) };
  } catch (error) {
    return { available: false, message: resolveMessage(error) };
  }
}

/** Lo que llega del navegador: la cuenta, los accesos y los alias. */
const parseMaintenance = (input: unknown): UserMaintenanceUpdateInput | null => {
  const parsed = parseAppUserUpdate(input);
  if (!parsed.ok) return null;
  const record = typeof input === "object" && input !== null ? { ...input } : {};
  return {
    appUserId: parsed.value.appUserId,
    values: parsed.value.values,
    accesses: "accesses" in record ? record.accesses : [],
    aliases: "aliases" in record ? record.aliases : [],
  };
};

/** Ensaya la pantalla completa: la transacción se deshace siempre. */
export async function rehearseUserMaintenanceAction(
  input: unknown,
): Promise<UserMaintenanceWriteResult> {
  const parsed = parseMaintenance(input);
  if (!parsed) return { ok: false, message: "Los datos del cambio no son válidos." };
  const authSession = await requireAuthContext();
  return runUserMaintenanceUpdate(authSession, parsed);
}

/** Graba la pantalla completa. Solo con `META4_APP_USER_MODE=directo`. */
export async function saveUserMaintenanceAction(
  input: unknown,
): Promise<UserMaintenanceWriteResult> {
  const parsed = parseMaintenance(input);
  if (!parsed) return { ok: false, message: "Los datos del cambio no son válidos." };
  const authSession = await requireAuthContext();
  return runUserMaintenanceUpdate(authSession, parsed, { commit: true });
}

/** Lo que PeopleNet guarda sobre la suplantación, en forma editable. */
export async function getImpersonationEditorAction(): Promise<ImpersonationEditorView> {
  const authSession = await requireAuthContext();
  try {
    return { available: true, data: await getImpersonationEditor(authSession) };
  } catch (error) {
    return { available: false, message: resolveMessage(error) };
  }
}

/** Ensaya las tres tablas de la suplantación: la transacción se deshace siempre. */
export async function rehearseImpersonationAction(
  input: unknown,
): Promise<ImpersonationWriteResult> {
  const authSession = await requireAuthContext();
  return runImpersonationUpdate(authSession, parseImpersonationSubmission(input));
}

/** Graba la suplantación. Solo con `META4_APP_USER_MODE=directo`. */
export async function saveImpersonationAction(input: unknown): Promise<ImpersonationWriteResult> {
  const authSession = await requireAuthContext();
  return runImpersonationUpdate(authSession, parseImpersonationSubmission(input), {
    commit: true,
  });
}
