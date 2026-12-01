import "server-only";

/**
 * `SRCO_PA_MODIFICATION.SRCO_VAL_PAYROLL_LOCK` compara la fecha del movimiento
 * con la fecha de bloqueo de la persona y aborta la grabación si el bloqueo es
 * igual o posterior. Esa fecha la calcula
 * `SCO_AUTO_REVISION!SCO_RUN_PAYS.SCO_GET_LOCKED_DATE`, que solo mira las pagas
 * cerradas y bloqueadas **si el parámetro de aplicación lo pide**:
 *
 * - `SCO_RUN_PAYS.SCO_PARAM_LOCKED_PAYS` lee
 *   `CONFIGURATION / SCO_PAYROLL / SCO_MNG_LOCKED_PAYS` y, cuando el parámetro
 *   no existe, vale `"0"` (así lo arregló el bug 0180360 del LN4).
 * - Con `"0"` la fecha de bloqueo es `M4_MINUS_INF`, así que la validación
 *   siempre da `M4_SUCCESS`: Meta4 no controla el bloqueo por tipo.
 * - Con `"1"` el control sí aplica y entran `SCO_PARAM_CLOSED_PAYS`
 *   (`SCO_SAVE_CLOSED_LOCKED_PAYS`: 0 ninguna, 1 bloqueadas, 2 cerradas,
 *   3 ambas) y las lecturas de pagas, que powermeta4 todavía no reproduce.
 *
 * Solo se lee la configuración, nunca datos de la persona.
 */
import { runPortalSelect, sqlText } from "@/lib/portal/peoplenet/query";

export type PayrollLockConfig = {
  /** `SCO_MNG_LOCKED_PAYS` distinto de `0`: Meta4 controla el bloqueo. */
  managed: boolean;
  /** `SCO_SAVE_CLOSED_LOCKED_PAYS`, cuando está configurado. */
  closedPays: string | null;
};

export const PAYROLL_LOCK_PARAMS_SQL = `SELECT ID_KEY, APP_VALUE
FROM M4RAV_APP_VALUE
WHERE ID_APLICATION = 'CONFIGURATION' AND ID_SECTION = 'SCO_PAYROLL'
  AND ID_KEY IN ('SCO_MNG_LOCKED_PAYS', 'SCO_SAVE_CLOSED_LOCKED_PAYS')`;

/** Meta4 no controla el bloqueo cuando falta el parámetro. */
export const PAYROLL_LOCK_UNMANAGED: PayrollLockConfig = { managed: false, closedPays: null };

/** Traduce las dos claves de aplicación tal y como las lee el LN4. */
export const payrollLockConfigOf = (
  values: Readonly<Record<string, string | null>>,
): PayrollLockConfig => ({
  // Sin parámetro, el LN4 usa "0": sin control por tipo de bloqueo.
  managed: (values.SCO_MNG_LOCKED_PAYS ?? "0") !== "0",
  closedPays: values.SCO_SAVE_CLOSED_LOCKED_PAYS ?? null,
});

export const loadPayrollLockConfig = async (): Promise<PayrollLockConfig> => {
  const rows = await runPortalSelect<{ ID_KEY: string | null; APP_VALUE: string | null }>(
    PAYROLL_LOCK_PARAMS_SQL,
  );
  const values: Record<string, string | null> = {};
  for (const row of rows) {
    const key = sqlText(row.ID_KEY);
    if (key) values[key] = sqlText(row.APP_VALUE);
  }
  return payrollLockConfigOf(values);
};
