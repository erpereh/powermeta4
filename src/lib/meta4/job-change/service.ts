import "server-only";

/**
 * Orquesta el cambio de puesto o categoría: contexto operativo, situación
 * actual en PeopleNet, valores derivados, plan y su ejecución. El ensayo
 * deshace siempre la transacción; la grabación exige el modo `directo` del
 * servidor y la confirmación expresa del usuario.
 */
import type { ResolvedAuthSession } from "@/lib/auth/service";
import { Meta4SessionRequiredError } from "@/lib/meta4/errors";
import { isMeta4ProfileError } from "@/lib/meta4/profile-errors";
import { PortalSqlContractError } from "@/lib/portal/peoplenet/query";

import { loadMeta4HireUser, type HireInsertAccess } from "../hire/direct/service";
import type { Meta4OperationalContext } from "../operational-context";
import { getMeta4OperationalContext } from "../operational-context";
import { JobChangeEmployeeNotFoundError, loadJobChangeSituation } from "./current";
import { loadJobChangeDerived } from "./lookups";
import { jobChangeMode } from "./mode";
import { JOB_CHANGE_MODEL, jobChangeAuditTables } from "./model";
import { loadPayrollLockConfig } from "./payroll-lock";
import { planJobChange } from "./plan";
import { applyJobChange, type JobChangeRowOwner } from "./write";
import { normalizeEmployeeId } from "./request";
import type {
  JobChangeMode,
  JobChangePlan,
  JobChangePlanResult,
  JobChangeRehearsalResult,
  JobChangeRequest,
  JobChangeSituation,
  JobChangeSituationResult,
} from "./types";

const failure = (error: unknown, fallback: string): string => {
  if (error instanceof JobChangeEmployeeNotFoundError) return error.message;
  if (error instanceof Meta4SessionRequiredError || isMeta4ProfileError(error)) {
    return error.message;
  }
  if (error instanceof PortalSqlContractError) {
    return "El cambio de puesto no está disponible en esta sociedad.";
  }
  console.error("[peoplenet] job change failed", {
    name: error instanceof Error ? error.name : "unknown",
  });
  return fallback;
};

/** Situación actual del rol vigente de una matrícula de la sociedad activa. */
export const getJobChangeSituation = async (
  authSession: ResolvedAuthSession,
  employeeId: string,
): Promise<JobChangeSituationResult> => {
  const matricula = normalizeEmployeeId(employeeId);
  if (!matricula) return { ok: false, message: "La matrícula no es válida." };
  try {
    const context = await getMeta4OperationalContext(authSession);
    const situation = await loadJobChangeSituation(context.society, matricula);
    return { ok: true, situation };
  } catch (error) {
    return {
      ok: false,
      message: failure(error, "No se ha podido leer la situación actual en PeopleNet."),
    };
  }
};

/** Situación y plan, leyendo siempre de nuevo en el servidor. */
const buildPlan = async (
  context: Meta4OperationalContext,
  request: JobChangeRequest,
): Promise<{ situation: JobChangeSituation; plan: JobChangePlan }> => {
  const situation = await loadJobChangeSituation(context.society, request.employeeId);
  const [derived, payrollLock] = await Promise.all([
    loadJobChangeDerived(context.society, request),
    loadPayrollLockConfig(),
  ]);
  const plan = planJobChange({
    situation,
    request,
    derived,
    auditTables: jobChangeAuditTables(),
    payrollLock,
  });
  return { situation, plan };
};

/** Plan del cambio, con la situación actual recién leída en el servidor. */
export const getJobChangePlan = async (
  authSession: ResolvedAuthSession,
  request: JobChangeRequest,
): Promise<JobChangePlanResult> => {
  try {
    const context = await getMeta4OperationalContext(authSession);
    return { ok: true, ...(await buildPlan(context, request)) };
  } catch (error) {
    return {
      ok: false,
      message: failure(error, "No se ha podido preparar el cambio con los datos de PeopleNet."),
    };
  }
};

/** Modo de grabación que el servidor permite ahora mismo. */
export const getJobChangeMode = (): JobChangeMode => jobChangeMode();

/**
 * Objetos lógicos del plan que la máscara del rol no deja escribir
 * (`M4RDC_SEC_LOBJ`, como comprueba el alta). Con la máscara sin restricciones
 * (`access.objects` nulo) no hay nada que negar.
 */
export const deniedJobChangeObjects = (plan: JobChangePlan, access: HireInsertAccess): string[] => {
  if (!access.objects) return [];
  const denied = new Set<string>();
  for (const operation of plan.operations) {
    const object = JOB_CHANGE_MODEL.tables[operation.table]?.object ?? "";
    if (object && !access.objects.has(object)) denied.add(object);
  }
  return [...denied].sort();
};

/**
 * Ejecuta el plan en PeopleNet. Sin `commit` es un ensayo: la transacción se
 * deshace siempre. Con `commit` solo graba si el servidor está en modo
 * `directo` y el usuario lo confirmó.
 */
export const runJobChangePlan = async (
  authSession: ResolvedAuthSession,
  request: JobChangeRequest,
  options: { commit?: boolean } = {},
): Promise<JobChangeRehearsalResult> => {
  const commit = options.commit === true;
  try {
    if (commit && jobChangeMode() !== "directo") {
      return {
        ok: false,
        message: "En este entorno solo se puede ensayar el cambio.",
      };
    }
    const context = await getMeta4OperationalContext(authSession);
    const { situation, plan } = await buildPlan(context, request);
    if (plan.errors.length > 0) {
      return { ok: false, message: plan.errors.join(" ") };
    }
    const user = await loadMeta4HireUser(context.username);
    const denied = deniedJobChangeObjects(plan, user.access);
    if (denied.length > 0) {
      return {
        ok: false,
        message: `El rol ${user.appRole} no puede escribir en ${denied.join(", ")}.`,
      };
    }
    const owner: JobChangeRowOwner = { secUser: user.secUser, appRole: user.appRole };
    const report = await applyJobChange(situation, plan, owner, { commit });
    if (!report.committed) return { ok: true, situation, plan, report };
    try {
      const after = await loadJobChangeSituation(context.society, request.employeeId);
      return { ok: true, situation: after, plan, report };
    } catch (error) {
      console.error("[peoplenet] job change committed; refresh failed", {
        name: error instanceof Error ? error.name : "unknown",
      });
      return {
        ok: true,
        situation,
        plan,
        report,
        refreshWarning: "No se pudo actualizar la situación actual. Vuelve a consultar la persona.",
      };
    }
  } catch (error) {
    return {
      ok: false,
      message: failure(
        error,
        commit
          ? "No se ha podido grabar el cambio en PeopleNet."
          : "No se ha podido ensayar el cambio en PeopleNet.",
      ),
    };
  }
};
