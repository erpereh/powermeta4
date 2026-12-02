import { afterEach, describe, expect, it } from "vitest";

import { forcePeopleNetOffline, isPeopleNetOffline, withPeopleNetOnline } from "./mode";

afterEach(() => {
  forcePeopleNetOffline(false);
});

describe("cuándo PeopleNet lo responde el espejo local", () => {
  it("no se activa sin el modo debug de desarrollo", () => {
    // Las pruebas corren con NODE_ENV=test, que nunca habilita el modo debug.
    expect(isPeopleNetOffline()).toBe(false);
  });

  it("un inicio de sesión Meta4 real lee de la base de verdad", async () => {
    forcePeopleNetOffline();
    expect(isPeopleNetOffline()).toBe(true);
    const inside = await withPeopleNetOnline(async () => isPeopleNetOffline());
    expect(inside).toBe(false);
    expect(isPeopleNetOffline()).toBe(true);
  });

  it("devuelve el espejo aunque el login real falle", async () => {
    forcePeopleNetOffline();
    await expect(
      withPeopleNetOnline(async () => {
        throw new Error("credenciales no válidas");
      }),
    ).rejects.toThrow("credenciales no válidas");
    expect(isPeopleNetOffline()).toBe(true);
  });
});
