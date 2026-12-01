"use server";

import { requireAuthContext } from "@/lib/auth/session";
import { isMeta4AppUsersError } from "@/lib/meta4/app-users/errors";
import {
  getAppUserAccount,
  getImpersonationAuthorization,
  getUserMaintenanceRecord,
  listAppUserIdentities,
} from "@/lib/meta4/app-users/service";
import type {
  AppUserAccountView,
  AppUsersListView,
  ImpersonationAuthorizationView,
  UserMaintenanceView,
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

export async function getAppUserAccountAction(appUserId: string): Promise<AppUserAccountView> {
  const authSession = await requireAuthContext();
  try {
    return { available: true, data: await getAppUserAccount(authSession, appUserId) };
  } catch (error) {
    return { available: false, message: resolveMessage(error) };
  }
}

export async function getUserMaintenanceAction(appUserId: string): Promise<UserMaintenanceView> {
  const authSession = await requireAuthContext();
  try {
    return { available: true, data: await getUserMaintenanceRecord(authSession, appUserId) };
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
