import "server-only";

import { createHash } from "node:crypto";
import type { DatabaseSync } from "node:sqlite";

import { createSettingsRepository } from "@/server/database/repositories/settings-repository";
import type { AuthMode } from "@/types/session";
import type { CompanyId } from "@/types/workspace";

import { findDemoPerson } from "./demo-people";

function parseSavedPeople(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.flatMap((id: unknown) => findDemoPerson(id)?.id ?? []))];
}

export function savedPeopleRepository(
  companyId: CompanyId,
  owner: { mode: AuthMode; username: string },
  database?: DatabaseSync,
) {
  const settings = createSettingsRepository(database);
  const account = createHash("sha256")
    .update(JSON.stringify([owner.mode, owner.username]))
    .digest("hex");
  const key = `impersonation.saved.${account}`;

  return {
    list: () => parseSavedPeople(settings.getWorkspace<unknown>(companyId, key)),
    change: (operation: "save" | "remove", personId: string) => {
      const person = findDemoPerson(personId);
      if (!person) throw new Error("La persona seleccionada no está disponible.");
      return settings.updateWorkspace(companyId, key, (stored) => {
        const saved = parseSavedPeople(stored);
        if (operation === "remove") return saved.filter((id) => id !== person.id);
        return saved.includes(person.id) ? saved : [person.id, ...saved];
      });
    },
  };
}
