/**
 * Comprueba el espejo local de PeopleNet del modo DEBUG. Construye la base
 * local, la siembra y ejecuta las lecturas reales de powermeta4 contra ella.
 * Solo imprime recuentos y el primer error de cada lectura: nunca filas.
 *
 *   npm run peoplenet:offline-check
 */
const environment = process.env as Record<string, string | undefined>;
environment.NODE_ENV ??= "development";
environment.POWERMETA4_DEBUG_AUTH ??= "true";

const main = async (): Promise<void> => {
  const { forcePeopleNetOffline } = await import("@/lib/peoplenet/offline/mode");
  forcePeopleNetOffline();
  const { getOfflineDatabase, offlineDatabasePath } = await import(
    "@/lib/peoplenet/offline/database"
  );
  const database = getOfflineDatabase();
  console.log(`espejo: ${offlineDatabasePath()}`);

  const { OFFLINE_TABLES } = await import("@/lib/peoplenet/offline/schema");
  let empty = 0;
  let rows = 0;
  for (const table of OFFLINE_TABLES.values()) {
    const row = database.prepare(`SELECT COUNT(*) AS total FROM "${table.name}"`).get() as {
      total: number;
    };
    rows += Number(row.total);
    if (Number(row.total) === 0) empty += 1;
  }
  console.log(`tablas: ${OFFLINE_TABLES.size}, filas sembradas: ${rows}, vacías: ${empty}`);

  const { createOfflinePool } = await import("@/lib/peoplenet/offline/pool");
  const pool = createOfflinePool();
  const checks: readonly (readonly [string, string, Record<string, unknown>])[] = [
    [
      "usuario de aplicación",
      "SELECT ID_PERSON, ID_ORGANIZATION_DEF FROM M4RSC_APPUSER WHERE ID_APP_USER = @username",
      { username: "DEBUG" },
    ],
    [
      "ficha ORO",
      "SELECT ID_EMPLEADO, NOMBRE, APELLIDO_1, ID_ORGANIZATION FROM M4ORO_EMPLEADOS WHERE ID_EMPLEADO = @employeeId",
      { employeeId: "90001" },
    ],
    [
      "centro de coste",
      `SELECT SSP_ID_CENT_COSTO, DT_START FROM M4SSP_H_HR_CTO_COS
WHERE ID_ORGANIZATION = @organization AND SCO_ID_HR = @employeeId
  AND DT_START <= @today AND DT_END >= @today ORDER BY DT_START DESC`,
      { organization: "CYC", employeeId: "90001", today: new Date("2026-12-01") },
    ],
    [
      "listado de personas",
      "SELECT ID_EMPLEADO, CLAVE_SELF, NOMBRE, APELLIDO_1, APELLIDO_2, DT_LAST_UPDATE FROM M4ORO_EMPLEADOS WHERE ID_ORGANIZATION = @organization",
      { organization: "CYC" },
    ],
    [
      "TOP y CONVERT",
      "SELECT TOP 2 CONVERT(varchar(10), FEC_ALTA_EMPLEADO, 23) AS alta, CONVERT(varchar(19), DT_LAST_UPDATE, 120) AS visto FROM M4ORO_EMPLEADOS WHERE ID_ORGANIZATION = @organization",
      { organization: "CYC" },
    ],
    [
      "jerarquía del equipo",
      `WITH TEAM_HR (ID_EMPLEADO, NIVEL) AS (
  SELECT T.ID_EMPLEADO, 1 FROM M4ORO_EMPLEADOS T
  WHERE T.ID_ORGANIZATION = @organization AND T.ID_RESPONSABLE = @employeeId
    AND T.COMPUTA = '1' AND T.ID_EMPLEADO <> @employeeId
  UNION ALL
  SELECT T.ID_EMPLEADO, H.NIVEL + 1 FROM M4ORO_EMPLEADOS T
  JOIN TEAM_HR H ON T.ID_RESPONSABLE = H.ID_EMPLEADO
  WHERE T.ID_ORGANIZATION = @organization AND T.COMPUTA = '1'
    AND T.ID_EMPLEADO <> @employeeId AND H.NIVEL < 10
)
SELECT DISTINCT ID_EMPLEADO FROM TEAM_HR`,
      { organization: "CYC", employeeId: "90001" },
    ],
    [
      "columnas de acumulados",
      `SELECT TABLE_NAME, COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME IN ('M4CSP_AC_HR_PERIOD', 'M4SCO_AC_HR_PERIOD')`,
      {},
    ],
    ["base de datos", "SELECT DB_NAME() AS DATABASE_NAME", {}],
    [
      "máscara del rol",
      "SELECT TOP 1 l.ID_OBJECT FROM M4RDC_SEC_LOBJ l WHERE l.ID_RSM = @mask AND l.ID_OBJECT = @object AND l.MASK_INS = 1",
      { mask: "RSMDEBUG", object: "STD_PERSON" },
    ],
    [
      "contador del alta",
      `SELECT SCO_ID_PROCESS AS process, SCO_SEQUENCE AS sequence FROM M4CSP_BLOCK_SEQ
WHERE ID_ORGANIZATION = @organization AND SCO_ID_PROCESS IN ('STD_PERSON', 'STD_PERSON_BEC')`,
      { organization: "CYC" },
    ],
    ["secuencia de auditoría", "SELECT NEXT VALUE FOR [M4RDC_SEQUENCE] AS id", {}],
  ];

  let failed = 0;
  for (const [label, statement, parameters] of checks) {
    const request = pool.request();
    for (const [name, value] of Object.entries(parameters)) request.input(name, null, value);
    try {
      const result = await request.query(statement);
      console.log(`  ok   ${label}: ${result.recordset.length} filas`);
    } catch (error) {
      failed += 1;
      console.log(`  FALLA ${label}: ${error instanceof Error ? error.message : "desconocido"}`);
    }
  }
  console.log(failed === 0 ? "todas las lecturas de muestra responden" : `${failed} lecturas fallan`);

  console.log("");
  console.log("lectores reales de powermeta4:");
  const readers: readonly (readonly [string, () => Promise<unknown>])[] = [
    [
      "login · perfil y sociedades",
      async () =>
        (await import("@/lib/peoplenet/user-profile")).lookupMeta4SocietyProfilesFromDatabase({
          username: "DEBUG",
        }),
    ],
    [
      "personas · listado",
      async () => (await import("@/lib/peoplenet/employees")).listEmployeesByOrganization("CYC"),
    ],
    [
      "personas · ficha",
      async () =>
        (await import("@/lib/peoplenet/employee-detail")).getPeopleNetEmployeeDetail(
          "90002",
          "CYC",
        ),
    ],
    [
      "alta · catálogos",
      async () => (await import("@/lib/meta4/hire/catalog-queries")).loadHireCatalogs("CYC"),
    ],
    [
      "alta · contadores",
      async () => (await import("@/lib/meta4/hire/existing-people")).readHireCounters("CYC"),
    ],
    [
      "nómina · pagas",
      async () =>
        (await import("@/lib/peoplenet/payroll-receipt")).listPayrollPays("CYC", "2026-12-01"),
    ],
    [
      "nómina · recibos",
      async () => {
        const receipts = await import("@/lib/peoplenet/payroll-receipt");
        const pays = await receipts.listPayrollPays("CYC", "2026-12-01");
        const pay = pays[0];
        if (!pay) return [];
        return receipts.getPayrollReceipts({
          organization: "CYC",
          employeeId: "90002",
          paymentDate: pay.paymentDate,
          paymentType: "current",
          currency: { mode: "calculation" },
        });
      },
    ],
    [
      "informe quinquenal",
      async () =>
        (await import("@/lib/peoplenet/quinquenal")).getQuinquenalReport({
          organization: "CYC",
          today: "2026-12-01",
        } as never),
    ],
    [
      "informe Primavera",
      async () =>
        (await import("@/lib/peoplenet/primavera")).getPrimaveraReport("CYC", {
          year: 2026,
          months: [1, 2],
        } as never),
    ],
    [
      "resultados de nómina",
      async () => (await import("@/lib/peoplenet/payroll-reports")).listPayrollReportRuns("CYC"),
    ],
    [
      "registro retributivo",
      async () =>
        (
          await import("@/features/registro-retributivo/peoplenet/registro-query")
        ).loadRegistroFromPeopleNet({ organization: "CYC", from: "2026-01-01", to: "2026-03-31" }),
    ],
  ];
  let readerFailures = 0;
  for (const [label, run] of readers) {
    try {
      const value = await run();
      const size = Array.isArray(value)
        ? `${value.length} filas`
        : value instanceof Map
          ? `${value.size} entradas`
          : value && typeof value === "object"
            ? `${Object.keys(value).length} claves`
            : String(value);
      console.log(`  ok   ${label}: ${size}`);
    } catch (error) {
      readerFailures += 1;
      console.log(`  FALLA ${label}: ${error instanceof Error ? error.message : "desconocido"}`);
    }
  }
  console.log(
    readerFailures === 0
      ? "todos los lectores responden"
      : `${readerFailures} lectores fallan`,
  );

  // Sesión y contexto del portal equivalentes a los que resuelve el servidor
  // con la sesión DEBUG, para ejecutar las pantallas sin navegador.
  const auth = {
    sessionId: "offline-check",
    cookieHash: "offline-check",
    authContext: {
      mode: "meta4" as const,
      username: "DEBUG",
      canUseMeta4: true,
      societyCode: "CYC" as const,
      availableSocieties: ["CYC" as const, "IBER" as const],
      offline: true,
    },
    expiresAt: new Date(Date.now() + 3_600_000),
    lastValidatedAt: null,
  };
  const operational = async () => ({
    mode: "meta4" as const,
    username: "DEBUG",
    society: "CYC" as const,
    companyId: "offline-check",
    jSessionId: "offline-check",
  });

  console.log("");
  console.log("pantallas con sesión DEBUG:");
  const screens: readonly (readonly [string, () => Promise<unknown>])[] = [
    [
      "usuarios de aplicación · listado",
      async () =>
        (await import("@/lib/meta4/app-users/service")).listAppUserIdentities(auth, {
          getOperationalContext: operational,
        }),
    ],
    [
      "usuarios de aplicación · catálogos",
      async () => (await import("@/lib/meta4/app-users/service")).getAppUserCatalogs(),
    ],
    [
      "usuarios de aplicación · ficha",
      async () =>
        (await import("@/lib/meta4/app-users/service")).getAppUserEditor(auth, "DEBUG", {
          getOperationalContext: operational,
        }),
    ],
    [
      "mantenimiento de usuarios · ficha",
      async () =>
        (await import("@/lib/meta4/app-users/maintenance-service")).getUserMaintenanceEditor(
          auth,
          "DEBUG",
          { getOperationalContext: operational },
        ),
    ],
    [
      "impersonarse · ficha",
      async () =>
        (await import("@/lib/meta4/app-users/impersonation-service")).getImpersonationEditor(auth, {
          getOperationalContext: operational,
        }),
    ],
    [
      "cambio de puesto · situación",
      async () =>
        (await import("@/lib/meta4/job-change/service")).getJobChangeSituation(auth, "90002"),
    ],
  ];
  let screenFailures = 0;
  for (const [label, run] of screens) {
    try {
      const value = (await run()) as { status?: string; message?: string; ok?: boolean };
      const detail =
        value && typeof value === "object"
          ? (value.status ?? (value.ok === false ? `ok=false: ${value.message ?? ""}` : "ok"))
          : String(value);
      console.log(`  ok   ${label}: ${detail}`);
    } catch (error) {
      screenFailures += 1;
      console.log(`  FALLA ${label}: ${error instanceof Error ? error.message : "desconocido"}`);
    }
  }

  const { runPortalSelect, organizationParam, employeeParam } = await import(
    "@/lib/portal/peoplenet/query"
  );
  const today = { type: "date" as const, value: new Date("2026-12-01T00:00:00.000Z") };
  const utc = (iso: string) => new Date(`${iso}T00:00:00.000Z`);
  /** Todos los parámetros que usan las sentencias; el espejo ignora los que sobran. */
  const everyParameter = {
    organization: organizationParam("CYC"),
    employeeId: employeeParam("90001"),
    today,
    paymentDate: { type: "date" as const, value: utc("2026-11-30") },
    previousDate: { type: "date" as const, value: utc("2026-10-31") },
    adjustmentDate: { type: "date" as const, value: utc("2026-11-05") },
    correctionDate: { type: "datetime" as const, value: utc("2026-11-30") },
    frequency: { type: "varchar" as const, length: 3, value: "MES" },
    periodStart: { type: "date" as const, value: utc("2026-11-01") },
    periodEnd: { type: "date" as const, value: utc("2026-12-01") },
  };

  console.log("");
  console.log("sentencias del cuadre de nómina:");
  const { TELEWORK_SQL, EXCESS_SQL } = await import(
    "@/lib/payroll-reconciliation/automatic-sql"
  );
  const { EXTRA_PAY_SQL, EXTRA_PAY_APPLIED_SQL, EXTRA_PRICE_SQL } = await import(
    "@/lib/payroll-reconciliation/extra-pay-sql"
  );
  const reconciliation: Record<string, unknown> = {
    ...TELEWORK_SQL,
    ...EXCESS_SQL,
    ...EXTRA_PAY_SQL,
    ...EXTRA_PRICE_SQL,
    applied: EXTRA_PAY_APPLIED_SQL,
  };
  let okReconciliation = 0;
  let totalReconciliation = 0;
  const reconciliationProblems: string[] = [];
  for (const [name, statement] of Object.entries(reconciliation)) {
    if (typeof statement !== "string") continue;
    totalReconciliation += 1;
    try {
      await runPortalSelect(statement, everyParameter);
      okReconciliation += 1;
    } catch (error) {
      reconciliationProblems.push(
        `${name}: ${error instanceof Error ? error.message : "desconocido"}`,
      );
    }
  }
  console.log(`  ${okReconciliation}/${totalReconciliation} sentencias responden`);
  for (const problem of reconciliationProblems.slice(0, 10)) console.log(`  FALLA ${problem}`);

  console.log("");
  console.log("escrituras en el espejo (ensayo y grabación):");
  const writePool = createOfflinePool();
  try {
    const transaction = writePool.transaction();
    await transaction.begin();
    const insert = transaction.request();
    insert.input("org", null, "CYC");
    insert.input("hr", null, "90002");
    await insert.query(
      `INSERT INTO AUC_HR_ROLE (ID_EXECUTION, ID_ORGANIZATION, ID_ORDER, SCO_ID_HR, ID_TYPE)
VALUES (1, @org, 1, @hr, 'I')`,
    );
    const inside = await transaction
      .request()
      .query<{ total: number }>("SELECT COUNT(*) AS total FROM AUC_HR_ROLE");
    await transaction.rollback();
    const outside = await writePool
      .request()
      .query<{ total: number }>("SELECT COUNT(*) AS total FROM AUC_HR_ROLE");
    const sequence = await writePool
      .request()
      .query<{ id: number }>("SELECT NEXT VALUE FOR [M4RDC_SEQUENCE] AS id");
    console.log(
      `  ok   ensayo: ${inside.recordset[0]?.total ?? 0} fila dentro de la transacción, ${
        outside.recordset[0]?.total ?? 0
      } después del ROLLBACK; secuencia ${sequence.recordset[0]?.id ?? "?"}`,
    );
  } catch (error) {
    console.log(`  FALLA ensayo: ${error instanceof Error ? error.message : "desconocido"}`);
  }

  console.log("");
  console.log("apartados del portal (sentencias del registro):");
  const { PORTAL_FEATURES } = await import("@/lib/portal/registry");
  const { withTeamScope } = await import("@/lib/portal/data/team-scope");
  let consults = 0;
  let okConsults = 0;
  const problems = new Map<string, string>();
  for (const feature of PORTAL_FEATURES) {
    for (const section of feature.sections ?? []) {
      if (section.kind !== "consult") continue;
      const query = section.consult.query;
      if (!query) continue;
      consults += 1;
      const parameters = {
        organization: organizationParam("CYC"),
        today,
        ...(query.scope === "society" ? {} : { employeeId: employeeParam("90001") }),
      };
      try {
        await runPortalSelect(
          query.scope === "team" ? withTeamScope(query.statement) : query.statement,
          parameters,
        );
        okConsults += 1;
      } catch (error) {
        problems.set(
          `${feature.id}·${section.consult.id}`,
          error instanceof Error ? error.message : "desconocido",
        );
      }
    }
  }
  console.log(`  ${okConsults}/${consults} sentencias del portal responden`);
  for (const [id, message] of [...problems].slice(0, 20)) console.log(`  FALLA ${id}: ${message}`);
  console.log("");
  console.log("sentencias de proyecciones y certificados:");
  const { PROJECTION_SQL, PROJECTION_SOCIETY_SQL, PROJECTION_TEAM_SQL } = await import(
    "@/lib/portal/registry/sql/projections"
  );
  const { CERTIFICATE_SQL } = await import("@/lib/portal/registry/sql/certificates");
  const reportParameters = {
    ...everyParameter,
    year: { type: "int" as const, value: 2026 },
    period: { type: "varchar" as const, length: 12, value: "2026" },
    targetId: employeeParam("90002"),
  };
  const reports: Record<string, unknown> = {
    ...PROJECTION_SQL,
    ...PROJECTION_SOCIETY_SQL,
    ...PROJECTION_TEAM_SQL,
    ...CERTIFICATE_SQL,
  };
  let okReports = 0;
  let totalReports = 0;
  const reportProblems: string[] = [];
  for (const [name, entry] of Object.entries(reports)) {
    const statement =
      typeof entry === "string"
        ? entry
        : ((entry as { statement?: unknown } | null)?.statement as string | undefined);
    if (typeof statement !== "string") continue;
    totalReports += 1;
    try {
      await runPortalSelect(
        statement.includes("IN (@team)") ? withTeamScope(statement) : statement,
        reportParameters,
      );
      okReports += 1;
    } catch (error) {
      reportProblems.push(`${name}: ${error instanceof Error ? error.message : "desconocido"}`);
    }
  }
  console.log(`  ${okReports}/${totalReports} sentencias responden`);
  for (const problem of reportProblems.slice(0, 10)) console.log(`  FALLA ${problem}`);

  console.log("");
  console.log("sesión DEBUG completa (base local temporal):");
  const { mkdtemp, rm } = await import("node:fs/promises");
  const os = await import("node:os");
  const nodePath = await import("node:path");
  const temporary = await mkdtemp(nodePath.join(os.tmpdir(), "powermeta4-offline-check-"));
  let sessionFailures = 0;
  try {
    process.env.POWERMETA4_DATA_DIR = temporary;
    const { closeOfflineDatabase } = await import("@/lib/peoplenet/offline/database");
    closeOfflineDatabase();
    const { getDatabase, closeDatabase } = await import("@/server/database/client");
    const { runMigrations } = await import("@/server/database/migrations");
    const { bootstrapDatabase } = await import("@/server/database/bootstrap");
    const { ensureLocalDataDirectories } = await import("@/server/database/paths");
    await ensureLocalDataDirectories(temporary);
    closeDatabase();
    const database = getDatabase();
    runMigrations(database);
    bootstrapDatabase(database);
    const { getAuthService, resetAuthService } = await import("@/lib/auth/server");
    resetAuthService();
    const { sessionNonce } = await getAuthService().debugLogin();
    const session = await getAuthService().resolveSession(sessionNonce);
    const context = session?.authContext;
    console.log(
      `  ok   login DEBUG: modo ${context?.mode}, sociedad ${context?.societyCode}, disponibles ${
        context?.availableSocieties.join("+") ?? "-"
      }, datos locales ${context?.offline === true}`,
    );
    if (!session) throw new Error("la sesión de DEBUG no se ha resuelto");
    const { getMeta4OperationalContext } = await import("@/lib/meta4/operational-context");
    const operationalContext = await getMeta4OperationalContext(session);
    console.log(
      `  ok   contexto operativo: ${operationalContext.society} · empresa ${operationalContext.companyId}`,
    );
    const { getPortalContext } = await import("@/lib/portal/context");
    const portal = await getPortalContext(session);
    if (portal.mode !== "meta4") throw new Error(`el portal queda en ${portal.reason}`);
    console.log(
      `  ok   portal: variante ${portal.variant}, identidad ${portal.identity.status}${
        portal.identity.status === "resolved" ? ` · ${portal.identity.person.employeeId}` : ""
      }`,
    );
  } catch (error) {
    sessionFailures += 1;
    console.log(`  FALLA sesión DEBUG: ${error instanceof Error ? error.message : "desconocido"}`);
  } finally {
    const { closeDatabase } = await import("@/server/database/client");
    const { closeOfflineDatabase } = await import("@/lib/peoplenet/offline/database");
    closeDatabase();
    closeOfflineDatabase();
    delete process.env.POWERMETA4_DATA_DIR;
    await rm(temporary, { recursive: true, force: true }).catch(() => undefined);
  }

  console.log("");
  console.log(
    sessionFailures === 0 && screenFailures === 0 && problems.size === 0
      ? "modo DEBUG completo: pantallas y portal responden"
      : `${screenFailures} pantallas y ${problems.size} apartados del portal fallan`,
  );
};

void main();
