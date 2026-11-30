/** @vitest-environment jsdom */

import { act, cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";

import { ToastProvider } from "@/components/system";
import { workspaceStore } from "@/stores/use-workspace-store";

import { UserMaintenanceScreen } from "./user-maintenance-screen";

vi.mock("@/components/app-shell/app-shell", () => ({ useWorkspaceHydrated: () => true }));
vi.mock("@/components/tools/tools-page-header", () => ({ ToolsPageHeader: () => null }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  workspaceStore.setState({ activeCompanyId: null, auth: null });
});

it("starts a fresh demo when switching company, even when switching back", async () => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
  workspaceStore.setState({
    activeCompanyId: "demo-company-a",
    auth: {
      mode: "debug",
      username: "DEMO.OPERADOR",
      canUseMeta4: false,
      societyCode: null,
      availableSocieties: [],
    },
  });
  const user = userEvent.setup();
  render(
    <ToastProvider>
      <UserMaintenanceScreen />
    </ToastProvider>,
  );

  const pickExample = () => user.click(screen.getByRole("button", { name: /DEMO.AOLMEDO/ }));
  const blocked = (checked: boolean) =>
    screen.getByRole("checkbox", { name: "Usuario bloqueado", checked });
  await pickExample();
  await user.click(blocked(false));
  await user.click(screen.getByRole("button", { name: "Guardar" }));
  expect(blocked(true)).toBeTruthy();

  act(() => workspaceStore.setState({ activeCompanyId: "demo-company-b" }));
  expect(screen.getByRole("heading", { name: "Seleccionar usuario" })).toBeTruthy();
  await pickExample();
  expect(blocked(false)).toBeTruthy();

  act(() => workspaceStore.setState({ activeCompanyId: "demo-company-a" }));
  await pickExample();
  expect(blocked(false)).toBeTruthy();
});
