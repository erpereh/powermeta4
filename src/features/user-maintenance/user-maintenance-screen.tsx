"use client";

import { useState } from "react";

import { useWorkspaceHydrated } from "@/components/app-shell/app-shell";
import { ToolsPageHeader } from "@/components/tools/tools-page-header";
import { useWorkspaceStore } from "@/stores/use-workspace-store";

import { DemoUserPicker } from "./demo-user-picker";
import { DEMO_USERS, type DemoUser } from "./demo-users";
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
  const [returning, setReturning] = useState(false);
  const user = users.find(({ userId }) => userId === selected);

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
          setReturning(true);
          setSelected(null);
        }}
      />
    );
  }

  return <DemoUserPicker users={users} onSelect={setSelected} focusHeading={returning} />;
}
