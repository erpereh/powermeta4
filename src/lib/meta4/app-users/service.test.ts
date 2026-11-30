import { describe, expect, it, vi } from "vitest";

import type { ResolvedAuthSession } from "@/lib/auth/service";
import type { Meta4Society } from "@/lib/meta4/societies";
import type { PortalSqlRow } from "@/lib/portal/peoplenet/query";

import { PENDING_ALIASES, PENDING_PROFILE_COMMENT, PENDING_USER_TYPE_NAME } from "./mapper";
import {
  getAppUserAccount,
  getUserMaintenanceRecord,
  listAppUserIdentities,
  type AppUsersDeps,
} from "./service";
import {
  APP_ROLE_NAME,
  APP_USER_ACCOUNT,
  APP_USER_ALIASES,
  APP_USER_PROFILES,
  APP_USERS_BY_SOCIETY,
} from "./sql";

const AUTH_SESSION = {
  sessionId: "internal-meta4-session",
  cookieHash: "hash-only",
  authContext: {
    mode: "meta4" as const,
    username: "user",
    canUseMeta4: true,
    societyCode: "CYC" as const,
    availableSocieties: ["CYC"],
  },
  expiresAt: new Date("2026-09-01T00:00:00.000Z"),
  lastValidatedAt: new Date("2026-08-01T00:00:00.000Z"),
} satisfies ResolvedAuthSession;

const operationalContext = (society: Meta4Society = "CYC") => ({
  mode: "meta4" as const,
  username: "user",
  society,
  jSessionId: "secret-jsession",
  companyId: `company-${society}`,
});

const IDENTITY_ROW = {
  ID_APP_USER: "CUENTA.A",
  N_APP_USER: "Cuenta A",
  ID_PERSON: "0001",
  NOMBRE: "Nombre",
  APELLIDO_1: "Apellido",
  APELLIDO_2: null,
};

const ACCOUNT_ROW = {
  ID_APP_USER: "CUENTA.A",
  N_APP_USER: "Cuenta A",
  ID_PERSON: "0001",
  DT_START: "2024-01-01",
  DT_END: null,
  ID_USER_TYPE: "TIPO",
  ID_APP_ROLE_DEF: "ROL_A",
  ID_ORGANIZATION_DEF: "IBER",
  USER_EMAIL: "cuenta@example.test",
  COMENT: null,
  USE_EMAIL_AS_ID: 0,
  PWD_EXPIRED: "1",
  DATE_PWD_EXP: "2030-01-01",
  EACH_DAYS_EXP: 90,
  DAYS_TO_EXP: 15,
  ID_VERIFICATION_METHOD: 0,
  USR_CAN_CHG_PW: "1",
  IS_LOCK: "0",
  SSOWEB_TYPE: 0,
  LOGON_TYPES_FORBIDDEN: null,
  DEBUGGER: 0,
  TRY_CONECT: 0,
  ACTIVATION_CONSENT: 1,
};

/** Devuelve las filas por sentencia; una sentencia sin entrada falla como SQL. */
const deps = (
  responses: Readonly<Record<string, readonly PortalSqlRow[] | Error>>,
  society: Meta4Society = "CYC",
): AppUsersDeps => ({
  getOperationalContext: vi.fn().mockResolvedValue(operationalContext(society)),
  select: vi.fn(async (statement: string) => {
    const response = responses[statement];
    if (response === undefined) throw new Error(`Sentencia no esperada: ${statement}`);
    if (response instanceof Error) throw response;
    return response as never;
  }) as unknown as AppUsersDeps["select"],
});

describe("listAppUserIdentities", () => {
  it("devuelve las cuentas de las personas de la sociedad activa", async () => {
    const result = await listAppUserIdentities(
      AUTH_SESSION,
      deps({ [APP_USERS_BY_SOCIETY]: [IDENTITY_ROW] }),
    );
    expect(result.society).toBe("CYC");
    expect(result.users).toEqual([
      {
        appUserId: "CUENTA.A",
        displayName: "Cuenta A",
        personId: "0001",
        personName: "Nombre Apellido",
      },
    ]);
  });

  it("traduce un fallo de lectura a un error tipado", async () => {
    await expect(
      listAppUserIdentities(AUTH_SESSION, deps({ [APP_USERS_BY_SOCIETY]: new Error("timeout") })),
    ).rejects.toMatchObject({ code: "APP_USERS_FETCH_FAILED" });
  });
});

describe("getAppUserAccount", () => {
  it("compone la ficha con alias y rol por defecto", async () => {
    const account = await getAppUserAccount(
      AUTH_SESSION,
      "CUENTA.A",
      deps({
        [APP_USERS_BY_SOCIETY]: [IDENTITY_ROW],
        [APP_USER_ACCOUNT]: [ACCOUNT_ROW],
        [APP_USER_ALIASES]: [
          { USER_ALIAS: "alias", ID_DOMAIN: "DOM", N_DOMAINESP: "Directorio interno" },
        ],
        [APP_ROLE_NAME]: [{ N_APP_ROLEESP: "Rol A" }],
      }),
    );
    expect(account.personName).toBe("Nombre Apellido");
    expect(account.defaultSociety).toBe("IBER");
    expect(account.defaultRole).toEqual({ id: "ROL_A", name: "Rol A" });
    expect(account.aliases).toEqual([
      { name: "alias", domainId: "DOM", domainName: "Directorio interno" },
    ]);
    expect(account.access.blocked).toEqual({ active: false, raw: "0" });
    expect(account.password.expires).toEqual({ active: true, raw: "1" });
    expect(account.pending).toEqual([PENDING_USER_TYPE_NAME]);
  });

  it("distingue sin alias de una lectura de alias que falla", async () => {
    const base = {
      [APP_USERS_BY_SOCIETY]: [IDENTITY_ROW],
      [APP_USER_ACCOUNT]: [ACCOUNT_ROW],
      [APP_ROLE_NAME]: [{ N_APP_ROLEESP: "Rol A" }],
    };

    const withoutAliases = await getAppUserAccount(
      AUTH_SESSION,
      "CUENTA.A",
      deps({ ...base, [APP_USER_ALIASES]: [] }),
    );
    expect(withoutAliases.aliases).toEqual([]);
    expect(withoutAliases.pending).not.toContain(PENDING_ALIASES);

    const unread = await getAppUserAccount(
      AUTH_SESSION,
      "CUENTA.A",
      deps({ ...base, [APP_USER_ALIASES]: new Error("timeout") }),
    );
    expect(unread.aliases).toBeNull();
    expect(unread.pending).toContain(PENDING_ALIASES);
  });

  it("rechaza una cuenta cuya persona no está en la sociedad activa", async () => {
    await expect(
      getAppUserAccount(
        AUTH_SESSION,
        "CUENTA.OTRA",
        deps({ [APP_USERS_BY_SOCIETY]: [IDENTITY_ROW] }),
      ),
    ).rejects.toMatchObject({ code: "APP_USER_FORBIDDEN" });
  });

  it("avisa cuando la cuenta ya no está en PeopleNet", async () => {
    await expect(
      getAppUserAccount(
        AUTH_SESSION,
        "CUENTA.A",
        deps({ [APP_USERS_BY_SOCIETY]: [IDENTITY_ROW], [APP_USER_ACCOUNT]: [] }),
      ),
    ).rejects.toMatchObject({ code: "APP_USER_NOT_FOUND" });
  });
});

describe("getUserMaintenanceRecord", () => {
  it("agrupa los accesos por sociedad y deja el comentario por perfil pendiente", async () => {
    const record = await getUserMaintenanceRecord(
      AUTH_SESSION,
      "CUENTA.A",
      deps({
        [APP_USERS_BY_SOCIETY]: [IDENTITY_ROW],
        [APP_USER_ACCOUNT]: [ACCOUNT_ROW],
        [APP_USER_PROFILES]: [
          {
            ID_APP_ROLE: "ROL_A",
            ID_ORGANIZATION_US: "CYC",
            DT_START: "2024-01-01",
            DT_END: "2030-12-31",
            N_APP_ROLEESP: "Rol A",
            ID_CATEGORY: "CAT",
            N_CATEGORYESP: "Categoría",
          },
        ],
      }),
    );
    expect(record.defaultProfileId).toBe("ROL_A");
    expect(record.profiles).toHaveLength(1);
    expect(record.profiles[0].isDefault).toBe(true);
    expect(record.profiles[0].societies[0].societyName).toBe("Crédito y Caución");
    expect(record.pending).toEqual([PENDING_PROFILE_COMMENT]);
  });

  it("no inventa pendientes cuando la cuenta no tiene perfiles", async () => {
    const record = await getUserMaintenanceRecord(
      AUTH_SESSION,
      "CUENTA.A",
      deps({
        [APP_USERS_BY_SOCIETY]: [IDENTITY_ROW],
        [APP_USER_ACCOUNT]: [ACCOUNT_ROW],
        [APP_USER_PROFILES]: [],
      }),
    );
    expect(record.profiles).toEqual([]);
    expect(record.pending).toEqual([]);
  });
});
