"use client";

import { useState } from "react";

import { useWorkspaceHydrated } from "@/components/app-shell/app-shell";
import { ToolsPageHeader } from "@/components/tools/tools-page-header";
import { UserPicker } from "@/features/user-maintenance/user-picker";
import { useWorkspaceStore } from "@/stores/use-workspace-store";

import { ApplicationUserForm } from "./application-user-form";
import { DEMO_APPLICATION_USERS, type DemoApplicationUser } from "./demo-application-users";

export function ApplicationUsersScreen() {
  const hydrated = useWorkspaceHydrated();
  const scope = useWorkspaceStore(({ activeCompanyId, auth }) =>
    activeCompanyId && auth ? JSON.stringify([activeCompanyId, auth.mode, auth.username]) : null,
  );

  return (
    <>
      <ToolsPageHeader
        title="Usuarios de aplicación"
        icon="user-settings"
        moduleId="views"
        description={<span className="text-xs">Datos de ejemplo</span>}
        contentClassName="mx-auto max-w-4xl"
      />
      <div className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6">
        {hydrated && scope ? (
          <ApplicationUsersVisit key={scope} />
        ) : (
          <p role="status" className="text-sm text-muted-foreground">
            {hydrated ? "No hay una empresa activa." : "Cargando usuarios…"}
          </p>
        )}
      </div>
    </>
  );
}

function ApplicationUsersVisit() {
  const [users, setUsers] = useState(DEMO_APPLICATION_USERS);
  const [selected, setSelected] = useState<string | null>(null);
  const [returning, setReturning] = useState(false);
  const user = users.find(({ userId }) => userId === selected);

  function saveUser(saved: DemoApplicationUser) {
    setUsers((current) => current.map((entry) => (entry.userId === saved.userId ? saved : entry)));
  }

  if (user) {
    return (
      <ApplicationUserForm
        key={user.userId}
        user={user}
        onSave={saveUser}
        onBack={() => {
          setReturning(true);
          setSelected(null);
        }}
      />
    );
  }

  return (
    <UserPicker
      users={users}
      description="Los cambios se conservan mientras estás en esta vista."
      onSelect={setSelected}
      focusHeading={returning}
    />
  );
}
