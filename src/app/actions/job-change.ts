"use server";

/**
 * Cambio de puesto o categoría: lee la situación actual y prepara el plan con
 * la sociedad del contexto operativo. El modo del servidor decide si se puede
 * grabar un cambio confirmado.
 */
import { requireAuthContext } from "@/lib/auth/session";
import { parseJobChangeRequest } from "@/lib/meta4/job-change/request";
import {
  getJobChangePlan,
  getJobChangeSituation,
  runJobChangePlan,
} from "@/lib/meta4/job-change/service";
import type {
  JobChangePlanResult,
  JobChangeRehearsalResult,
  JobChangeSituationResult,
} from "@/lib/meta4/job-change/types";

export async function getJobChangeSituationAction(
  employeeId: string,
): Promise<JobChangeSituationResult> {
  const authSession = await requireAuthContext();
  return getJobChangeSituation(authSession, employeeId);
}

export async function getJobChangePlanAction(input: unknown): Promise<JobChangePlanResult> {
  const authSession = await requireAuthContext();
  const parsed = parseJobChangeRequest(input);
  if (!parsed.ok) return { ok: false, message: parsed.message };
  return getJobChangePlan(authSession, parsed.value);
}

/**
 * Ensayo en PeopleNet: ejecuta el plan en una transacción y la deshace. No
 * guarda nada; sirve para comprobar que las filas son válidas.
 */
export async function rehearseJobChangeAction(input: unknown): Promise<JobChangeRehearsalResult> {
  const authSession = await requireAuthContext();
  const parsed = parseJobChangeRequest(input);
  if (!parsed.ok) return { ok: false, message: parsed.message };
  return runJobChangePlan(authSession, parsed.value);
}

/**
 * Graba el cambio en PeopleNet. Solo si el servidor está en modo `directo`
 * (`META4_JOB_CHANGE_MODE`), que es lo que decide si se puede escribir.
 */
export async function saveJobChangeAction(input: unknown): Promise<JobChangeRehearsalResult> {
  const authSession = await requireAuthContext();
  const parsed = parseJobChangeRequest(input);
  if (!parsed.ok) return { ok: false, message: parsed.message };
  return runJobChangePlan(authSession, parsed.value, { commit: true });
}
