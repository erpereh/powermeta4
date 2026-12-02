/** @vitest-environment jsdom */

import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/app/actions/job-change", () => ({
  getJobChangeSituationAction: vi.fn(),
  getJobChangePlanAction: vi.fn(),
  rehearseJobChangeAction: vi.fn(),
  saveJobChangeAction: vi.fn(),
}));

import {
  getJobChangePlanAction,
  getJobChangeSituationAction,
  rehearseJobChangeAction,
  saveJobChangeAction,
} from "@/app/actions/job-change";
import { ToastProvider } from "@/components/system";
import type { HireCatalogState } from "@/lib/meta4/hire/catalogs";
import { HIRE_TEST_CATALOGS } from "@/lib/meta4/hire/test-catalogs";
import { END_OF_TIME } from "@/lib/meta4/job-change/fields";
import type {
  JobChangePlan,
  JobChangeRehearsalResult,
  JobChangeSituation,
} from "@/lib/meta4/job-change/types";

import { UsersJobChange } from "./users-job-change";

const situationAction = vi.mocked(getJobChangeSituationAction);
const planAction = vi.mocked(getJobChangePlanAction);
const rehearsalAction = vi.mocked(rehearseJobChangeAction);
const saveAction = vi.mocked(saveJobChangeAction);

const CATALOGS: HireCatalogState = {
  status: "ready",
  society: "CYC",
  catalogs: HIRE_TEST_CATALOGS,
};

const SITUATION: JobChangeSituation = {
  society: "CYC",
  employeeId: "1023",
  personName: "PERSONA DE PRUEBA",
  period: { order: 1, startDate: "2020-05-01", endDate: END_OF_TIME },
  role: {
    order: 1,
    startDate: "2024-01-01",
    endDate: END_OF_TIME,
    main: true,
    internalRoleType: "1",
    reason: null,
    name: "J-Analista",
  },
  nextRoleOrder: 2,
  fields: [
    {
      field: "job",
      label: "Puesto",
      table: "M4SCO_H_HR_JOB",
      slices: [
        {
          startDate: "2024-01-01",
          endDate: END_OF_TIME,
          value: "RDCI",
          reason: null,
          keys: {},
          extras: {},
        },
      ],
    },
  ],
};

const PLAN: JobChangePlan = {
  mode: "new-role",
  cutDate: "2026-12-01",
  roleOrder: 2,
  previousRoleOrder: 1,
  roleName: "J-Analista senior",
  changes: [{ field: "job", label: "Puesto", from: "RDCI", to: "RDCS" }],
  operations: [
    {
      table: "M4SCO_H_HR_JOB",
      kind: "insert",
      label: "Puesto",
      roleOrder: 2,
      startDate: "2026-12-01",
      endDate: END_OF_TIME,
      columns: [{ column: "SCO_ID_JOB_CODE", value: "RDCS" }],
      audit: "AUC_H_HR_JOB",
    },
  ],
  warnings: ["Comprueba el bloqueo de nómina en PeopleNet."],
  errors: [],
};

const REPORT = {
  rolledBack: true,
  committed: false,
  executed: 2,
  failed: 0,
  steps: [
    {
      table: "M4SCO_H_HR_JOB",
      kind: "insert" as const,
      label: "Puesto",
      statement: "insert" as const,
      status: "ok" as const,
      rows: 1,
      audit: { table: "AUC_H_HR_JOB", rows: 1 },
    },
    {
      table: "M4SCO_H_HR_JOB",
      kind: "close" as const,
      label: "Puesto (rol anterior)",
      statement: "update" as const,
      status: "ok" as const,
      rows: 1,
    },
  ],
  notes: [],
};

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

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

function renderWizard(mode?: "ensayo" | "directo") {
  return render(
    <ToastProvider>
      <UsersJobChange catalogs={CATALOGS} mode={mode} />
    </ToastProvider>,
  );
}

async function reachChange(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByRole("textbox", { name: /matrícula/i }), "1023");
  await user.click(screen.getByRole("button", { name: "Buscar persona" }));
  await screen.findByRole("heading", { name: "Configurar el cambio" });
}

async function reachReview(user: ReturnType<typeof userEvent.setup>) {
  await reachChange(user);
  await user.click(screen.getByRole("button", { name: "Revisar cambio" }));
  await screen.findByRole("heading", { name: "Revisar el cambio" });
}

beforeEach(() => {
  situationAction.mockResolvedValue({ ok: true, situation: SITUATION });
  planAction.mockResolvedValue({ ok: true, situation: SITUATION, plan: PLAN });
});

describe("UsersJobChange", () => {
  it("reemplaza el paso visible y conserva el borrador al volver", async () => {
    const user = userEvent.setup();
    renderWizard();

    expect(screen.queryByText(/esta operación no graba/i)).toBeNull();
    expect(screen.queryByRole("button", { name: "Revisar cambio" })).toBeNull();
    await reachChange(user);
    expect(screen.queryByRole("textbox", { name: /matrícula/i })).toBeNull();
    expect(screen.getByRole("button", { name: "Más opciones" }).getAttribute("aria-expanded")).toBe(
      "false",
    );
    const date = screen.getByLabelText("Fecha efectiva");
    await user.clear(date);
    await user.type(date, "2026-12-01");
    await user.click(screen.getByRole("button", { name: "Revisar cambio" }));

    expect(await screen.findByText("Actual")).toBeTruthy();
    expect(screen.getByText("Nuevo")).toBeTruthy();
    expect(screen.getByText(/Nuevo rol/)).toBeTruthy();
    expect(screen.getByText("Revisa los avisos antes de continuar")).toBeTruthy();
    expect(screen.queryByLabelText("Fecha efectiva")).toBeNull();
    expect(screen.queryByRole("button", { name: "Grabar en PeopleNet" })).toBeNull();

    await user.click(screen.getByRole("button", { name: "Atrás" }));
    expect(await screen.findByLabelText("Fecha efectiva")).toHaveProperty("value", "2026-12-01");
    expect(screen.queryByRole("button", { name: "Ensayar sin guardar" })).toBeNull();
    expect(planAction).toHaveBeenLastCalledWith(
      expect.objectContaining({
        cutDate: "2026-12-01",
        employeeId: "1023",
      }),
    );
  });

  it("mantiene la edición cuando PeopleNet devuelve un plan inválido", async () => {
    const user = userEvent.setup();
    const dateError = "La fecha efectiva debe ser posterior al alta.";
    planAction.mockResolvedValue({
      ok: true,
      situation: SITUATION,
      plan: { ...PLAN, errors: [dateError], fieldErrors: { cutDate: [dateError] } },
    });
    renderWizard();
    await reachChange(user);
    await user.click(screen.getByRole("button", { name: "Revisar cambio" }));

    await screen.findByText("Revisa los datos del cambio");
    expect(screen.getByLabelText("Fecha efectiva").getAttribute("aria-invalid")).toBe("true");
    expect(screen.queryByRole("button", { name: "Ensayar sin guardar" })).toBeNull();
  });

  it("prepara la posición con el valor del tipo de ocupación visible", async () => {
    const user = userEvent.setup();
    renderWizard();
    await reachChange(user);
    await user.click(screen.getByRole("radio", { name: "Posición" }));
    await user.type(screen.getByRole("textbox", { name: "Horas" }), "valor provisional");
    await user.click(screen.getByRole("radio", { name: "EJC" }));
    await user.type(screen.getByRole("textbox", { name: "EJC" }), "0,5");
    await user.click(screen.getByRole("button", { name: "Revisar cambio" }));

    expect(planAction).toHaveBeenLastCalledWith(
      expect.objectContaining({ occupationType: "ejc", occupationHours: "", occupationEjc: "0,5" }),
    );
  });

  it("notifica un ensayo correcto en el mismo paso", async () => {
    const user = userEvent.setup();
    rehearsalAction.mockResolvedValue({
      ok: true,
      situation: SITUATION,
      plan: PLAN,
      report: REPORT,
    });
    renderWizard();
    await reachReview(user);
    await user.click(screen.getByRole("button", { name: "Ensayar sin guardar" }));

    expect(await screen.findByText("Ensayo completado")).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Revisar el cambio" })).toBeTruthy();
    expect(saveAction).not.toHaveBeenCalled();
  });

  it("permite consultar el detalle de un rechazo", async () => {
    const user = userEvent.setup();
    rehearsalAction.mockResolvedValue({
      ok: true,
      situation: SITUATION,
      plan: PLAN,
      report: {
        ...REPORT,
        failed: 1,
        steps: [
          {
            table: "M4SCO_H_HR_JOB",
            kind: "insert",
            statement: "insert",
            status: "error",
            label: "Puesto",
            rows: 0,
            message: "El valor ha sido rechazado.",
          },
        ],
      },
    });
    renderWizard();
    await reachReview(user);
    await user.click(screen.getByRole("button", { name: "Ensayar sin guardar" }));

    expect(await screen.findByText("PeopleNet rechazó el ensayo")).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Ver detalles del rechazo" }));
    expect(screen.getByText(/El valor ha sido rechazado/)).toBeTruthy();
  });

  it("pide confirmación, evita un segundo envío y muestra el resultado grabado", async () => {
    const user = userEvent.setup();
    let settle: (result: JobChangeRehearsalResult) => void = () => undefined;
    saveAction.mockImplementation(
      () =>
        new Promise((resolve) => {
          settle = resolve;
        }),
    );
    renderWizard("directo");
    await reachReview(user);

    await user.click(screen.getByRole("button", { name: "Grabar en PeopleNet" }));
    const first = await screen.findByRole("dialog", { name: "Confirmar cambio en PeopleNet" });
    expect(within(first).getByText(/PERSONA DE PRUEBA.*01\/12\/2026/)).toBeTruthy();
    await user.click(within(first).getByRole("button", { name: "Cancelar" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(saveAction).not.toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: "Grabar en PeopleNet" }));
    const dialog = await screen.findByRole("dialog", { name: "Confirmar cambio en PeopleNet" });
    await user.dblClick(within(dialog).getByRole("button", { name: "Confirmar grabación" }));
    expect(saveAction).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Grabando…" })).toHaveProperty("disabled", true);
    expect(saveAction.mock.calls[0]?.[0]).toMatchObject({ employeeId: "1023" });

    settle({
      ok: true,
      situation: SITUATION,
      plan: PLAN,
      report: { ...REPORT, rolledBack: false, committed: true },
      refreshWarning: "No se pudo actualizar la situación actual.",
    });
    expect(
      await screen.findByRole("heading", { name: "Resumen del cambio aplicado" }),
    ).toBeTruthy();
    expect(await screen.findByText("Cambio guardado en PeopleNet")).toBeTruthy();
    expect(screen.getByText("No se pudo actualizar la situación actual.")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Grabar en PeopleNet" })).toBeNull();
  });

  it("notifica los errores de búsqueda y conserva la matrícula", async () => {
    const user = userEvent.setup();
    situationAction.mockResolvedValue({
      ok: false,
      message: "La matrícula no tiene rol en la sociedad activa.",
    });
    renderWizard();
    const employee = screen.getByRole("textbox", { name: /matrícula/i });
    await user.type(employee, "9999");
    await user.click(screen.getByRole("button", { name: "Buscar persona" }));
    expect(await screen.findByText(/no tiene rol en la sociedad activa/i)).toBeTruthy();
    expect(employee).toHaveProperty("value", "9999");
  });
});
