"use server";

import { findDemoPerson } from "@/features/impersonation/demo-people";
import { isImpersonationPersonId, type ImpersonationPerson } from "@/features/impersonation/person";
import { savedPeopleRepository } from "@/features/impersonation/saved-people";
import { getCurrentAuthContext } from "@/lib/auth/session";
import type { ResolvedAuthSession } from "@/lib/auth/service";
import type { ActionResult } from "@/lib/local-database/dtos";
import { filterUsers, USERS_SEARCH_MAX_LENGTH } from "@/lib/meta4/users/list-filter";
import { listMeta4Users } from "@/lib/meta4/users/service";
import { getWorkspaceScope } from "@/lib/workspace/service";
import type { CompanyId } from "@/types/workspace";

type SavedPeopleResult = ActionResult<string[]>;

/**
 * Número de personas que devuelve la búsqueda; el resto se acota escribiendo.
 * Un módulo `"use server"` solo puede exportar funciones asíncronas, así que
 * esta constante se queda dentro.
 */
const IMPERSONATION_SEARCH_LIMIT = 25;

const workspaceChanged = {
  ok: false,
  errorCode: "WORKSPACE_CHANGED",
  message: "La empresa activa ha cambiado. Vuelve a cargar la lista.",
} as const;

/** Rechazo con mensaje propio: llega al usuario en lugar del genérico. */
class ImpersonationRejection extends Error {
  constructor(
    readonly errorCode: string,
    message: string,
  ) {
    super(message);
    this.name = "ImpersonationRejection";
  }
}

/** Sesión y empresa activa comprobadas en servidor antes de cualquier lectura. */
async function withScope<Data>(
  expectedCompanyId: CompanyId,
  failure: { errorCode: string; message: string },
  run: (context: {
    session: ResolvedAuthSession;
    activeCompanyId: CompanyId;
  }) => Data | Promise<Data>,
): Promise<ActionResult<Data>> {
  try {
    const session = await getCurrentAuthContext();
    if (!session) {
      return { ok: false, errorCode: "SESSION_REQUIRED", message: "Vuelve a iniciar sesión." };
    }
    const { activeCompanyId } = await getWorkspaceScope(session.authContext);
    if (!activeCompanyId || activeCompanyId !== expectedCompanyId) return workspaceChanged;
    return { ok: true, data: await run({ session, activeCompanyId }) };
  } catch (error) {
    if (error instanceof ImpersonationRejection) {
      return { ok: false, errorCode: error.errorCode, message: error.message };
    }
    return { ok: false, ...failure };
  }
}

const savedPeopleFailure = {
  errorCode: "SAVED_PEOPLE_FAILED",
  message: "No se pudo actualizar la lista. Inténtalo de nuevo.",
} as const;

export async function listSavedImpersonationsAction(
  expectedCompanyId: CompanyId,
): Promise<SavedPeopleResult> {
  return withScope(expectedCompanyId, savedPeopleFailure, ({ session, activeCompanyId }) =>
    savedPeopleRepository(activeCompanyId, session.authContext).list(),
  );
}

export async function changeSavedImpersonationsAction(
  expectedCompanyId: CompanyId,
  operation: "save" | "remove",
  personId: string,
): Promise<SavedPeopleResult> {
  return withScope(expectedCompanyId, savedPeopleFailure, ({ session, activeCompanyId }) => {
    if ((operation !== "save" && operation !== "remove") || !findDemoPerson(personId)) {
      throw new Error("La persona seleccionada no está disponible.");
    }
    return savedPeopleRepository(activeCompanyId, session.authContext).change(operation, personId);
  });
}

const searchFailure = {
  errorCode: "IMPERSONATION_SEARCH_FAILED",
  message: "No se pudieron buscar personas en PeopleNet. Inténtalo de nuevo.",
} as const;

/**
 * Personas de la sociedad activa, por nombre o matrícula. La sociedad la
 * resuelve el servidor con `listMeta4Users`; el navegador solo manda el texto.
 */
export async function searchImpersonationPeopleAction(
  expectedCompanyId: CompanyId,
  search: string,
): Promise<ActionResult<ImpersonationPerson[]>> {
  return withScope(expectedCompanyId, searchFailure, async ({ session }) => {
    const query = search.slice(0, USERS_SEARCH_MAX_LENGTH);
    const { users } = await listMeta4Users(session);
    return filterUsers(users, query)
      .slice(0, IMPERSONATION_SEARCH_LIMIT)
      .map(({ id, fullName }) => ({ id, name: fullName }));
  });
}

const activateFailure = {
  errorCode: "IMPERSONATION_ACTIVATE_FAILED",
  message: "No se pudo comprobar la persona en PeopleNet. Inténtalo de nuevo.",
} as const;

/**
 * Revalida la persona antes de activar la simulación: debe seguir siendo una
 * matrícula de la sociedad activa. La sesión y los permisos del operador no
 * cambian; la simulación solo afecta a lo que muestra la interfaz.
 */
export async function activateImpersonationAction(
  expectedCompanyId: CompanyId,
  personId: string,
): Promise<ActionResult<ImpersonationPerson>> {
  return withScope(expectedCompanyId, activateFailure, async ({ session }) => {
    if (!isImpersonationPersonId(personId)) {
      throw new ImpersonationRejection(
        "IMPERSONATION_PERSON_INVALID",
        "La persona seleccionada no está disponible.",
      );
    }
    const { users } = await listMeta4Users(session);
    const person = users.find((user) => user.id === personId);
    if (!person) {
      throw new ImpersonationRejection(
        "IMPERSONATION_PERSON_FORBIDDEN",
        "Esta persona ya no pertenece a la sociedad activa.",
      );
    }
    return { id: person.id, name: person.fullName };
  });
}
