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
  userType: "TIPO",
  defaultRole: { id: "ROL_A", name: "Rol A" },
  defaultSociety: "CYC",
  email: "cuenta@example.test",
  comment: null,
  authenticateByEmail: { active: false, raw: "0" },
  aliases: [],
  password: {
    expires: { active: true, raw: "1" },
    expiryDate: "2030-01-01",
    periodDays: "90",
    noticeDays: "15",
    twoFactor: { active: null, raw: null },
    canChange: { active: true, raw: "1" },
  },
  access: {
    blocked: { active: false, raw: "0" },
    webSso: { active: true, raw: "3" },
    portalPasswordForbidden: { active: null, raw: null },
    debuggerEnabled: { active: false, raw: "0" },
    attempts: "0",
    activated: { active: true, raw: "1" },
  },
  pending: ["El nombre del tipo de usuario."],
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

it("muestra la cuenta real en consulta, sin alias y con el código del enumerado", async () => {
  signInAsMeta4();
  await openAccount();

  expect(getAccount).toHaveBeenCalledWith("CUENTA.A");
  expect(await screen.findByRole("heading", { name: "Nombre Apellido" })).toBeTruthy();
  expect(screen.getByText("Sin alias")).toBeTruthy();
  expect(screen.getByText("Sí (3)")).toBeTruthy();
  expect(screen.getAllByText("Pendiente").length).toBeGreaterThan(0);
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
