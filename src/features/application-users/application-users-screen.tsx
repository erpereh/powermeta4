"use client";

import { useCallback, useState } from "react";

import { getAppUserEditorAction } from "@/app/actions/app-users";
import { useWorkspaceHydrated } from "@/components/app-shell/app-shell";
import { ToolsPageHeader } from "@/components/tools/tools-page-header";
import { AppUserLookup } from "@/features/user-maintenance/app-user-lookup";
import { UserPicker } from "@/features/user-maintenance/user-picker";
import { useWorkspaceStore } from "@/stores/use-workspace-store";

import { ApplicationUserEditor } from "./application-user-editor";
import { ApplicationUserForm } from "./application-user-form";
import { DEMO_APPLICATION_USERS, type DemoApplicationUser } from "./demo-application-users";

export function ApplicationUsersScreen() {
  const hydrated = useWorkspaceHydrated();
  const debug = useWorkspaceStore((state) => state.auth?.mode === "debug");
  const offline = useWorkspaceStore((state) => state.auth?.offline === true);
  const scope = useWorkspaceStore(({ activeCompanyId, auth }) =>
    activeCompanyId && auth ? JSON.stringify([activeCompanyId, auth.mode, auth.username]) : null,
  );

  return (
    <>
      <ToolsPageHeader
        title="Usuarios de aplicación"
        icon="user-settings"
        moduleId="views"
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
            <ApplicationUsersVisit key={scope} />
          ) : (
            <ApplicationUsersLookup key={scope} />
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

/**
 * Sesión Meta4: la cuenta real de `M4RSC_APPUSER`, editable campo a campo como
 * en la pantalla de Meta4. La grabación pasa por el ensayo y por
 * `META4_APP_USER_MODE`.
 */
function ApplicationUsersLookup() {
  const loadDetail = useCallback((appUserId: string) => getAppUserEditorAction(appUserId), []);

  return (
    <AppUserLookup
      description="La ficha trae lo que hay en PeopleNet y se puede editar. Antes de grabar puedes ensayar el cambio."
      loadDetail={loadDetail}
      renderDetail={(editor, back) => <ApplicationUserEditor editor={editor} onBack={back} />}
    />
  );
}

/** Sesión DEBUG: la maqueta editable con cuentas de ejemplo. */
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
