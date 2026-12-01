/** @vitest-environment jsdom */

import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeAll, expect, it, vi } from "vitest";

import { ToastProvider } from "@/components/system";
import type { ImpersonationEditor } from "@/lib/meta4/app-users/types";

import { PeopleNetImpersonationEditor } from "./impersonation-editor";

// Los desplegables miden su contenido y jsdom no trae el observador.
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

const rehearse = vi.fn();
const save = vi.fn();

vi.mock("@/app/actions/app-users", () => ({
  rehearseImpersonationAction: (...args: unknown[]) => rehearse(...args),
  saveImpersonationAction: (...args: unknown[]) => save(...args),
}));

const EDITOR: ImpersonationEditor = {
  authorization: {
    society: "CYC",
    appUserId: "OPERADOR",
    targets: [
      {
        appUserId: "CUENTA.A",
        displayName: "Cuenta A",
        personId: "0001",
        personName: "Nombre Apellido",
        inActiveSociety: true,
      },
    ],
    debugUsers: ["DEPURA"],
    current: [],
  },
  accounts: [
    {
      appUserId: "CUENTA.A",
      displayName: "Cuenta A",
      personId: "0001",
      personName: "Nombre Apellido",
    },
    {
      appUserId: "CUENTA.B",
      displayName: "Cuenta B",
      personId: "0002",
      personName: "Otra Persona",
    },
    {
      appUserId: "DEPURA",
      displayName: "Depuración",
      personId: "0003",
      personName: "Cuenta Técnica",
    },
  ],
  mode: "ensayo",
};

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

const renderEditor = (editor: ImpersonationEditor = EDITOR) => {
  render(
    <ToastProvider>
      <PeopleNetImpersonationEditor editor={editor} />
    </ToastProvider>,
  );
  return userEvent.setup();
};

it("muestra lo autorizado y deja la grabación cerrada en modo ensayo", () => {
  renderEditor();

  expect(screen.getByRole("list", { name: "Usuarios suplantados autorizados" })).toBeTruthy();
  expect(screen.getAllByText("Nombre Apellido").length).toBeGreaterThan(0);
  expect(screen.getByText("Suplantación de PeopleNet, en modo ensayo")).toBeTruthy();
  expect(screen.getByRole("button", { name: /Grabar en PeopleNet/ })).toHaveProperty(
    "disabled",
    true,
  );
});

it("quita una autorización y la envía al ensayar", async () => {
  rehearse.mockResolvedValue({
    ok: true,
    editor: EDITOR,
    report: {
      targets: [{ kind: "delete", appUserId: "CUENTA.A" }],
      debugUser: [],
      identities: [],
      statements: ["DELETE FROM M4RSC_USERS_TO_IMPERSONATE"],
      committed: false,
    },
  });

  const user = renderEditor();
  await user.click(screen.getByRole("button", { name: /Quitar la autorización de/ }));
  await user.click(screen.getByRole("button", { name: /Ensayar en PeopleNet/ }));

  expect(await screen.findByText(/transacción deshecha/)).toBeTruthy();
  expect(screen.getByText(/Usuario suplantado CUENTA.A: baja/)).toBeTruthy();
  expect(rehearse).toHaveBeenCalledWith(
    expect.objectContaining({ targets: [], debugUser: "DEPURA" }),
  );
  expect(save).not.toHaveBeenCalled();
});

it("avisa de lo que el servidor rechaza", async () => {
  rehearse.mockResolvedValue({
    ok: false,
    message: "Revisa los datos marcados.",
    issues: ["La cuenta CUENTA.B no está entre los usuarios suplantados autorizados."],
  });

  const user = renderEditor();
  await user.click(screen.getByRole("button", { name: /Ensayar en PeopleNet/ }));

  expect(
    await screen.findByText(
      "La cuenta CUENTA.B no está entre los usuarios suplantados autorizados.",
    ),
  ).toBeTruthy();
});

it("en modo directo avisa de que cambia permisos de seguridad", () => {
  renderEditor({ ...EDITOR, mode: "directo" });

  expect(screen.getByText("Grabación activada: esto cambia permisos de seguridad")).toBeTruthy();
  expect(screen.getByRole("button", { name: /Grabar en PeopleNet/ })).toHaveProperty(
    "disabled",
    false,
  );
});
