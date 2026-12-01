/** @vitest-environment jsdom */

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { workspaceStore } from "@/stores/use-workspace-store";
import type { AuthMode } from "@/types/session";

import { ImpersonationScreen } from "./impersonation-screen";
import { ImpersonationProvider } from "./simulation";

const listSaved = vi.fn();
const search = vi.fn();
const activate = vi.fn();

vi.mock("@/components/app-shell/app-shell", () => ({ useWorkspaceHydrated: () => true }));
vi.mock("@/components/tools/tools-page-header", () => ({ ToolsPageHeader: () => null }));
vi.mock("@/app/actions/impersonation", () => ({
  listSavedImpersonationsAction: (...args: unknown[]) => listSaved(...args),
  changeSavedImpersonationsAction: vi.fn(),
  searchImpersonationPeopleAction: (...args: unknown[]) => search(...args),
  activateImpersonationAction: (...args: unknown[]) => activate(...args),
}));

const signIn = (mode: AuthMode) =>
  workspaceStore.setState({
    activeCompanyId: "company-a",
    auth: {
      mode,
      username: "user",
      canUseMeta4: mode === "meta4",
      societyCode: mode === "meta4" ? "CYC" : null,
      availableSocieties: mode === "meta4" ? ["CYC"] : [],
    },
  });

beforeEach(() => {
  listSaved.mockResolvedValue({ ok: true, data: [] });
  search.mockResolvedValue({ ok: true, data: [] });
});

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  workspaceStore.setState({ activeCompanyId: null, auth: null });
});

const renderScreen = () =>
  render(
    <ImpersonationProvider>
      <ImpersonationScreen />
    </ImpersonationProvider>,
  );

it("con sesión Meta4 no lee la lista guardada y empieza sin personas", async () => {
  signIn("meta4");
  renderScreen();

  expect(await screen.findByText("Aún no hay personas en esta visita")).toBeTruthy();
  expect(listSaved).not.toHaveBeenCalled();
});

it("con sesión DEBUG conserva la lista guardada en SQLite", async () => {
  signIn("debug");
  renderScreen();

  expect(await screen.findByText("Aún no hay impersonaciones guardadas")).toBeTruthy();
  expect(listSaved).toHaveBeenCalledWith("company-a");
});
