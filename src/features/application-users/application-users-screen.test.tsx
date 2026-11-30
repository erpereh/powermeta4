/** @vitest-environment jsdom */

import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { ToastProvider } from "@/components/system";
import { workspaceStore } from "@/stores/use-workspace-store";

import { ApplicationUsersScreen } from "./application-users-screen";

vi.mock("@/components/app-shell/app-shell", () => ({ useWorkspaceHydrated: () => true }));
vi.mock("@/components/tools/tools-page-header", () => ({ ToolsPageHeader: () => null }));

beforeEach(() => {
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
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  workspaceStore.setState({ activeCompanyId: null, auth: null });
});

const button = (name: string | RegExp) => screen.getByRole("button", { name });
const changePerson = () => button("Cambiar persona");
const comments = () => screen.getByRole<HTMLTextAreaElement>("textbox", { name: "Comentario" });
const expiryPeriod = () =>
  screen.getByRole<HTMLInputElement>("textbox", { name: /Periodo de vencimiento/ });
const firstUser = () => button(/DEMO\.AOLMEDO/);

function openDemo() {
  const user = userEvent.setup();
  render(
    <ToastProvider>
      <ApplicationUsersScreen />
    </ToastProvider>,
  );
  return user;
}

it("keeps saved changes across people and discards only the pending draft", async () => {
  const user = openDemo();
  const search = screen.getByRole("searchbox", { name: "Buscar usuarios" });
  await user.type(search, "alex demo-101");
  expect(screen.queryByRole("button", { name: /DEMO\.IROBLES/ })).toBeNull();
  await user.tab();
  expect(document.activeElement).toBe(firstUser());
  await user.keyboard("{Enter}");
  expect(document.activeElement).toBe(screen.getByRole("heading", { name: "Álex Olmedo" }));
  await user.type(comments(), "Guardado durante la visita");
  await user.click(button("Guardar"));
  await user.click(changePerson());
  await user.click(button(/DEMO\.IROBLES/));
  expect(comments().value).toBe("");
  await user.click(changePerson());
  await user.click(firstUser());
  expect(comments().value).toBe("Guardado durante la visita");

  await user.type(comments(), " y un borrador");
  await user.click(changePerson());
  await user.click(button("Cancelar"));
  expect(comments().value).toContain("borrador");
  await waitFor(() => expect(document.activeElement).toBe(changePerson()));
  await user.click(changePerson());
  await user.click(button("Descartar cambios"));
  expect(document.activeElement).toBe(screen.getByRole("heading", { name: "Seleccionar usuario" }));
  await user.click(firstUser());
  expect(comments().value).toBe("Guardado durante la visita");
});

it("configures an alias, validates expiration and resets on company change", async () => {
  const user = openDemo();
  await user.click(firstUser());
  expect(expiryPeriod().disabled).toBe(true);
  await user.click(button("Configurar alias"));
  await user.type(screen.getByRole("textbox", { name: "Alias de usuario" }), "olmedo.demo");
  await user.click(button("Dominio"));
  await user.click(screen.getByRole("option", { name: /Directorio interno/ }));

  const expires = screen.getByRole("checkbox", { name: "La contraseña expira" });
  await user.click(expires);
  expect(expiryPeriod().disabled).toBe(false);
  await user.type(expiryPeriod(), "1.5");
  await user.click(button("Guardar"));
  await waitFor(() =>
    expect(document.activeElement).toBe(
      screen.getByText("Revisa los campos indicados antes de guardar."),
    ),
  );
  expect(expiryPeriod().getAttribute("aria-invalid")).toBe("true");
  await user.click(expires);
  expect(expiryPeriod().value).toBe("1.5");
  await user.click(button("Guardar"));
  expect(expiryPeriod().value).toBe("");
  await user.click(changePerson());
  await user.click(firstUser());
  expect(screen.getByRole<HTMLInputElement>("textbox", { name: "Alias de usuario" }).value).toBe(
    "olmedo.demo",
  );
  expect(button("Dominio").textContent).toContain("DEMO-INTERNO");

  act(() => workspaceStore.setState({ activeCompanyId: "demo-company-b" }));
  await user.click(firstUser());
  expect(screen.getByText("Sin alias")).toBeTruthy();
  act(() => workspaceStore.setState({ activeCompanyId: "demo-company-a" }));
  await user.click(firstUser());
  expect(screen.getByText("Sin alias")).toBeTruthy();
});
