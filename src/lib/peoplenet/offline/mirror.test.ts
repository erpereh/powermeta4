import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { closeOfflineDatabase } from "./database";
import { forcePeopleNetOffline } from "./mode";
import { createOfflinePool, type OfflinePool } from "./pool";

/**
 * El espejo se construye entero sobre un directorio temporal y se le piden las
 * mismas sentencias que PeopleNet recibe, para comprobar que el esquema, la
 * siembra y la traducción encajan.
 */
let dataDir = "";
let pool: OfflinePool;

const rows = async <Row>(
  statement: string,
  parameters: Record<string, unknown> = {},
): Promise<Row[]> => {
  const request = pool.request();
  for (const [name, value] of Object.entries(parameters)) request.input(name, null, value);
  const result = await request.query<Row>(statement);
  return result.recordset;
};

beforeAll(async () => {
  dataDir = await mkdtemp(path.join(os.tmpdir(), "powermeta4-offline-test-"));
  process.env.POWERMETA4_DATA_DIR = dataDir;
  forcePeopleNetOffline();
  pool = createOfflinePool();
});

afterAll(async () => {
  closeOfflineDatabase();
  forcePeopleNetOffline(false);
  delete process.env.POWERMETA4_DATA_DIR;
  await rm(dataDir, { recursive: true, force: true });
});

describe("espejo local de PeopleNet", () => {
  it("resuelve la matrícula del usuario DEBUG como el login real", async () => {
    const appUser = await rows<{ ID_PERSON: string; ID_ORGANIZATION_DEF: string }>(
      "SELECT ID_PERSON, ID_ORGANIZATION_DEF FROM M4RSC_APPUSER WHERE ID_APP_USER = @username",
      { username: "DEBUG" },
    );
    expect(new Set(appUser.map((row) => row.ID_PERSON))).toEqual(new Set(["90001"]));
  });

  it("da una sola ficha por sociedad, como exige la identidad del portal", async () => {
    const fichas = await rows<{ ID_ORGANIZATION: string }>(
      "SELECT ID_ORGANIZATION FROM M4ORO_EMPLEADOS WHERE ID_EMPLEADO = @employeeId",
      { employeeId: "90001" },
    );
    expect(fichas.map((row) => row.ID_ORGANIZATION).sort()).toEqual(["CYC", "IBER"]);
  });

  it("lista la población de la sociedad y su jerarquía", async () => {
    const people = await rows("SELECT ID_EMPLEADO FROM M4ORO_EMPLEADOS WHERE ID_ORGANIZATION = @o", {
      o: "CYC",
    });
    expect(people.length).toBe(12);
    const team = await rows(
      `WITH TEAM_HR (ID_EMPLEADO, NIVEL) AS (
  SELECT T.ID_EMPLEADO, 1 FROM M4ORO_EMPLEADOS T
  WHERE T.ID_ORGANIZATION = @o AND T.ID_RESPONSABLE = @e AND T.COMPUTA = '1'
    AND T.ID_EMPLEADO <> @e
  UNION ALL
  SELECT T.ID_EMPLEADO, H.NIVEL + 1 FROM M4ORO_EMPLEADOS T
  JOIN TEAM_HR H ON T.ID_RESPONSABLE = H.ID_EMPLEADO
  WHERE T.ID_ORGANIZATION = @o AND T.COMPUTA = '1' AND T.ID_EMPLEADO <> @e AND H.NIVEL < 10
)
SELECT DISTINCT ID_EMPLEADO FROM TEAM_HR`,
      { o: "CYC", e: "90001" },
    );
    expect(team.length).toBe(11);
  });

  it("devuelve las fechas en UTC y el fin de vigencia abierto", async () => {
    const [centre] = await rows<{ SSP_ID_CENT_COSTO: string; DT_START: Date }>(
      `SELECT SSP_ID_CENT_COSTO, DT_START FROM M4SSP_H_HR_CTO_COS
WHERE ID_ORGANIZATION = @o AND SCO_ID_HR = @e AND DT_START <= @today AND DT_END >= @today`,
      { o: "CYC", e: "90001", today: new Date(Date.UTC(2026, 11, 1)) },
    );
    expect(centre?.SSP_ID_CENT_COSTO).toBe("CC100");
    expect(centre?.DT_START).toBeInstanceOf(Date);
    expect(centre?.DT_START.toISOString().slice(0, 10)).toBe("2006-09-01");
  });

  it("cruza los acumulados de la paga con su calendario", async () => {
    const [pay] = await rows<{ SCO_DT_ACCRUED: Date }>(
      `SELECT TOP 1 SCO_DT_ACCRUED FROM M4SCO_HT_PAYS
WHERE ID_ORGANIZATION = @o AND SCO_DT_ACCRUED <= @today ORDER BY SCO_DT_ACCRUED DESC`,
      { o: "CYC", today: new Date(Date.UTC(2026, 11, 1)) },
    );
    expect(pay?.SCO_DT_ACCRUED).toBeInstanceOf(Date);
    const lines = await rows<{ SSP_LIQUIDO: number }>(
      `SELECT A.SSP_LIQUIDO FROM M4CSP_AC_HR_PERIOD B
JOIN M4SCO_AC_HR_PERIOD A ON A.ID_CURRENCY = B.ID_CURRENCY AND A.SCO_DT_ALLOC = B.SCO_DT_ALLOC
 AND A.SCO_DT_PAYMENT = B.SCO_DT_PAYMENT AND A.SCO_ID_HR = B.SCO_ID_HR
 AND A.SCO_OR_HR_PERIOD = B.SCO_OR_HR_PERIOD
WHERE A.ID_ORGANIZATION = @o AND B.SCO_ID_HR = @e AND B.SCO_DT_PAYMENT = @payment
  AND A.SCO_IND_MAIN_CURR = 1`,
      { o: "CYC", e: "90002", payment: pay?.SCO_DT_ACCRUED },
    );
    expect(lines.length).toBeGreaterThan(0);
    expect(lines[0]?.SSP_LIQUIDO).toBeGreaterThan(0);
  });

  it("reproduce INFORMATION_SCHEMA y la máscara del rol", async () => {
    const columns = await rows(
      `SELECT TABLE_NAME, COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME IN ('M4SCO_AC_HR_PERIOD', 'M4CSP_AC_HR_PERIOD')`,
    );
    expect(columns.length).toBeGreaterThan(100);
    const mask = await rows(
      "SELECT TOP 1 l.ID_OBJECT FROM M4RDC_SEC_LOBJ l WHERE l.ID_RSM = @mask AND l.ID_OBJECT = @object AND l.MASK_INS = 1",
      { mask: "RSMDEBUG", object: "STD_PERSON" },
    );
    expect(mask.length).toBe(1);
  });

  it("deshace el ensayo y numera la auditoría como una secuencia", async () => {
    const transaction = pool.transaction();
    await transaction.begin();
    const insert = transaction.request();
    insert.input("org", null, "CYC");
    await insert.query(
      `INSERT INTO AUC_HR_ROLE (ID_EXECUTION, ID_ORGANIZATION, ID_ORDER, SCO_ID_HR, ID_TYPE)
VALUES (1, @org, 1, '90002', 'I')`,
    );
    const [inside] = (
      await transaction.request().query<{ total: number }>(
        "SELECT COUNT(*) AS total FROM AUC_HR_ROLE",
      )
    ).recordset;
    expect(Number(inside?.total)).toBe(1);
    await transaction.rollback();
    const [outside] = await rows<{ total: number }>("SELECT COUNT(*) AS total FROM AUC_HR_ROLE");
    expect(Number(outside?.total)).toBe(0);

    const first = await rows<{ id: number }>("SELECT NEXT VALUE FOR [M4RDC_SEQUENCE] AS id");
    const second = await rows<{ id: number }>("SELECT NEXT VALUE FOR [M4RDC_SEQUENCE] AS id");
    expect(Number(second[0]?.id)).toBe(Number(first[0]?.id) + 1);
  });

  it("crea vacía una tabla que el diccionario no traía en lugar de fallar", async () => {
    const result = await rows("SELECT * FROM M4XXX_TABLA_QUE_NO_EXISTE");
    expect(result).toEqual([]);
  });
});
