/** @vitest-environment jsdom */

import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { ToastProvider } from "@/components/system";
import { workspaceStore } from "@/stores/use-workspace-store";

import { ReportViewsScreen } from "./report-views-screen";

vi.mock("@/components/app-shell/app-shell", () => ({ useWorkspaceHydrated: () => true }));
vi.mock("@/components/tools/tools-page-header", () => ({ ToolsPageHeader: () => null }));

beforeEach(() => {
  workspaceStore.setState({
    activeCompanyId: "reports-demo-a",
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
  workspaceStore.setState({ activeCompanyId: null, auth: null });
});

const button = (name: string | RegExp) => screen.getByRole<HTMLButtonElement>("button", { name });
const northReport = () => button(/Abrir.*LUM-ES/);
const southReport = () => button(/Abrir.*01.*BRU-PT/);
const nameField = () =>
  screen.getByRole<HTMLInputElement>("textbox", { name: "Nombre del informe" });
const table = () => screen.getByRole("table", { name: "Conceptos asociados" });
const orderField = () =>
  screen.getByRole<HTMLInputElement>("textbox", { name: "Orden de DEMO_BASE" });
const discardDialog = () => within(screen.getByRole("dialog", { name: "¿Descartar los cambios?" }));
const mount = (view: "reports" | "concepts") => (
  <ToastProvider>
    <ReportViewsScreen view={view} />
  </ToastProvider>
);

it("validates report dates and preserves edits for the correct report until switching views", async () => {
  const user = userEvent.setup();
  const { rerender } = render(mount("reports"));
  await user.type(screen.getByRole("searchbox", { name: "Buscar informes" }), "01 espana");
  await user.tab();
  expect(document.activeElement).toBe(northReport());
  await user.keyboard("{Enter}");
  expect(document.activeElement).toBe(
    screen.getByRole("heading", { name: "Informe mensual de ejemplo" }),
  );

  const end = screen.getByLabelText("Fecha de fin de vigencia (opcional)");
  fireEvent.change(end, { target: { value: "2025-12-31" } });
  await user.click(button("Guardar"));
  expect(end.getAttribute("aria-invalid")).toBe("true");
  await waitFor(() =>
    expect(document.activeElement).toBe(
      screen.getByText("Revisa los campos indicados antes de guardar."),
    ),
  );

  fireEvent.change(end, { target: { value: "2026-12-31" } });
  await user.clear(nameField());
  await user.type(nameField(), "Informe mensual revisado");
  await user.click(button("Guardar"));
  await user.click(button("Cambiar informe"));
  expect(document.activeElement).toBe(screen.getByRole("heading", { name: "Seleccionar informe" }));
  await user.clear(screen.getByRole("searchbox", { name: "Buscar informes" }));
  await user.click(southReport());
  expect(nameField().value).toBe("Informe mensual de ejemplo");
  await user.click(button("Cambiar informe"));
  await user.click(button(/Abrir Informe mensual revisado.*LUM-ES/));
  expect(nameField().value).toBe("Informe mensual revisado");

  rerender(mount("concepts"));
  await user.click(button(/Abrir Informe mensual de ejemplo.*LUM-ES/));
  expect(table()).toBeTruthy();
  rerender(mount("reports"));
  await user.click(button(/Abrir Informe mensual de ejemplo.*LUM-ES/));
  expect(nameField().value).toBe("Informe mensual de ejemplo");
});

it("validates concepts and requires saving inheritance before it persists across reports", async () => {
  const user = userEvent.setup();
  render(mount("concepts"));
  await user.click(button(/Abrir Informe mensual de ejemplo.*LUM-ES/));
  await user.clear(orderField());
  await user.type(orderField(), "0");
  await user.click(button("Guardar"));
  expect(orderField().getAttribute("aria-invalid")).toBe("true");
  await user.clear(orderField());
  await user.type(orderField(), "40");

  await user.click(button("Heredar asociación"));
  await user.selectOptions(
    screen.getByRole("combobox", { name: "Informe de origen" }),
    "DEMO-SUR/BRU-PT/01",
  );
  expect(screen.getByText("Se añadirá 1 concepto al borrador.")).toBeTruthy();
  await user.click(button("Añadir al borrador"));
  expect(screen.getAllByText("DEMO_BASE")).toHaveLength(1);
  expect(screen.getByText("DEMO_RET")).toBeTruthy();
  await user.click(button("Cambiar informe"));
  await user.click(discardDialog().getByRole("button", { name: "Cancelar" }));
  await waitFor(() =>
    expect(screen.queryByRole("dialog", { name: "¿Descartar los cambios?" })).toBeNull(),
  );
  expect(orderField().value).toBe("40");
  await user.click(button("Cambiar informe"));
  await user.click(discardDialog().getByRole("button", { name: "Descartar cambios" }));
  await user.click(button(/Abrir Informe mensual de ejemplo.*LUM-ES/));
  expect(orderField().value).toBe("10");
  expect(screen.queryByText("DEMO_RET")).toBeNull();

  await user.click(button("Heredar asociación"));
  await user.selectOptions(
    screen.getByRole("combobox", { name: "Informe de origen" }),
    "DEMO-SUR/BRU-PT/01",
  );
  await user.click(button("Añadir al borrador"));
  await user.click(button("Guardar"));
  await user.click(button("Cambiar informe"));
  await user.click(button(/Abrir Informe mensual de ejemplo.*LUM-ES/));
  expect(screen.getByText("DEMO_RET")).toBeTruthy();
  await user.click(button("Heredar asociación"));
  await user.selectOptions(
    screen.getByRole("combobox", { name: "Informe de origen" }),
    "DEMO-SUR/BRU-PT/01",
  );
  expect(screen.getByText("El informe de origen no aporta conceptos nuevos.")).toBeTruthy();
  expect(button("Añadir al borrador").disabled).toBe(true);
  await user.click(
    within(screen.getByRole("dialog", { name: "Heredar asociación" })).getByRole("button", {
      name: "Cancelar",
    }),
  );

  act(() => workspaceStore.setState({ activeCompanyId: "reports-demo-b" }));
  act(() => workspaceStore.setState({ activeCompanyId: "reports-demo-a" }));
  await user.click(button(/Abrir Informe mensual de ejemplo.*LUM-ES/));
  expect(screen.queryByText("DEMO_RET")).toBeNull();
});
