import { describe, expect, it } from "vitest";

import { assertReadOnlySql } from "@/lib/portal/peoplenet/query";

import {
  APP_USER_ACCOUNT,
  APP_USER_ALIASES,
  APP_USER_PROFILES,
  APP_USERS_BY_SOCIETY,
  APP_USERS_STATEMENTS,
} from "./sql";

describe("sentencias de usuarios de aplicación", () => {
  it("solo lee: todas pasan el guard de PeopleNet", () => {
    for (const statement of APP_USERS_STATEMENTS) {
      expect(() => assertReadOnlySql(statement)).not.toThrow();
    }
  });

  it("filtra el listado por la sociedad que pone el servidor", () => {
    expect(APP_USERS_BY_SOCIETY).toContain("@organization");
    expect(APP_USERS_BY_SOCIETY).toContain("M4ORO_EMPLEADOS");
  });

  it("parametriza cada ficha por la cuenta ya validada", () => {
    for (const statement of [APP_USER_ACCOUNT, APP_USER_ALIASES, APP_USER_PROFILES]) {
      expect(statement).toContain("@appUser");
    }
  });

  it("nunca lee la contraseña", () => {
    for (const statement of APP_USERS_STATEMENTS) {
      expect(statement).not.toContain("N_PASSWORD");
    }
  });
});
