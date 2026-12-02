"use client";

import { useCallback, useState } from "react";

import { getUserMaintenanceEditorAction } from "@/app/actions/app-users";
import { useWorkspaceHydrated } from "@/components/app-shell/app-shell";
import { ToolsPageHeader } from "@/components/tools/tools-page-header";
import { useWorkspaceStore } from "@/stores/use-workspace-store";

import { AppUserLookup } from "./app-user-lookup";
import { DEMO_USERS, type DemoUser } from "./demo-users";
import { UserMaintenanceEditorScreen } from "./user-maintenance-editor";
import { UserMaintenanceForm } from "./user-maintenance-form";
import { UserPicker } from "./user-picker";

export function UserMaintenanceScreen() {
  const hydrated = useWorkspaceHydrated();
  const debug = useWorkspaceStore((state) => state.auth?.mode === "debug");
  const offline = useWorkspaceStore((state) => state.auth?.offline === true);
  const scope = useWorkspaceStore(({ activeCompanyId, auth }) =>
    activeCompanyId && auth ? JSON.stringify([activeCompanyId, auth.mode, auth.username]) : null,
  );

  return (
    <>
      <ToolsPageHeader
        title="Mantenimiento de usuarios"
        moduleId="views"
        icon="user-settings"
        description={
          debug ? (
            <span className="text-xs">Datos de ejemplo</span>
          ) : offline ? (
            <span className="text-xs">Datos locales de pruebas</span>
          ) : undefined
        }
        contentClassName="mx-auto max-w-4xl"
      />
      <div className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6">
        {hydrated && scope ? (
          debug ? (
            <MaintenanceVisit key={scope} />
          ) : (
            <MaintenanceLookup key={scope} />
          )
        ) : (
          <p role="status" className="text-sm text-muted-foreground">
            {hydrated ? "No hay una empresa activa." : "Cargando usuarios…"}
          </p>
        )}
      </div>
    </>
  );
}

/** Sesión Meta4: cuentas reales en solo lectura. */
function MaintenanceLookup() {
  const loadDetail = useCallback(
    (appUserId: string) => getUserMaintenanceEditorAction(appUserId),
    [],
  );

  return (
    <AppUserLookup
      description="La ficha trae lo que hay en PeopleNet y se puede editar. Antes de grabar puedes ensayar el cambio."
      loadDetail={loadDetail}
      renderDetail={(editor, back) => <UserMaintenanceEditorScreen editor={editor} onBack={back} />}
    />
  );
}

/** Sesión DEBUG: la maqueta editable con datos de ejemplo. */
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

  return (
    <UserPicker
      users={users}
      description="Los cambios se conservan mientras estás en esta vista."
      onSelect={setSelected}
      focusHeading={returning}
    />
  );
}
