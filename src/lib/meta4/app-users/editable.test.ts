import { describe, expect, it } from "vitest";

import {
  APP_USER_EDITABLE_FIELDS,
  APP_USER_LOCKED_FIELDS,
  parseAppUserUpdate,
  validateAppUserValues,
} from "./editable";
import { APP_USER_LOCK_FIELD } from "./lock";
import { appUserWriteMode } from "./mode";

const CATALOGS = {
  userTypes: ["Person", "System"],
  appRoles: ["ROL_A"],
  societies: ["CYC", "IBER"],
} as const;

describe("catálogo de campos", () => {
  it("no deja editar la contraseña ni la casilla que escribe otra tabla", () => {
    const editable = APP_USER_EDITABLE_FIELDS.map(({ column }) => column);
    for (const column of ["N_PASSWORD", "LOGON_TYPES_FORBIDDEN", "ID_APP_USER"]) {
      expect(editable).not.toContain(column);
      expect(APP_USER_LOCKED_FIELDS.map((field) => field.column)).toContain(column);
    }
  });

  it("el bloqueo se edita por su valor derivado, nunca por la columna", () => {
    const editable = APP_USER_EDITABLE_FIELDS.map(({ column }) => column);
    expect(editable).toContain(APP_USER_LOCK_FIELD);
    expect(editable).not.toContain("IS_LOCK");
    // La regla LOCK_UNLOCK_USER lo traduce: el campo no es una columna.
    expect(
      APP_USER_EDITABLE_FIELDS.find(({ column }) => column === APP_USER_LOCK_FIELD)?.virtual,
    ).toBe(true);
  });

  it("cada campo bloqueado explica su motivo", () => {
    for (const field of APP_USER_LOCKED_FIELDS) {
      expect(field.reason.length).toBeGreaterThan(20);
    }
  });

  it("no escribe el sello que pone la LDB", () => {
    const editable = APP_USER_EDITABLE_FIELDS.map(({ column }) => column);
    for (const column of ["ID_SECUSER", "ID_APPROLE", "DT_LAST_UPDATE"]) {
      expect(editable).not.toContain(column);
    }
  });
});

describe("validación", () => {
  it("exige los campos obligatorios de Meta4", () => {
    const { errors } = validateAppUserValues({ N_APP_USER: "  ", ID_USER_TYPE: "" }, CATALOGS);
    expect(errors.map(({ column }) => column)).toEqual(["N_APP_USER", "ID_USER_TYPE"]);
  });

  it("vacía una columna opcional en lugar de rechazarla", () => {
    const { values, errors } = validateAppUserValues({ COMENT: "" }, CATALOGS);
    expect(errors).toEqual([]);
    expect(values.get("COMENT")).toBeNull();
  });

  it("respeta la longitud y los dígitos de la columna", () => {
    const { errors } = validateAppUserValues(
      { N_APP_USER: "x".repeat(51), MAX_SESSIONS: "123" },
      CATALOGS,
    );
    expect(errors.map(({ column }) => column)).toEqual(["N_APP_USER", "MAX_SESSIONS"]);
  });

  it("solo admite 0 o 1 en las columnas booleanas", () => {
    expect(validateAppUserValues({ PWD_EXPIRED: "1" }, CATALOGS).errors).toEqual([]);
    expect(validateAppUserValues({ DEBUGGER: "2" }, CATALOGS).errors).toHaveLength(1);
  });

  it("comprueba las fechas y su orden", () => {
    expect(validateAppUserValues({ DT_START: "2026-02-30" }, CATALOGS).errors).toHaveLength(1);
    const { errors } = validateAppUserValues(
      { DT_START: "2026-02-01", DT_END: "2025-12-31" },
      CATALOGS,
    );
    expect(errors.map(({ column }) => column)).toEqual(["DT_END"]);
  });

  it("rechaza un valor que no está en el catálogo de Meta4", () => {
    expect(validateAppUserValues({ ID_ORGANIZATION_DEF: "CYC" }, CATALOGS).errors).toEqual([]);
    expect(validateAppUserValues({ ID_ORGANIZATION_DEF: "XXXX" }, CATALOGS).errors).toHaveLength(1);
  });
});

describe("petición del navegador", () => {
  it("descarta las columnas que no son editables", () => {
    const parsed = parseAppUserUpdate({
      appUserId: "CUENTA.A",
      values: { COMENT: "nota", N_PASSWORD: "secreto", IS_LOCK: "1" },
    });
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.value.values).toEqual({ COMENT: "nota" });
  });

  it("rechaza una cuenta con una forma que no es de Meta4", () => {
    for (const appUserId of ["", "x".repeat(31), "CUENTA A"]) {
      expect(parseAppUserUpdate({ appUserId, values: {} }).ok).toBe(false);
    }
  });
});

/** `NODE_ENV` es obligatorio en `ProcessEnv`; aquí solo importa el modo. */
const env = (value?: string): NodeJS.ProcessEnv =>
  ({
    NODE_ENV: "test",
    ...(value === undefined ? {} : { META4_APP_USER_MODE: value }),
  }) as NodeJS.ProcessEnv;

describe("modo de grabación", () => {
  it("solo graba con directo y por defecto ensaya", () => {
    expect(appUserWriteMode(env())).toBe("ensayo");
    expect(appUserWriteMode(env(" DIRECTO "))).toBe("directo");
    expect(appUserWriteMode(env("ensayo"))).toBe("ensayo");
    expect(appUserWriteMode(env("si"))).toBe("ensayo");
  });
});
