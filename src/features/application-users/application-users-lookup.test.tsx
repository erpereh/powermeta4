/** @vitest-environment jsdom */

import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { ToastProvider } from "@/components/system";
import type { AppUserAccount } from "@/lib/meta4/app-users/types";
import { workspaceStore } from "@/stores/use-workspace-store";

import { ApplicationUsersScreen } from "./application-users-screen";

const listAppUsers = vi.fn();
const getAccount = vi.fn();

vi.mock("@/components/app-shell/app-shell", () => ({ useWorkspaceHydrated: () => true }));
vi.mock("@/components/tools/tools-page-header", () => ({ ToolsPageHeader: () => null }));
vi.mock("@/app/actions/app-users", () => ({
  listAppUsersAction: () => listAppUsers(),
  getAppUserAccountAction: (...args: unknown[]) => getAccount(...args),
  getUserMaintenanceAction: vi.fn(),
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
    changedAt: "2026-01-15",
    periodDays: "90",
    noticeDays: "15",
    canChange: { active: true, raw: "1" },
    verificationMethodCode: "0",
  },
  access: {
    blocked: { active: false, raw: "0" },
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
  getAccount.mockResolvedValue({ available: true, data: ACCOUNT });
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
  return user;
};

it("muestra la cuenta real en consulta, sin alias y con los códigos de Meta4", async () => {
  signInAsMeta4();
  await openAccount();

  expect(getAccount).toHaveBeenCalledWith("CUENTA.A");
  expect(await screen.findByRole("heading", { name: "Nombre Apellido" })).toBeTruthy();
  expect(screen.getByText("Sin alias")).toBeTruthy();
  expect(screen.getByText("Rol A · ROL_A")).toBeTruthy();
  expect(screen.getByText("Atradius Crédito y Caución · CYC")).toBeTruthy();
  expect(screen.getByText("Sin tipos de conexión prohibidos en el detalle")).toBeTruthy();
  expect(screen.getByLabelText("Última conexión")).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Guardar" })).toBeNull();
  expect(screen.queryByRole("checkbox")).toBeNull();
});

it("distingue una lectura de alias pendiente de una cuenta sin alias", async () => {
  signInAsMeta4();
  getAccount.mockResolvedValue({ available: true, data: { ...ACCOUNT, aliases: null } });
  await openAccount();

  expect(
    await screen.findByText("Pendiente: la lectura de los alias no se ha podido completar."),
  ).toBeTruthy();
  expect(screen.queryByText("Sin alias")).toBeNull();
});
