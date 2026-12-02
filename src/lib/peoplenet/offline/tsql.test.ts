import { describe, expect, it } from "vitest";

import {
  OfflineSqlUnsupportedError,
  referencedParameters,
  sequenceRequest,
  translateTSql,
} from "./tsql";

const translate = (statement: string): string =>
  translateTSql(statement, { informationSchemaTable: "INFORMATION_SCHEMA_COLUMNS" });

describe("traducción de T-SQL para el espejo local", () => {
  it("convierte TOP en LIMIT en el ámbito de su SELECT", () => {
    expect(translate("SELECT TOP 5 A FROM T WHERE A = @a ORDER BY A")).toBe(
      "SELECT A FROM T WHERE A = @a ORDER BY A LIMIT 5",
    );
    expect(translate("SELECT (SELECT TOP 1 B FROM U) AS B, A FROM T")).toBe(
      "SELECT (SELECT B FROM U LIMIT 1) AS B, A FROM T",
    );
  });

  it("traduce CONVERT de fecha por estilo y CONVERT de texto con CAST", () => {
    expect(translate("SELECT CONVERT(varchar(10), A.DT, 23) AS D FROM T A")).toContain(
      "substr(CAST(A.DT AS TEXT), 1, 10)",
    );
    expect(translate("SELECT CONVERT(varchar(19), A.DT, 120) AS D FROM T A")).toContain(
      "substr(CAST(A.DT AS TEXT), 1, 19)",
    );
    expect(translate("SELECT CONVERT(varchar(100), SUM(A.N)) AS N FROM T A")).toContain(
      "CAST(SUM(A.N) AS TEXT)",
    );
  });

  it("no deja que CAST a DATE pierda la fecha por afinidad numérica", () => {
    expect(translate("SELECT CAST(GETDATE() AS date) AS D")).toBe(
      "SELECT substr(CAST(GETDATE() AS TEXT), 1, 10) AS D",
    );
  });

  it("cambia ISNULL, los literales ODBC y la concatenación con +", () => {
    expect(translate("SELECT ISNULL(A, B) FROM T")).toBe("SELECT IFNULL(A, B) FROM T");
    expect(translate("SELECT A FROM T WHERE DT >= {d '4000-01-01'}")).toBe(
      "SELECT A FROM T WHERE DT >= '4000-01-01'",
    );
    expect(translate("SELECT A.N + ' ' + A.S AS NAME FROM T A")).toBe(
      "SELECT A.N || ' ' || A.S AS NAME FROM T A",
    );
    expect(translate("SELECT H.NIVEL + 1 AS N FROM T H")).toBe("SELECT H.NIVEL + 1 AS N FROM T H");
  });

  it("traduce OUTER APPLY a un LEFT JOIN con subconsulta correlacionada", () => {
    const translated = translate(
      `SELECT A.X, H.Y FROM STD_HR_LANG A
OUTER APPLY (SELECT TOP 1 * FROM STD_HT_HR_LANG X
  WHERE X.STD_ID_HR = A.STD_ID_HR
  ORDER BY X.STD_DT_START DESC) H
WHERE A.STD_ID_HR = @employeeId`,
    );
    expect(translated).toContain("LEFT JOIN STD_HT_HR_LANG H ON H.rowid = (SELECT X.rowid");
    expect(translated).toContain("ORDER BY X.STD_DT_START DESC LIMIT 1)");
    expect(translated).not.toMatch(/APPLY/i);
  });

  it("traduce CROSS APPLY como JOIN", () => {
    expect(
      translate(
        "SELECT O.A FROM M4ORO_EMPLEADOS O CROSS APPLY (SELECT TOP 1 X.* FROM M4SCO_H_SAL_DATA X WHERE X.SCO_ID_HR = O.ID_EMPLEADO) S",
      ),
    ).toContain("JOIN M4SCO_H_SAL_DATA S ON S.rowid = (SELECT X.rowid");
  });

  it("traduce DATEPART, EOMONTH y DATEFROMPARTS", () => {
    expect(translate("SELECT DATEPART(YY, A.DT) AS Y FROM T A")).toBe(
      "SELECT YEAR(A.DT) AS Y FROM T A",
    );
    expect(translate("SELECT EOMONTH(A.DT) AS E FROM T A")).toContain("'+1 month', '-1 day'");
    expect(translate("SELECT DATEFROMPARTS(2026, 3, 1) AS D")).toContain("printf('%04d-%02d-%02d'");
  });

  it("apunta el catálogo de columnas al espejo y hace recursivos los CTE", () => {
    expect(translate("SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS")).toBe(
      "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA_COLUMNS",
    );
    expect(translate("WITH T (A) AS (SELECT 1) SELECT A FROM T")).toBe(
      "WITH RECURSIVE T (A) AS (SELECT 1) SELECT A FROM T",
    );
  });

  it("descarta las pistas de bloqueo de SQL Server", () => {
    expect(translate("SELECT COUNT(*) AS N FROM [STD_PERSON] WITH (UPDLOCK, HOLDLOCK)")).toBe(
      "SELECT COUNT(*) AS N FROM [STD_PERSON]",
    );
  });

  it("reconoce la petición de secuencia y los parámetros citados", () => {
    expect(sequenceRequest("SELECT NEXT VALUE FOR [M4RDC_SEQUENCE] AS id")).toBe("M4RDC_SEQUENCE");
    expect(sequenceRequest("SELECT 1")).toBeNull();
    expect([...referencedParameters("SELECT A FROM T WHERE B = @one AND C = @two")]).toEqual([
      "one",
      "two",
    ]);
    expect([...referencedParameters("SELECT '@noEsParametro' AS A")]).toEqual([]);
  });

  it("rechaza lo que no sabe reproducir en lugar de inventar datos", () => {
    expect(() => translate("SELECT A FROM T PIVOT (SUM(B) FOR C IN ([1])) P")).toThrow(
      OfflineSqlUnsupportedError,
    );
    expect(() => translate("SELECT A FROM T CROSS APPLY (SELECT 1 AS B) X")).toThrow(
      OfflineSqlUnsupportedError,
    );
  });
});
