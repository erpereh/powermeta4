/** @vitest-environment jsdom */

import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StrictMode } from "react";
import { afterEach, expect, it } from "vitest";

import { Modal } from "./modal";
import { ToastNotice, ToastProvider } from "./toast";

afterEach(cleanup);

it("publica un solo aviso fuera del panel y no lo vuelve a abrir al renderizar", async () => {
  const user = userEvent.setup();
  function Page({ label }: { label: string }) {
    return (
      <StrictMode>
        <ToastProvider>
          <main>
            <button type="button">{label}</button>
            <ToastNotice title="Consulta no disponible" description="Vuelve a intentarlo." />
          </main>
        </ToastProvider>
      </StrictMode>
    );
  }

  const { rerender } = render(<Page label="Consultar" />);
  const close = await screen.findByRole("button", { name: "Cerrar aviso" });
  expect(screen.getAllByText("Consulta no disponible")).toHaveLength(1);
  expect(close.closest("[data-toast-stack]")?.parentElement).toBe(document.body);
  expect(screen.getByRole("main").contains(close)).toBe(false);

  await user.tab();
  await user.tab();
  expect(document.activeElement).toBe(close);
  await user.keyboard("{Enter}");
  await waitFor(() => expect(screen.queryByText("Consulta no disponible")).toBeNull());

  rerender(<Page label="Buscar" />);
  expect(screen.queryByText("Consulta no disponible")).toBeNull();
});

it("permite cerrar con teclado un aviso durante un diálogo", async () => {
  const user = userEvent.setup();
  render(
    <ToastProvider>
      <Modal open onOpenChange={() => undefined} title="Revisar">
        <ToastNotice title="Error de validación" />
      </Modal>
    </ToastProvider>,
  );
  const modalClose = await screen.findByRole("button", { name: "Cerrar ventana" });
  await waitFor(() => expect(document.activeElement).toBe(modalClose));
  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole("button", { name: "Cerrar aviso" }));
  await user.keyboard("{Enter}");
  await waitFor(() => expect(screen.queryByText("Error de validación")).toBeNull());
  expect(screen.getByRole("dialog", { name: "Revisar" })).toBeTruthy();
});
