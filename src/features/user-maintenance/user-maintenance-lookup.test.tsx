/** @vitest-environment jsdom */

import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeAll, beforeEach, expect, it, vi } from "vitest";

import { ToastProvider } from "@/components/system";
import type { UserMaintenanceEditor } from "@/lib/meta4/app-users/types";
import { workspaceStore } from "@/stores/use-workspace-store";

import { UserMaintenanceScreen } from "./user-maintenance-screen";

// Los desplegables del formulario miden su contenido y jsdom no trae el observador.
beforeAll(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
});

const listAppUsers = vi.fn();
const getEditor = vi.fn();
const rehearse = vi.fn();
const save = vi.fn();

vi.mock("@/components/app-shell/app-shell", () => ({ useWorkspaceHydrated: () => true }));
vi.mock("@/components/tools/tools-page-header", () => ({ ToolsPageHeader: () => null }));
vi.mock("@/app/actions/app-users", () => ({
  listAppUsersAction: () => listAppUsers(),
  getUserMaintenanceEditorAction: (...args: unknown[]) => getEditor(...args),
  rehearseUserMaintenanceAction: (...args: unknown[]) => rehearse(...args),
  saveUserMaintenanceAction: (...args: unknown[]) => save(...args),
  getAppUserEditorAction: vi.fn(),
  getImpersonationAuthorizationAction: vi.fn(),
}));

const IDENTITY = {
  appUserId: "CUENTA.A",
  displayName: "Cuenta A",
  personId: "0001",
  personName: "Nombre Apellido",
};

const EDITOR: UserMaintenanceEditor = {
  record: {
    ...IDENTITY,
    blocked: { active: false, raw: "0" },
    blockedByAttempts: { active: false, raw: "0" },
    dates: { start: "2024-01-01", end: null },
    userType: "Person",
    userTypeName: "Person",
    society: null,
    defaultSociety: { id: "CYC", name: "Atradius Crédito y Caución" },
    defaultRole: { id: "ROL_A", name: "Rol A", profileId: "PERFIL_A" },
    comment: null,
    maxSessions: "2",
    inactivityReset: null,
    roleTypeCode: null,
    profiles: [
      {
        id: "ROL_A",
        name: "Rol A",
        profileId: "PERFIL_A",
        categoryId: "CAT",
        categoryName: "Administrador",
        dates: { start: "2024-01-01", end: null },
        societies: [
          {
            society: "CYC",
            societyName: "Atradius Crédito y Caución",
            dates: { start: "2024-01-01", end: null },
          },
        ],
        isDefault: true,
      },
    ],
    aliases: [],
    logonForbidden: [],
    pending: [],
  },
  catalogs: {
    userTypes: [{ id: "Person", name: "Person" }],
    appRoles: [
      { id: "ROL_A", name: "Rol A" },
      { id: "ROL_B", name: "Rol B" },
    ],
    societies: [
      { id: "CYC", name: "Atradius Crédito y Caución" },
      { id: "IBER", name: "Iberinform" },
    ],
    domains: [{ id: "DOM_A", name: "Directorio interno" }],
  },
  mode: "ensayo",
  values: {
    N_APP_USER: "Cuenta A",
    ID_USER_TYPE: "Person",
    ID_APP_ROLE_DEF: "ROL_A",
    ID_ORGANIZATION_DEF: "CYC",
    DT_START: "2024-01-01",
    DT_END: "",
    COMENT: "",
    MAX_SESSIONS: "2",
  },
  accesses: [{ appRole: "ROL_A", society: "CYC", start: "2024-01-01", end: "" }],
  aliases: [],
};

const signInAsMeta4 = () =>
  workspaceStore.setState({
    activeCompanyId: "company-a",
    auth: {
      mode: "meta4",
      username: "user",
      canUseMeta4: true,
      societyCode: "CYC",
      availableSocieties: ["CYC"],
    },
  });

beforeEach(() => {
  listAppUsers.mockResolvedValue({ available: true, data: [IDENTITY] });
  getEditor.mockResolvedValue({ available: true, data: EDITOR });
});

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  workspaceStore.setState({ activeCompanyId: null, auth: null });
});

const openRecord = async () => {
  const user = userEvent.setup();
  render(
    <ToastProvider>
      <UserMaintenanceScreen />
    </ToastProvider>,
  );
  await user.click(await screen.findByRole("button", { name: /CUENTA.A/ }));
  await screen.findByRole("heading", { name: "Nombre Apellido" });
  return user;
};

it("abre la ficha real como formulario con sus accesos y la grabación cerrada", async () => {
  signInAsMeta4();
  await openRecord();

  expect(getEditor).toHaveBeenCalledWith("CUENTA.A");
  expect(
    (screen.getByLabelText("Nombre de usuario de aplicación *") as HTMLInputElement).value,
  ).toBe("Cuenta A");
  expect(screen.getByRole("list", { name: "Perfiles y accesos" })).toBeTruthy();
  expect(screen.getByText("Servidor en modo ensayo")).toBeTruthy();
  expect(screen.getByRole("button", { name: /Grabar en PeopleNet/ })).toHaveProperty(
    "disabled",
    true,
  );
  expect(screen.getByText("Usuario bloqueado")).toBeTruthy();
});

it("envía el acceso añadido al ensayar y cuenta lo que haría", async () => {
  signInAsMeta4();
  rehearse.mockResolvedValue({
    ok: true,
    editor: EDITOR,
    report: {
      account: [],
      accesses: [{ kind: "insert", appRole: "ROL_B", society: "IBER" }],
      aliases: [],
      statements: ["INSERT INTO M4RSC_APP_USR_ROLE"],
      committed: false,
    },
  });

  const user = await openRecord();
  await user.click(screen.getByRole("button", { name: /Añadir perfil/ }));
  await user.click(screen.getByRole("button", { name: /Ensayar en PeopleNet/ }));

  expect(await screen.findByText(/transacción deshecha/)).toBeTruthy();
  expect(screen.getByText(/Perfil ROL_B en IBER: alta/)).toBeTruthy();
  const input = rehearse.mock.calls[0]?.[0] as { accesses: unknown[] };
  expect(input.accesses).toHaveLength(2);
  expect(save).not.toHaveBeenCalled();
});

it("muestra los avisos de los perfiles que el servidor rechaza", async () => {
  signInAsMeta4();
  rehearse.mockResolvedValue({
    ok: false,
    message: "Revisa los campos marcados.",
    issues: ["El perfil ROL_A está repetido en CYC."],
  });

  const user = await openRecord();
  await user.click(screen.getByRole("button", { name: /Ensayar en PeopleNet/ }));

  expect(await screen.findByText("El perfil ROL_A está repetido en CYC.")).toBeTruthy();
});
