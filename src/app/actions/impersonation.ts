"use server";

import { findDemoPerson } from "@/features/impersonation/demo-people";
import { savedPeopleRepository } from "@/features/impersonation/saved-people";
import { getCurrentAuthContext } from "@/lib/auth/session";
import type { ActionResult } from "@/lib/local-database/dtos";
import { getWorkspaceScope } from "@/lib/workspace/service";
import type { CompanyId } from "@/types/workspace";

type SavedPeopleResult = ActionResult<string[]>;

async function withSavedPeople(
  expectedCompanyId: CompanyId,
  run: (repository: ReturnType<typeof savedPeopleRepository>) => string[] | Promise<string[]>,
): Promise<SavedPeopleResult> {
  try {
    const session = await getCurrentAuthContext();
    if (!session) {
      return { ok: false, errorCode: "SESSION_REQUIRED", message: "Vuelve a iniciar sesión." };
    }
    const { activeCompanyId } = await getWorkspaceScope(session.authContext);
    if (!activeCompanyId || activeCompanyId !== expectedCompanyId) {
      return {
        ok: false,
        errorCode: "WORKSPACE_CHANGED",
        message: "La empresa activa ha cambiado. Vuelve a cargar la lista.",
      };
    }
    return {
      ok: true,
      data: await run(savedPeopleRepository(activeCompanyId, session.authContext)),
    };
  } catch {
    return {
      ok: false,
      errorCode: "SAVED_PEOPLE_FAILED",
      message: "No se pudo actualizar la lista. Inténtalo de nuevo.",
    };
  }
}

export async function listSavedImpersonationsAction(
  expectedCompanyId: CompanyId,
): Promise<SavedPeopleResult> {
  return withSavedPeople(expectedCompanyId, (repository) => repository.list());
}

export async function changeSavedImpersonationsAction(
  expectedCompanyId: CompanyId,
  operation: "save" | "remove",
  personId: string,
): Promise<SavedPeopleResult> {
  return withSavedPeople(expectedCompanyId, (repository) => {
    if ((operation !== "save" && operation !== "remove") || !findDemoPerson(personId)) {
      throw new Error("La persona seleccionada no está disponible.");
    }
    return repository.change(operation, personId);
  });
}
