import { describe, expect, it } from "vitest";

import {
  parseAppUserAccesses,
  parseAppUserAliases,
  planAppUserAccesses,
  planAppUserAliases,
  type AppUserAccessRow,
} from "./accesses";

const CATALOGS = { appRoles: ["ROL_A", "ROL_B"], societies: ["CYC", "IBER"] };

const access = (values: Partial<AppUserAccessRow> = {}): AppUserAccessRow => ({
  appRole: "ROL_A",
  society: "CYC",
  start: "2024-01-01",
  end: null,
  ...values,
});

describe("plan de accesos por sociedad", () => {
  it("no escribe nada cuando la ficha no ha cambiado", () => {
    const plan = planAppUserAccesses([access()], [access()], CATALOGS);
    expect(plan.operations).toEqual([]);
    expect(plan.errors).toEqual([]);
  });

  it("da de alta un perfil nuevo y de baja el que se quitó", () => {
    const plan = planAppUserAccesses(
      [access()],
      [access({ appRole: "ROL_B", society: "IBER" })],
      CATALOGS,
    );
    expect(plan.operations).toEqual([
      {
        kind: "insert",
        row: { appRole: "ROL_B", society: "IBER", start: "2024-01-01", end: null },
      },
      { kind: "delete", key: { appRole: "ROL_A", society: "CYC" } },
    ]);
  });

  it("solo actualiza la vigencia que cambia", () => {
    const plan = planAppUserAccesses([access()], [access({ end: "2030-12-31" })], CATALOGS);
    expect(plan.operations).toEqual([
      {
        kind: "update",
        row: { appRole: "ROL_A", society: "CYC", start: "2024-01-01", end: "2030-12-31" },
      },
    ]);
  });

  it("rechaza el perfil repetido, como CHECK_DUPLICATE_ROLE", () => {
    const plan = planAppUserAccesses([], [access(), access()], CATALOGS);
    expect(plan.operations).toEqual([
      { kind: "insert", row: { appRole: "ROL_A", society: "CYC", start: "2024-01-01", end: null } },
    ]);
    expect(plan.errors).toHaveLength(1);
  });

  it("rechaza un rol o una sociedad que no están en el catálogo", () => {
    expect(planAppUserAccesses([], [access({ appRole: "OTRO" })], CATALOGS).errors).toHaveLength(1);
    expect(planAppUserAccesses([], [access({ society: "COLL" })], CATALOGS).errors).toHaveLength(1);
  });

  it("rechaza una vigencia al revés", () => {
    const plan = planAppUserAccesses(
      [],
      [access({ start: "2026-01-01", end: "2025-01-01" })],
      CATALOGS,
    );
    expect(plan.errors).toHaveLength(1);
    expect(plan.operations).toEqual([]);
  });
});

describe("plan de alias", () => {
  const domains = { domains: ["DOM_A", "DOM_B"] };

  it("cambia el alias de un dominio y deja los demás en paz", () => {
    const plan = planAppUserAliases(
      [
        { domain: "DOM_A", alias: "antiguo" },
        { domain: "DOM_B", alias: "otro" },
      ],
      [
        { domain: "DOM_A", alias: "nuevo" },
        { domain: "DOM_B", alias: "otro" },
      ],
      domains,
    );
    expect(plan.operations).toEqual([{ kind: "update", row: { domain: "DOM_A", alias: "nuevo" } }]);
  });

  it("da de alta y de baja por dominio", () => {
    const plan = planAppUserAliases(
      [{ domain: "DOM_A", alias: "uno" }],
      [{ domain: "DOM_B", alias: "dos" }],
      domains,
    );
    expect(plan.operations).toEqual([
      { kind: "insert", row: { domain: "DOM_B", alias: "dos" } },
      { kind: "delete", domain: "DOM_A" },
    ]);
  });

  it("rechaza el dominio repetido o desconocido", () => {
    expect(
      planAppUserAliases(
        [],
        [
          { domain: "DOM_A", alias: "a" },
          { domain: "DOM_A", alias: "b" },
        ],
        domains,
      ).errors,
    ).toHaveLength(1);
    expect(planAppUserAliases([], [{ domain: "X", alias: "a" }], domains).errors).toHaveLength(1);
  });
});

describe("lo que llega del navegador", () => {
  it("descarta lo que no tiene forma de acceso o de alias", () => {
    expect(parseAppUserAccesses("no")).toEqual([]);
    expect(parseAppUserAliases({ domain: "DOM" })).toEqual([]);
    expect(
      parseAppUserAccesses([{ appRole: " ROL_A ", society: "CYC", start: "", end: "2030-12-31" }]),
    ).toEqual([{ appRole: "ROL_A", society: "CYC", start: null, end: "2030-12-31" }]);
    expect(parseAppUserAliases([{ domain: "DOM_A", alias: "  " }])).toEqual([
      { domain: "DOM_A", alias: null },
    ]);
  });
});
