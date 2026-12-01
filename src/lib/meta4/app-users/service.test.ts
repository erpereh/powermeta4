import { describe, expect, it, vi } from "vitest";

import type { ResolvedAuthSession } from "@/lib/auth/service";
import type { Meta4Society } from "@/lib/meta4/societies";
import type { PortalSqlRow } from "@/lib/portal/peoplenet/query";

import { PENDING_ALIASES, PENDING_LOGON_FORBIDDEN, PENDING_PROFILE_COMMENT } from "./mapper";
import {
  getAppUserAccount,
  getImpersonationAuthorization,
  getUserMaintenanceRecord,
  listAppUserIdentities,
  type AppUsersDeps,
} from "./service";
import {
  APP_USER_ACCOUNT,
  APP_USER_ALIASES,
  APP_USER_LOGON_FORBIDDEN,
  APP_USER_PROFILES,
  APP_USERS_BY_SOCIETY,
  IMPERSONATION_CURRENT,
  IMPERSONATION_DEBUG_USERS,
  IMPERSONATION_TARGETS,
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
  ...IDENTITY_ROW,
  DT_START: "2024-01-01",
  DT_END: null,
  ID_USER_TYPE: "Person",
  N_USR_TYPEESP: null,
  N_USR_TYPEENG: "Person",
  ID_APP_ROLE_DEF: "ROL_A",
  N_APP_ROLEESP: "Rol A",
  N_APP_ROLEENG: null,
  ID_PROFILE: "PERFIL_A",
  ID_ORGANIZATION: null,
  NM_ORGANIZATIONESP: null,
  NM_ORGANIZATIONENG: null,
  ID_ORGANIZATION_DEF: "IBER",
  NM_ORGANIZATION_DEFESP: "Iberinform",
  NM_ORGANIZATION_DEFENG: null,
  USER_EMAIL: "cuenta@example.test",
  COMENT: null,
  USE_EMAIL_AS_ID: 0,
  IS_GENERIC_USER: null,
  ID_ROL_TYPE: 3,
  HR_INSIGHTS_AUTH_LEVEL: null,
  PWD_EXPIRED: "1",
  DATE_PWD_EXP: "2030-01-01",
  DATE_PWD_CHG: "2026-01-15",
  EACH_DAYS_EXP: 90,
  DAYS_TO_EXP: 15,
  USR_CAN_CHG_PW: "1",
  ID_VERIFICATION_METHOD: 0,
  SSOWEB_TYPE: null,
  LOGON_TYPES_FORBIDDEN: "1",
  ACTIVATION_CONSENT: 1,
  IS_LOCK: "0",
  DEBUGGER: 0,
  TRY_CONECT: 0,
  WTRY_CONNECT: 0,
  MAX_SESSIONS: 2,
  INACTIVITY_RESET: null,
  DATE_LAST_CON: new Date("2026-02-03T10:20:30.000Z"),
  ID_RSM_LAST_CON: "RSM",
  ID_APP_RLE_LST_CN: "ROL_A",
  TRY_CONCT_LST_CN: 1,
  SUCCESS_LAST_CON: "1",
  DATE_CON: null,
  ID_RSM_CON: null,
  ID_APP_ROLE_CON: null,
  TRY_CONNECT_CON: null,
  SUCCESS_CON: null,
};

const PROFILE_ROW = {
  ID_APP_ROLE: "ROL_A",
  ID_ORGANIZATION_US: "CYC",
  DT_START: "2024-01-01",
  DT_END: "2030-12-31",
  N_APP_ROLEESP: "Rol A",
  N_APP_ROLEENG: null,
  ID_CATEGORY: "CAT",
  ID_PROFILE: "PERFIL_A",
  N_CATEGORYESP: "Categoría",
  N_CATEGORYENG: null,
  NM_ORGANIZATIONESP: "Atradius Crédito y Caución",
  NM_ORGANIZATIONENG: null,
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

const ACCOUNT_READS = {
  [APP_USERS_BY_SOCIETY]: [IDENTITY_ROW],
  [APP_USER_ACCOUNT]: [ACCOUNT_ROW],
  [APP_USER_ALIASES]: [],
  [APP_USER_LOGON_FORBIDDEN]: [],
} satisfies Record<string, readonly PortalSqlRow[]>;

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
  it("compone la ficha con los campos que lee PeopleNet", async () => {
    const account = await getAppUserAccount(
      AUTH_SESSION,
      "CUENTA.A",
      deps({
        ...ACCOUNT_READS,
        [APP_USER_ALIASES]: [
          { USER_ALIAS: "alias", ID_DOMAIN: "DOM", N_DOMAINESP: "Directorio interno" },
        ],
        [APP_USER_LOGON_FORBIDDEN]: [{ ID_LOGON_TYPE: 0, ID_CLIENT_TYPE_GROUP: 2 }],
      }),
    );
    expect(account.personName).toBe("Nombre Apellido");
    expect(account.userTypeName).toBe("Person");
    expect(account.defaultRole).toEqual({ id: "ROL_A", name: "Rol A", profileId: "PERFIL_A" });
    expect(account.society).toBeNull();
    expect(account.defaultSociety).toEqual({ id: "IBER", name: "Iberinform" });
    expect(account.aliases).toEqual([
      { name: "alias", domainId: "DOM", domainName: "Directorio interno" },
    ]);
    expect(account.access.blocked).toEqual({ active: false, raw: "0" });
    expect(account.access.logonTypesForbiddenCode).toBe("1");
    expect(account.access.logonForbidden).toEqual([{ logonType: "0", clientTypeGroup: "2" }]);
    expect(account.password.expires).toEqual({ active: true, raw: "1" });
    expect(account.password.verificationMethodCode).toBe("0");
    expect(account.roleTypeCode).toBe("3");
    expect(account.connections.last.at).toBe("2026-02-03T10:20:30.000Z");
    expect(account.connections.current.at).toBeNull();
    expect(account.pending).toEqual([]);
  });

  it("distingue sin alias de una lectura de alias que falla", async () => {
    const withoutAliases = await getAppUserAccount(AUTH_SESSION, "CUENTA.A", deps(ACCOUNT_READS));
    expect(withoutAliases.aliases).toEqual([]);
    expect(withoutAliases.pending).not.toContain(PENDING_ALIASES);

    const unread = await getAppUserAccount(
      AUTH_SESSION,
      "CUENTA.A",
      deps({ ...ACCOUNT_READS, [APP_USER_ALIASES]: new Error("timeout") }),
    );
    expect(unread.aliases).toBeNull();
    expect(unread.pending).toContain(PENDING_ALIASES);
  });

  it("deja pendientes los tipos de conexión prohibidos si no se pueden leer", async () => {
    const account = await getAppUserAccount(
      AUTH_SESSION,
      "CUENTA.A",
      deps({ ...ACCOUNT_READS, [APP_USER_LOGON_FORBIDDEN]: new Error("timeout") }),
    );
    expect(account.access.logonForbidden).toBeNull();
    expect(account.pending).toContain(PENDING_LOGON_FORBIDDEN);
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
      deps({ ...ACCOUNT_READS, [APP_USER_PROFILES]: [PROFILE_ROW] }),
    );
    expect(record.defaultRole).toEqual({ id: "ROL_A", name: "Rol A", profileId: "PERFIL_A" });
    expect(record.profiles).toHaveLength(1);
    expect(record.profiles[0].isDefault).toBe(true);
    expect(record.profiles[0].societies[0].societyName).toBe("Atradius Crédito y Caución");
    expect(record.maxSessions).toBe("2");
    expect(record.pending).toEqual([PENDING_PROFILE_COMMENT]);
  });

  it("no inventa pendientes cuando la cuenta no tiene perfiles", async () => {
    const record = await getUserMaintenanceRecord(
      AUTH_SESSION,
      "CUENTA.A",
      deps({ ...ACCOUNT_READS, [APP_USER_PROFILES]: [] }),
    );
    expect(record.profiles).toEqual([]);
    expect(record.aliases).toEqual([]);
    expect(record.pending).toEqual([]);
  });
});

describe("getImpersonationAuthorization", () => {
  it("devuelve los usuarios autorizados, los de depuración y la identidad en curso", async () => {
    const authorization = await getImpersonationAuthorization(
      AUTH_SESSION,
      deps({
        [IMPERSONATION_TARGETS]: [
          {
            ID_IMPERSONATE_USER: "CUENTA.B",
            ID_APP_USER: "CUENTA.B",
            N_APP_USER: "Cuenta B",
            ID_PERSON: "0002",
            ID_ORGANIZATION_DEF: "CYC",
            NOMBRE: "Otro",
            APELLIDO_1: "Apellido",
            APELLIDO_2: null,
            ID_ORGANIZATION: "CYC",
          },
          {
            ID_IMPERSONATE_USER: "CUENTA.C",
            ID_APP_USER: "CUENTA.C",
            N_APP_USER: "Cuenta C",
            ID_PERSON: "0003",
            ID_ORGANIZATION_DEF: "IBER",
            NOMBRE: "Tercero",
            APELLIDO_1: "Apellido",
            APELLIDO_2: null,
            ID_ORGANIZATION: "IBER",
          },
        ],
        [IMPERSONATION_DEBUG_USERS]: [{ ID_DEBUG_USER: "DEPURA" }],
        [IMPERSONATION_CURRENT]: [
          { ID_DEBUG_USER: "DEPURA", ID_IMPERS_USER: "CUENTA.B", REASON: "soporte" },
        ],
      }),
    );
    expect(authorization.appUserId).toBe("user");
    expect(authorization.targets.map(({ inActiveSociety }) => inActiveSociety)).toEqual([
      true,
      false,
    ]);
    expect(authorization.debugUsers).toEqual(["DEPURA"]);
    expect(authorization.current).toEqual([
      { debugUser: "DEPURA", impersonatedUser: "CUENTA.B", reason: "soporte" },
    ]);
  });

  it("sin filas no autoriza ninguna suplantación", async () => {
    const authorization = await getImpersonationAuthorization(
      AUTH_SESSION,
      deps({
        [IMPERSONATION_TARGETS]: [],
        [IMPERSONATION_DEBUG_USERS]: [],
        [IMPERSONATION_CURRENT]: [],
      }),
    );
    expect(authorization.targets).toEqual([]);
    expect(authorization.debugUsers).toEqual([]);
    expect(authorization.current).toEqual([]);
  });

  it("traduce un fallo de lectura a un error tipado", async () => {
    await expect(
      getImpersonationAuthorization(
        AUTH_SESSION,
        deps({
          [IMPERSONATION_TARGETS]: new Error("timeout"),
          [IMPERSONATION_DEBUG_USERS]: [],
          [IMPERSONATION_CURRENT]: [],
        }),
      ),
    ).rejects.toMatchObject({ code: "APP_USERS_FETCH_FAILED" });
  });
});
