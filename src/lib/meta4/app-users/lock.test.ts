import { describe, expect, it } from "vitest";

import { APP_USER_LOCK_FIELD, appUserLockState, appUserLockWrites } from "./lock";

describe("el bloqueo que muestra la pantalla", () => {
  it("lo marca el administrador con IS_LOCK", () => {
    expect(appUserLockState({ IS_LOCK: "1" })).toEqual({
      locked: true,
      byAdministrator: true,
      byAttempts: false,
    });
  });

  it("lo marcan los intentos agotados", () => {
    expect(appUserLockState({ IS_LOCK: "0", WTRY_CONNECT: 3, TRY_CONECT: 3 })).toEqual({
      locked: true,
      byAdministrator: false,
      byAttempts: true,
    });
    expect(appUserLockState({ IS_LOCK: "0", WTRY_CONNECT: 4, TRY_CONECT: 3 }).locked).toBe(true);
    expect(appUserLockState({ IS_LOCK: "0", WTRY_CONNECT: 2, TRY_CONECT: 3 }).locked).toBe(false);
  });

  it("sin contadores no hay bloqueo por intentos", () => {
    expect(appUserLockState({ IS_LOCK: "0", WTRY_CONNECT: 9 }).locked).toBe(false);
    expect(appUserLockState({ IS_LOCK: "0", TRY_CONECT: 3 }).locked).toBe(false);
    expect(appUserLockState({}).locked).toBe(false);
  });
});

describe("LOCK_UNLOCK_USER", () => {
  const now = new Date("2026-12-01T10:20:30.000Z");

  it("no escribe nada si el conmutador no se ha tocado", () => {
    expect(appUserLockWrites({ IS_LOCK: "1" }, true, now).size).toBe(0);
    expect(appUserLockWrites({ IS_LOCK: "0" }, false, now).size).toBe(0);
  });

  it("bloquear solo escribe IS_LOCK", () => {
    expect([...appUserLockWrites({ IS_LOCK: "0" }, true, now)]).toEqual([["IS_LOCK", "1"]]);
  });

  it("desbloquear pone el contador a cero y sella el reinicio en GMT", () => {
    expect([...appUserLockWrites({ IS_LOCK: "1" }, false, now)]).toEqual([
      ["IS_LOCK", "0"],
      ["WTRY_CONNECT", "0"],
      ["INACTIVITY_RESET", "2026-12-01T10:20:30"],
    ]);
  });

  it("desbloquear un bloqueo por intentos también vacía el contador", () => {
    const writes = appUserLockWrites({ IS_LOCK: "0", WTRY_CONNECT: 5, TRY_CONECT: 3 }, false, now);
    expect(writes.get("IS_LOCK")).toBe("0");
    expect(writes.get("WTRY_CONNECT")).toBe("0");
  });
});

describe("del conmutador a las columnas que se graban", () => {
  // El escritor descarta lo que no reconoce, así que la columna que solo
  // escribe la regla tiene que tener su tipo en el catálogo.
  it("el cambio del conmutador llega al UPDATE como IS_LOCK", async () => {
    const { appUserChanges } = await import("./write");
    const row = { IS_LOCK: "0", WTRY_CONNECT: 1, TRY_CONECT: 3 };
    const values = new Map<string, string | null>([[APP_USER_LOCK_FIELD, "1"]]);
    for (const [column, value] of appUserLockWrites(row, true)) values.set(column, value);

    const changes = appUserChanges(row, values);
    expect(changes.map(({ column }) => column)).toEqual(["IS_LOCK"]);
    expect(changes[0]?.to).toBe("1");
  });

  it("al desbloquear también vacía el contador y sella el reinicio", async () => {
    const { appUserChanges } = await import("./write");
    const row = { IS_LOCK: "1", WTRY_CONNECT: 5, TRY_CONECT: 3, INACTIVITY_RESET: null };
    const values = new Map<string, string | null>([[APP_USER_LOCK_FIELD, "0"]]);
    for (const [column, value] of appUserLockWrites(row, false)) values.set(column, value);

    expect(appUserChanges(row, values).map(({ column }) => column)).toEqual([
      "IS_LOCK",
      "WTRY_CONNECT",
      "INACTIVITY_RESET",
    ]);
  });

  it("el valor derivado nunca viaja como columna", async () => {
    const { appUserChanges } = await import("./write");
    const row = { IS_LOCK: "0" };
    const values = new Map<string, string | null>([[APP_USER_LOCK_FIELD, "0"]]);
    expect(appUserChanges(row, values)).toEqual([]);
  });
});
