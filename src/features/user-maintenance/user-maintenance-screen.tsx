"use client";

import { ArrowRight, Search, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useWorkspaceHydrated } from "@/components/app-shell/app-shell";
import { Avatar, EmptyState, Input, Surface } from "@/components/system";
import { ToolsPageHeader } from "@/components/tools/tools-page-header";
import { useWorkspaceStore } from "@/stores/use-workspace-store";

import { DEMO_USERS, matchesDemoUser, type DemoUser } from "./demo-users";
import { UserMaintenanceForm } from "./user-maintenance-form";

export function UserMaintenanceScreen() {
  const hydrated = useWorkspaceHydrated();
  const scope = useWorkspaceStore(({ activeCompanyId, auth }) =>
    activeCompanyId && auth ? JSON.stringify([activeCompanyId, auth.mode, auth.username]) : null,
  );

  return (
    <>
      <ToolsPageHeader
        title="Mantenimiento de usuarios"
        moduleId="views"
        icon="user-settings"
        description={<span className="text-xs">Datos de ejemplo</span>}
        contentClassName="mx-auto max-w-4xl"
      />
      <div className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6">
        {hydrated && scope ? (
          <MaintenanceVisit key={scope} />
        ) : (
          <p role="status" className="text-sm text-muted-foreground">
            {hydrated ? "No hay una empresa activa." : "Cargando usuarios…"}
          </p>
        )}
      </div>
    </>
  );
}

function MaintenanceVisit() {
  const [users, setUsers] = useState(DEMO_USERS);
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const pickerHeading = useRef<HTMLHeadingElement>(null);
  const returning = useRef(false);
  const user = users.find(({ userId }) => userId === selected);
  const matchedUsers = users.filter((candidate) => matchesDemoUser(candidate, query));

  useEffect(() => {
    if (selected === null && returning.current) {
      pickerHeading.current?.focus();
      returning.current = false;
    }
  }, [selected]);

  function saveUser(saved: DemoUser) {
    setUsers((current) => current.map((entry) => (entry.userId === saved.userId ? saved : entry)));
  }

  if (user) {
    return (
      <UserMaintenanceForm
        key={user.userId}
        user={user}
        onSave={saveUser}
        onBack={() => {
          returning.current = true;
          setQuery("");
          setSelected(null);
        }}
      />
    );
  }

  return (
    <section className="mx-auto max-w-2xl space-y-4" aria-labelledby="maintenance-picker-heading">
      <div className="space-y-1">
        <h2
          id="maintenance-picker-heading"
          ref={pickerHeading}
          tabIndex={-1}
          className="text-base font-semibold focus:outline-none"
        >
          Seleccionar usuario
        </h2>
        <p className="text-sm text-muted-foreground">
          Los cambios se conservan mientras estás en esta vista.
        </p>
      </div>
      <Input
        type="search"
        aria-label="Buscar usuarios"
        placeholder="Buscar por nombre, ID de persona o usuario"
        leftIcon={<Search aria-hidden />}
        value={query}
        onChange={setQuery}
        classNames={{ field: "rounded-xl" }}
      />
      {matchedUsers.length ? (
        <Surface flush aria-label="Usuarios de aplicación" className="overflow-hidden">
          <ul className="divide-y divide-border/70">
            {matchedUsers.map((entry) => (
              <li key={entry.userId}>
                <button
                  type="button"
                  onClick={() => setSelected(entry.userId)}
                  className="flex w-full min-w-0 cursor-pointer items-center gap-3 px-3 py-3 text-left transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset sm:px-4"
                >
                  <Avatar name={entry.personName} className="shrink-0" />
                  <span className="min-w-0 flex-1">
                    <span className="block wrap-break-word text-sm font-medium">
                      {entry.personName}
                    </span>
                    <span className="block wrap-break-word text-xs text-muted-foreground">
                      {entry.userId} <span aria-hidden>·</span> {entry.personId}
                    </span>
                  </span>
                  <ArrowRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        </Surface>
      ) : (
        <EmptyState icon={<Users aria-hidden />} title="No se encontraron usuarios" />
      )}
    </section>
  );
}
