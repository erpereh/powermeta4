/** @vitest-environment jsdom */

import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { ToastProvider } from "@/components/system";
import type { UserMaintenanceRecord } from "@/lib/meta4/app-users/types";
import { workspaceStore } from "@/stores/use-workspace-store";

import { UserMaintenanceScreen } from "./user-maintenance-screen";

const listAppUsers = vi.fn();
const getMaintenance = vi.fn();

vi.mock("@/components/app-shell/app-shell", () => ({ useWorkspaceHydrated: () => true }));
vi.mock("@/components/tools/tools-page-header", () => ({ ToolsPageHeader: () => null }));
vi.mock("@/app/actions/app-users", () => ({
  listAppUsersAction: () => listAppUsers(),
  getUserMaintenanceAction: (...args: unknown[]) => getMaintenance(...args),
  getAppUserAccountAction: vi.fn(),
}));

const IDENTITY = {
  appUserId: "CUENTA.A",
  displayName: "Cuenta A",
  personId: "0001",
  personName: "Nombre Apellido",
};

const RECORD: UserMaintenanceRecord = {
  ...IDENTITY,
  blocked: { active: false, raw: "0" },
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
  aliases: [],
  logonForbidden: [],
  profiles: [
    {
      id: "ROL_A",
      name: "Rol A",
      profileId: "PERFIL_A",
      categoryId: "CAT",
      categoryName: "Administrador",
      dates: { start: "2024-01-01", end: "2030-12-31" },
      societies: [
        {
          society: "CYC",
          societyName: "Atradius Crédito y Caución",
          dates: { start: "2024-01-01", end: "2030-12-31" },
        },
      ],
      isDefault: true,
    },
  ],
  pending: ["El comentario por perfil."],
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
  getMaintenance.mockResolvedValue({ available: true, data: RECORD });
});

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  workspaceStore.setState({ activeCompanyId: null, auth: null });
});

const renderScreen = () =>
  render(
    <ToastProvider>
      <UserMaintenanceScreen />
    </ToastProvider>,
  );

it("muestra la ficha real sin ningún control de guardado", async () => {
  signInAsMeta4();
  const user = userEvent.setup();
  renderScreen();

  await user.click(await screen.findByRole("button", { name: /CUENTA.A/ }));

  expect(getMaintenance).toHaveBeenCalledWith("CUENTA.A");
  expect(await screen.findByRole("heading", { name: "Nombre Apellido" })).toBeTruthy();
  expect(screen.getByText("Administrador")).toBeTruthy();
  expect(screen.getAllByText("Atradius Crédito y Caución · CYC").length).toBeGreaterThan(0);
  expect(screen.getByText("Sin alias")).toBeTruthy();
  expect(screen.getByText("Sin tipos de conexión prohibidos")).toBeTruthy();
  expect(screen.getByText("Lecturas pendientes de confirmar")).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Guardar" })).toBeNull();
  expect(screen.queryByRole("checkbox")).toBeNull();
  expect(screen.getByRole("button", { name: /Cambiar persona/ })).toBeTruthy();
});

it("ofrece reintentar cuando la lectura del listado falla", async () => {
  signInAsMeta4();
  listAppUsers.mockResolvedValueOnce({ available: false, message: "PeopleNet no responde." });
  const user = userEvent.setup();
  renderScreen();

  expect(await screen.findByText("PeopleNet no responde.")).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Reintentar" }));
  expect(await screen.findByRole("heading", { name: "Seleccionar usuario" })).toBeTruthy();
});
