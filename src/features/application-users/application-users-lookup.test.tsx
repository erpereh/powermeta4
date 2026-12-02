/** @vitest-environment jsdom */

import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeAll, beforeEach, expect, it, vi } from "vitest";

import { ToastProvider } from "@/components/system";
import type { AppUserAccount, AppUserEditor } from "@/lib/meta4/app-users/types";
import { workspaceStore } from "@/stores/use-workspace-store";

import { ApplicationUsersScreen } from "./application-users-screen";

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
  getAppUserEditorAction: (...args: unknown[]) => getEditor(...args),
  rehearseAppUserAction: (...args: unknown[]) => rehearse(...args),
  saveAppUserAction: (...args: unknown[]) => save(...args),
  getUserMaintenanceAction: vi.fn(),
  getImpersonationAuthorizationAction: vi.fn(),
}));

const IDENTITY = {
  appUserId: "CUENTA.A",
  displayName: "Cuenta A",
  personId: "0001",
  personName: "Nombre Apellido",
};

const ACCOUNT: AppUserAccount = {
  ...IDENTITY,
  dates: { start: "2024-01-01", end: null },
  userType: "Person",
  userTypeName: "Person",
  defaultRole: { id: "ROL_A", name: "Rol A", profileId: "PERFIL_A" },
  society: null,
  defaultSociety: { id: "CYC", name: "Atradius Crédito y Caución" },
  email: "cuenta@example.test",
  comment: null,
  authenticateByEmail: { active: false, raw: "0" },
  genericUser: { active: null, raw: null },
  roleTypeCode: null,
  hrInsightsLevel: null,
  aliases: [],
  password: {
    expires: { active: true, raw: "1" },
    expiryDate: "2030-01-01",
    changedAt: null,
    periodDays: "90",
    noticeDays: "15",
    canChange: { active: true, raw: "1" },
    verificationMethodCode: "0",
  },
  access: {
    blocked: { active: false, raw: "0" },
    blockedByAttempts: { active: false, raw: "0" },
    portalLoginForbidden: { active: false, raw: null },
    activated: { active: true, raw: "1" },
    debuggerEnabled: { active: false, raw: "0" },
    attempts: "0",
    webAttempts: "0",
    maxSessions: "2",
    inactivityReset: null,
    webSsoTypeCode: null,
    logonTypesForbiddenCode: "1",
    logonForbidden: [],
  },
  connections: {
    last: {
      at: "2026-02-03T10:20:30.000Z",
      rsm: "RSM",
      roleId: "ROL_A",
      attempts: "1",
      success: { active: true, raw: "1" },
    },
    current: {
      at: null,
      rsm: null,
      roleId: null,
      attempts: null,
      success: { active: null, raw: null },
    },
  },
  pending: [],
};

const EDITOR: AppUserEditor = {
  account: ACCOUNT,
  catalogs: {
    userTypes: [{ id: "Person", name: "Person" }],
    appRoles: [{ id: "ROL_A", name: "Rol A" }],
    societies: [{ id: "CYC", name: "Atradius Crédito y Caución" }],
  },
  mode: "ensayo",
  values: {
    N_APP_USER: "Cuenta A",
    ID_PERSON: "0001",
    ID_USER_TYPE: "Person",
    ID_APP_ROLE_DEF: "ROL_A",
    ID_ORGANIZATION_DEF: "CYC",
    DT_START: "2024-01-01",
    DT_END: "",
    COMENT: "",
    MAX_SESSIONS: "2",
  },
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

const openAccount = async () => {
  const user = userEvent.setup();
  render(
    <ToastProvider>
      <ApplicationUsersScreen />
    </ToastProvider>,
  );
  await user.click(await screen.findByRole("button", { name: /CUENTA.A/ }));
  await screen.findByRole("heading", { name: "Nombre Apellido" });
  return user;
};

it("abre la cuenta real como formulario editable y con la grabación cerrada", async () => {
  signInAsMeta4();
  await openAccount();

  expect(getEditor).toHaveBeenCalledWith("CUENTA.A");
  const name = screen.getByLabelText("Nombre de usuario de aplicación *");
  expect((name as HTMLInputElement).value).toBe("Cuenta A");
  expect(screen.getByText("Servidor en modo ensayo")).toBeTruthy();
  expect(screen.getByRole("button", { name: /Grabar en PeopleNet/ })).toHaveProperty(
    "disabled",
    true,
  );
  // La contraseña se nombra con su motivo, pero no hay campo donde escribirla.
  expect(screen.getByText("Contraseña")).toBeTruthy();
  expect(screen.queryByLabelText("Contraseña")).toBeNull();
});

it("ensaya el cambio y muestra lo que PeopleNet aceptó sin grabarlo", async () => {
  signInAsMeta4();
  rehearse.mockResolvedValue({
    ok: true,
    mode: "ensayo",
    account: ACCOUNT,
    report: {
      changes: [{ column: "COMENT", label: "Comentario", from: null, to: "nota" }],
      affected: 1,
      committed: false,
      statement: "UPDATE M4RSC_APPUSER SET [COMENT] = @v0 WHERE [ID_APP_USER] = @key",
    },
  });

  const user = await openAccount();
  await user.type(screen.getByLabelText("Comentario"), "nota");
  await user.click(screen.getByRole("button", { name: /Ensayar en PeopleNet/ }));

  expect(await screen.findByText(/transacción deshecha/)).toBeTruthy();
  expect(rehearse).toHaveBeenCalledWith(
    expect.objectContaining({
      appUserId: "CUENTA.A",
      values: expect.objectContaining({ COMENT: "nota" }),
    }),
  );
  expect(save).not.toHaveBeenCalled();
});

it("coloca en su campo el error que devuelve el servidor", async () => {
  signInAsMeta4();
  rehearse.mockResolvedValue({
    ok: false,
    message: "Revisa los campos marcados.",
    errors: [
      { column: "N_APP_USER", message: "Nombre de usuario de aplicación admite 50 caracteres." },
    ],
  });

  const user = await openAccount();
  await user.click(screen.getByRole("button", { name: /Ensayar en PeopleNet/ }));

  expect(
    await screen.findByText("Nombre de usuario de aplicación admite 50 caracteres."),
  ).toBeTruthy();
});
