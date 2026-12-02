import { describe, expect, it } from "vitest";

import {
  parseImpersonationSubmission,
  planImpersonation,
  type ImpersonationCurrentState,
  type ImpersonationSubmission,
} from "./impersonation";

const ACCOUNTS = ["CUENTA.A", "CUENTA.B", "DEPURA"];

const current = (values: Partial<ImpersonationCurrentState> = {}): ImpersonationCurrentState => ({
  targets: ["CUENTA.A"],
  debugUser: "DEPURA",
  identities: [],
  ...values,
});

const submitted = (values: Partial<ImpersonationSubmission> = {}): ImpersonationSubmission => ({
  targets: ["CUENTA.A"],
  debugUser: "DEPURA",
  identities: [],
  ...values,
});

describe("plan de la suplantación", () => {
  it("no escribe nada cuando nada ha cambiado", () => {
    const plan = planImpersonation(current(), submitted(), ACCOUNTS);
    expect(plan).toEqual({ targets: [], debugUser: [], identities: [], errors: [] });
  });

  it("da de alta y de baja usuarios autorizados", () => {
    const plan = planImpersonation(current(), submitted({ targets: ["CUENTA.B"] }), ACCOUNTS);
    expect(plan.targets).toEqual([
      { kind: "insert", appUserId: "CUENTA.B" },
      { kind: "delete", appUserId: "CUENTA.A" },
    ]);
  });

  it("cambia, pone y quita el usuario de depuración", () => {
    expect(
      planImpersonation(current(), submitted({ debugUser: "CUENTA.B" }), ACCOUNTS).debugUser,
    ).toEqual([{ kind: "update", debugUser: "CUENTA.B" }]);
    expect(planImpersonation(current(), submitted({ debugUser: "" }), ACCOUNTS).debugUser).toEqual([
      { kind: "delete" },
    ]);
    expect(
      planImpersonation(current({ debugUser: null }), submitted(), ACCOUNTS).debugUser,
    ).toEqual([{ kind: "insert", debugUser: "DEPURA" }]);
  });

  it("solo deja suplantar a quien está autorizado", () => {
    const allowed = planImpersonation(
      current(),
      submitted({
        identities: [{ debugUser: "DEPURA", impersonatedUser: "CUENTA.A", reason: "soporte" }],
      }),
      ACCOUNTS,
    );
    expect(allowed.errors).toEqual([]);
    expect(allowed.identities).toEqual([
      {
        kind: "insert",
        row: { debugUser: "DEPURA", impersonatedUser: "CUENTA.A", reason: "soporte" },
      },
    ]);

    const denied = planImpersonation(
      current(),
      submitted({
        identities: [{ debugUser: "DEPURA", impersonatedUser: "CUENTA.B", reason: null }],
      }),
      ACCOUNTS,
    );
    expect(denied.errors).toHaveLength(1);
    expect(denied.identities).toEqual([]);
  });

  it("actualiza el motivo y da de baja la identidad que se quita", () => {
    const state = current({
      identities: [{ debugUser: "DEPURA", impersonatedUser: "CUENTA.A", reason: "viejo" }],
    });
    expect(
      planImpersonation(
        state,
        submitted({
          identities: [{ debugUser: "DEPURA", impersonatedUser: "CUENTA.A", reason: "nuevo" }],
        }),
        ACCOUNTS,
      ).identities,
    ).toEqual([
      {
        kind: "update",
        row: { debugUser: "DEPURA", impersonatedUser: "CUENTA.A", reason: "nuevo" },
      },
    ]);
    expect(planImpersonation(state, submitted(), ACCOUNTS).identities).toEqual([
      { kind: "delete", debugUser: "DEPURA" },
    ]);
  });

  it("rechaza cuentas de fuera de la sociedad, repetidas o con forma inválida", () => {
    expect(
      planImpersonation(current(), submitted({ targets: ["OTRA.SOC"] }), ACCOUNTS).errors,
    ).toHaveLength(1);
    expect(
      planImpersonation(
        current({ targets: [] }),
        submitted({ targets: ["CUENTA.A", "CUENTA.A"] }),
        ACCOUNTS,
      ).errors,
    ).toHaveLength(1);
    expect(
      planImpersonation(current(), submitted({ targets: ["cuenta con espacios"] }), ACCOUNTS)
        .errors,
    ).toHaveLength(1);
  });
});

describe("lo que llega del navegador", () => {
  it("descarta lo que no tiene forma de suplantación", () => {
    expect(parseImpersonationSubmission("no")).toEqual({
      targets: [],
      debugUser: "",
      identities: [],
    });
    expect(
      parseImpersonationSubmission({
        targets: [" CUENTA.A ", 7],
        debugUser: " DEPURA ",
        identities: [{ debugUser: "DEPURA", impersonatedUser: "CUENTA.A", reason: "  " }, 3],
      }),
    ).toEqual({
      targets: ["CUENTA.A"],
      debugUser: "DEPURA",
      identities: [{ debugUser: "DEPURA", impersonatedUser: "CUENTA.A", reason: null }],
    });
  });
});
