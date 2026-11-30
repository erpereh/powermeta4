import { describe, expect, it } from "vitest";

import { indicator, isEnumeratedIndicator, mapIdentityRows, mapProfileRows } from "./mapper";
import type { AppUserIdentityRow, AppUserProfileRow } from "./mapper";

const identityRow = (values: Partial<AppUserIdentityRow> = {}): AppUserIdentityRow => ({
  ID_APP_USER: "CUENTA.A",
  N_APP_USER: "Cuenta A",
  ID_PERSON: "0001",
  NOMBRE: "Nombre",
  APELLIDO_1: "Apellido",
  APELLIDO_2: null,
  ...values,
});

const profileRow = (values: Partial<AppUserProfileRow> = {}): AppUserProfileRow => ({
  ID_APP_ROLE: "ROL_A",
  ID_ORGANIZATION_US: "CYC",
  DT_START: "2024-01-01",
  DT_END: "2030-12-31",
  N_APP_ROLEESP: "Rol A",
  ID_CATEGORY: "CAT",
  N_CATEGORYESP: "Categoría",
  ...values,
});

describe("indicadores de la cuenta", () => {
  it("traduce las dos formas que usa Meta4 y deja pendiente lo vacío", () => {
    expect(indicator("1")).toEqual({ active: true, raw: "1" });
    expect(indicator("0")).toEqual({ active: false, raw: "0" });
    expect(indicator("Y")).toEqual({ active: true, raw: "Y" });
    expect(indicator("N")).toEqual({ active: false, raw: "N" });
    expect(indicator(1)).toEqual({ active: true, raw: "1" });
    expect(indicator(0)).toEqual({ active: false, raw: "0" });
    expect(indicator(null)).toEqual({ active: null, raw: null });
    expect(indicator("  ")).toEqual({ active: null, raw: null });
    expect(indicator(undefined)).toEqual({ active: null, raw: null });
  });

  it("conserva el código de un enumerado y lo señala", () => {
    const enumerated = indicator(3);
    expect(enumerated).toEqual({ active: true, raw: "3" });
    expect(isEnumeratedIndicator(enumerated)).toBe(true);
    expect(isEnumeratedIndicator(indicator("1"))).toBe(false);
    expect(isEnumeratedIndicator(indicator(null))).toBe(false);
  });
});

describe("identidades", () => {
  it("descarta filas sin cuenta, sin persona o sin nombre y no repite cuentas", () => {
    const identities = mapIdentityRows([
      identityRow(),
      identityRow(),
      identityRow({ ID_APP_USER: null }),
      identityRow({ ID_APP_USER: "CUENTA.B", ID_PERSON: null }),
      identityRow({
        ID_APP_USER: "CUENTA.C",
        NOMBRE: ".",
        APELLIDO_1: " ",
        APELLIDO_2: null,
      }),
    ]);
    expect(identities).toEqual([
      {
        appUserId: "CUENTA.A",
        displayName: "Cuenta A",
        personId: "0001",
        personName: "Nombre Apellido",
      },
    ]);
  });
});

describe("perfiles", () => {
  it("agrupa un perfil con varias sociedades y deriva su vigencia", () => {
    const [profile] = mapProfileRows(
      [
        profileRow({ ID_ORGANIZATION_US: "CYC", DT_START: "2024-01-01", DT_END: "2028-12-31" }),
        profileRow({ ID_ORGANIZATION_US: "IBER", DT_START: "2023-05-01", DT_END: "2030-12-31" }),
      ],
      "ROL_A",
    );
    expect(profile.societies.map(({ society }) => society)).toEqual(["CYC", "IBER"]);
    expect(profile.societies[1].societyName).toBe("Iberinform");
    expect(profile.dates).toEqual({ start: "2023-05-01", end: "2030-12-31" });
    expect(profile.isDefault).toBe(true);
  });

  it("deja el perfil abierto cuando un acceso no tiene fin", () => {
    const [profile] = mapProfileRows(
      [
        profileRow({ ID_ORGANIZATION_US: "CYC", DT_END: "2028-12-31" }),
        profileRow({ ID_ORGANIZATION_US: "COLL", DT_END: null }),
      ],
      null,
    );
    expect(profile.dates.end).toBeNull();
    expect(profile.isDefault).toBe(false);
  });

  it("separa los perfiles por su identificador y conserva la categoría", () => {
    const profiles = mapProfileRows(
      [
        profileRow(),
        profileRow({ ID_APP_ROLE: "ROL_B", N_APP_ROLEESP: null, N_CATEGORYESP: null }),
      ],
      null,
    );
    expect(profiles).toHaveLength(2);
    expect(profiles[0].categoryName).toBe("Categoría");
    expect(profiles[1].name).toBeNull();
    expect(profiles[1].categoryName).toBeNull();
  });
});
