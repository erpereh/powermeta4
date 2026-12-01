import { describe, expect, it } from "vitest";

import { assertReadOnlySql } from "@/lib/portal/peoplenet/query";

import {
  APP_USER_ACCOUNT,
  APP_USER_ALIASES,
  APP_USER_LOGON_FORBIDDEN,
  APP_USER_PROFILES,
  APP_USERS_BY_SOCIETY,
  APP_USERS_STATEMENTS,
  IMPERSONATION_CURRENT,
  IMPERSONATION_DEBUG_USERS,
  IMPERSONATION_TARGETS,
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
    for (const statement of [
      APP_USER_ACCOUNT,
      APP_USER_ALIASES,
      APP_USER_PROFILES,
      APP_USER_LOGON_FORBIDDEN,
      IMPERSONATION_TARGETS,
      IMPERSONATION_DEBUG_USERS,
      IMPERSONATION_CURRENT,
    ]) {
      expect(statement).toContain("@appUser");
    }
  });

  it("lista solo las cuentas de persona, como la población de PeopleNet", () => {
    expect(APP_USERS_BY_SOCIETY).toContain("u.ID_USER_TYPE = 'Person'");
    expect(APP_USERS_BY_SOCIETY).toContain("u.ID_PERSON IS NOT NULL");
  });

  it("lee el tipo de usuario, el rol y la sociedad como las sentencias Meta4", () => {
    expect(APP_USER_ACCOUNT).toContain("M4RSC_USR_TYPES");
    expect(APP_USER_ACCOUNT).toContain("M4RSC_APPROLE");
    expect(APP_USER_ACCOUNT).toContain("M4VCH_ORGANIZATION");
    expect(APP_USER_PROFILES).toContain("M4RSC_ROLE_CATEGOR");
    expect(APP_USER_PROFILES).toContain("M4RCH_ORGANIZATION");
  });

  it("acota la suplantación al usuario conectado", () => {
    expect(IMPERSONATION_TARGETS).toContain("M4RSC_USERS_TO_IMPERSONATE");
    expect(IMPERSONATION_DEBUG_USERS).toContain("M4RSC_DEBUG_USERS");
    expect(IMPERSONATION_CURRENT).toContain("M4RSC_USER_IMPERS");
  });

  it("nunca lee la contraseña", () => {
    for (const statement of APP_USERS_STATEMENTS) {
      expect(statement).not.toContain("N_PASSWORD");
    }
  });
});
