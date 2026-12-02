/**
 * Plan del cambio de puesto o categoría: traduce el tipo de modificación del
 * empleado `02` de Meta4 a las filas que `SAVE_HIRE` escribiría en los
 * históricos del rol. Es lógica pura, sin lecturas ni escrituras.
 *
 * Reglas traducidas del LN4 (`M4RCH_RULES3`, TI `SRCO_PA_HIRE`):
 *
 * - `SRCO_PM_VAL_NEW_ROLE_JOB_POS`: si la fecha de corte es distinta del inicio
 *   del rol se crea un rol nuevo; si coincide se actualiza el rol. El periodo
 *   siempre se actualiza, nunca se crea.
 * - `SRCO_PM_SET_PROPS_CHANGE_J_P`: `SRCO_PM_CONTROL_MAIN_ROLE = 1`, así que el
 *   rol nuevo conserva la condición de rol principal.
 * - `SHCO_SET_ROLE_NAME`: el nombre del rol es `J-<puesto>` o `P-<posición>`.
 */
import { roleName } from "../hire/direct/rules";
import {
  END_OF_TIME,
  JOB_CHANGE_HISTORY_SPECS,
  ROLE_TABLE,
  type JobChangeFieldId,
  type JobChangeHistorySpec,
} from "./fields";
import type { PayrollLockConfig } from "./payroll-lock";
import type {
  JobChangeFieldChange,
  JobChangeOperation,
  JobChangePlan,
  JobChangeFieldErrors,
  JobChangeRequest,
  JobChangeSituation,
  JobChangeSlice,
} from "./types";

/** Valores que Meta4 deriva al grabar y que el servidor lee aparte. */
export type JobChangeDerived = {
  /** `CALCULA_VACIOS`: agrupación de categoría del puesto nuevo. */
  categoryGroup: string | null;
  /** Nombre del puesto o de la posición elegidos, para el nombre del rol. */
  targetName: string | null;
};

export type JobChangePlanInput = {
  situation: JobChangeSituation;
  request: JobChangeRequest;
  derived: JobChangeDerived;
  /** Tablas de auditoría por tabla física, del modelo del alta. */
  auditTables: Readonly<Record<string, string | undefined>>;
  /** Configuración del bloqueo de nómina (`SCO_MNG_LOCKED_PAYS`). */
  payrollLock: PayrollLockConfig;
};

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

const isDate = (value: string): boolean =>
  ISO_DATE.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`));

/** Día anterior, que es como Meta4 cierra el tramo que deja de valer. */
export const previousDay = (value: string): string => {
  const date = new Date(`${value}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() - 1);
  return date.toISOString().slice(0, 10);
};

const before = (left: string, right: string): boolean => left < right;

/** Tramo que cubre la fecha; si ninguno la cubre, el último que empezó antes. */
export const sliceAt = (slices: readonly JobChangeSlice[], date: string): JobChangeSlice | null => {
  const covering = slices.find(
    (slice) => !before(date, slice.startDate) && !before(slice.endDate, date),
  );
  if (covering) return covering;
  const earlier = slices.filter((slice) => !before(date, slice.startDate));
  return earlier[0] ?? null;
};

const requestedValue = (request: JobChangeRequest, field: JobChangeFieldId): string =>
  (request.values[field] ?? "").trim();

const occupationValue = (request: JobChangeRequest): { column: string; value: string } => {
  if (request.occupationType === "ejc")
    return { column: "SCO_NUM_EJC", value: request.occupationEjc.trim() };
  if (request.occupationType === "headcount")
    return { column: "SCO_NUM_HEADCOUNT", value: request.occupationHeadcount.trim() };
  return { column: "SCO_NUM_HOURS", value: request.occupationHours.trim() };
};

/** `SCO_ID_COMPL`: 0 horas, 1 EJC, 2 efectivos, como el asistente de Meta4. */
const complementOf = (request: JobChangeRequest): string =>
  request.occupationType === "hours" ? "0" : request.occupationType === "ejc" ? "1" : "2";

const DECIMAL_2 = /^\d{1,4}(?:[.,]\d{1,2})?$/;
const INTEGER = /^\d{1,4}$/;

const slicesOf = (situation: JobChangeSituation, field: JobChangeFieldId) =>
  situation.fields.find((entry) => entry.field === field)?.slices ?? [];

const validate = (input: JobChangePlanInput): JobChangeFieldErrors => {
  const { situation, request } = input;
  const errors: JobChangeFieldErrors = {};
  const add = (field: keyof JobChangeFieldErrors, message: string) => {
    (errors[field] ??= []).push(message);
  };
  const { cutDate } = request;
  if (!isDate(cutDate)) {
    add("cutDate", "La fecha efectiva debe ser una fecha válida.");
    return errors;
  }
  if (before(cutDate, situation.role.startDate)) {
    add(
      "cutDate",
      `La fecha efectiva es anterior al inicio del rol (${situation.role.startDate}).`,
    );
  }
  if (situation.role.endDate !== END_OF_TIME && before(situation.role.endDate, cutDate)) {
    add("cutDate", `La fecha efectiva es posterior al fin del rol (${situation.role.endDate}).`);
  }
  if (before(cutDate, situation.period.startDate)) {
    add(
      "cutDate",
      `La fecha efectiva es anterior al alta del periodo (${situation.period.startDate}).`,
    );
  }
  if (situation.period.endDate !== END_OF_TIME && before(situation.period.endDate, cutDate)) {
    add(
      "cutDate",
      `La fecha efectiva es posterior a la baja del periodo (${situation.period.endDate}).`,
    );
  }
  // El rol se queda sin puesto o sin posición si la rama elegida no tiene ninguno.
  if (request.positionChoice === "job") {
    const hasJob =
      requestedValue(request, "job") !== "" ||
      sliceAt(slicesOf(situation, "job"), cutDate) !== null;
    if (!hasJob) add("job", "Indica el puesto que quieres asignar.");
  } else {
    const current = sliceAt(slicesOf(situation, "position"), cutDate);
    const requested = requestedValue(request, "position");
    if (requested === "" && current === null) {
      add("position", "Indica la posición que quieres asignar.");
    }
    const occupation = occupationValue(request);
    const pattern = request.occupationType === "headcount" ? INTEGER : DECIMAL_2;
    const amount = Number(occupation.value.replace(",", "."));
    if (occupation.value === "") {
      if (requested !== "" || current === null) {
        add("occupation", "Indica la ocupación de la posición.");
      }
    } else if (!pattern.test(occupation.value)) {
      add("occupation", "La ocupación de la posición no tiene un valor válido.");
    } else if (request.occupationType === "hours" && (amount <= 0 || amount > 168)) {
      add("occupation", "Las horas de la posición deben estar entre 0 y 168.");
    }
  }
  return errors;
};

const changesOf = (input: JobChangePlanInput): JobChangeFieldChange[] => {
  const { situation, request } = input;
  const changes: JobChangeFieldChange[] = [];
  for (const spec of JOB_CHANGE_HISTORY_SPECS) {
    if (spec.derived === true || spec.readOnly === true) continue;
    if (spec.id === "position" && request.positionChoice === "job") continue;
    if (spec.id === "job" && request.positionChoice === "position") continue;
    const requested = requestedValue(request, spec.id);
    if (requested === "") continue;
    const slice = sliceAt(slicesOf(situation, spec.id), request.cutDate);
    const from = slice?.value ?? null;
    if (from === requested) continue;
    changes.push({ field: spec.id, label: spec.label, from, to: requested });
  }
  return changes;
};

/** Valor que el tramo nuevo debe llevar: el pedido, el derivado o el actual. */
const targetValue = (
  input: JobChangePlanInput,
  spec: JobChangeHistorySpec,
  slice: JobChangeSlice | null,
): string | null => {
  if (spec.id === "categoryGroup") return input.derived.categoryGroup;
  if (spec.derived === true) return slice?.value ?? null;
  const requested = requestedValue(input.request, spec.id);
  return requested === "" ? (slice?.value ?? null) : requested;
};

/** Código de puesto con el que se graba el tramo (clave de las tablas derivadas). */
const jobCodeOf = (input: JobChangePlanInput): string | null =>
  requestedValue(input.request, "job") ||
  sliceAt(slicesOf(input.situation, "job"), input.request.cutDate)?.value ||
  null;

/**
 * Las entradas que comparten tabla son el mismo tramo del rol, así que se
 * agrupan: PeopleNet guarda ubicación y centro de trabajo funcional en una
 * sola fila de `M4SCO_H_HR_WLOC`, con la misma clave y la misma vigencia.
 */
export const tableGroups = (
  request: JobChangeRequest,
): { table: string; specs: JobChangeHistorySpec[] }[] => {
  const groups: { table: string; specs: JobChangeHistorySpec[] }[] = [];
  for (const spec of JOB_CHANGE_HISTORY_SPECS) {
    if (spec.id === "position" && request.positionChoice === "job") continue;
    if (spec.id === "job" && request.positionChoice === "position") continue;
    const found = groups.find((group) => group.table === spec.table);
    if (found) found.specs.push(spec);
    else groups.push({ table: spec.table, specs: [spec] });
  }
  return groups;
};

/** Columnas que la fila del tramo escribe: los valores del grupo y su clave. */
const groupColumns = (
  input: JobChangePlanInput,
  specs: readonly JobChangeHistorySpec[],
  slice: JobChangeSlice | null,
): { column: string; value: string | null }[] => {
  const columns: { column: string; value: string | null }[] = [];
  const add = (column: string, value: string | null) => {
    if (!columns.some((entry) => entry.column === column)) columns.push({ column, value });
  };
  for (const spec of specs) {
    const own = sliceAt(slicesOf(input.situation, spec.id), input.request.cutDate);
    add(spec.valueColumn, targetValue(input, spec, own));
  }
  for (const spec of specs) {
    if (spec.reasonColumn) {
      add(spec.reasonColumn, input.request.reason.trim() || (slice?.reason ?? null));
    }
    for (const key of spec.keyColumns ?? []) {
      add(
        key,
        key === "ID_JOB_CODE" || key === "STD_ID_JOB_CODE"
          ? jobCodeOf(input)
          : (slice?.keys[key] ?? null),
      );
    }
    if (spec.id === "position" && input.request.positionChoice === "position") {
      const occupation = occupationValue(input.request);
      add("SCO_ID_COMPL", complementOf(input.request));
      add(occupation.column, occupation.value.replace(",", "."));
    }
  }
  return columns;
};

const roleColumns = (
  input: JobChangePlanInput,
  name: string | null,
): { column: string; value: string | null }[] => {
  const { situation, request } = input;
  return [
    { column: "SCO_OR_HR_PER", value: String(situation.period.order) },
    { column: "SCO_DT_START", value: request.cutDate },
    { column: "SCO_DT_END", value: situation.role.endDate || END_OF_TIME },
    { column: "SCO_MAIN_ROLE", value: situation.role.main ? "1" : "0" },
    { column: "SCO_ID_INT_RO_TY", value: request.positionChoice === "job" ? "1" : "0" },
    { column: "SCO_ID_REA_CHANG", value: request.reason.trim() || situation.role.reason },
    { column: "SCO_N_ROLEESP", value: name },
  ];
};

/**
 * Prepara el cambio. No escribe nada: devuelve las filas que Meta4 grabaría,
 * los cambios detectados, los avisos y los motivos que lo impiden.
 */
export const planJobChange = (input: JobChangePlanInput): JobChangePlan => {
  const { situation, request, auditTables } = input;
  const fieldErrors = validate(input);
  const errors = Object.values(fieldErrors).flat();
  const changes = changesOf(input);
  if (errors.length === 0 && changes.length === 0) {
    errors.push("No hay ningún cambio respecto a la situación actual.");
  }
  const newRole = request.cutDate !== situation.role.startDate;
  const mode = newRole ? "new-role" : "update-role";
  const roleOrder = newRole ? situation.nextRoleOrder : situation.role.order;
  const name = input.derived.targetName
    ? roleName(request.positionChoice, input.derived.targetName)
    : situation.role.name;
  const warnings: string[] = [];
  const operations: JobChangeOperation[] = [];
  if (errors.length > 0) {
    return {
      mode,
      cutDate: request.cutDate,
      roleOrder,
      previousRoleOrder: situation.role.order,
      roleName: name,
      changes,
      operations,
      warnings,
      errors,
      fieldErrors,
    };
  }

  const audit = (table: string) => {
    const found = auditTables[table];
    return found ? { audit: found } : {};
  };
  const changed = new Set<JobChangeFieldId>(changes.map((change) => change.field));
  if (changed.has("job")) {
    changed.add("categoryGroup");
    if (slicesOf(situation, "categoryEquivalence").length > 0) changed.add("categoryEquivalence");
  }

  if (newRole) {
    operations.push({
      table: ROLE_TABLE,
      kind: "insert",
      label: "Rol",
      roleOrder,
      startDate: request.cutDate,
      endDate: situation.role.endDate || END_OF_TIME,
      columns: roleColumns(input, name),
      source: { roleOrder: situation.role.order, startDate: situation.role.startDate },
      ...audit(ROLE_TABLE),
    });
    operations.push({
      table: ROLE_TABLE,
      kind: "close",
      label: "Rol anterior",
      roleOrder: situation.role.order,
      startDate: situation.role.startDate,
      endDate: previousDay(request.cutDate),
      columns: [{ column: "SCO_DT_END", value: previousDay(request.cutDate) }],
      source: { roleOrder: situation.role.order, startDate: situation.role.startDate },
      ...audit(ROLE_TABLE),
    });
  } else {
    operations.push({
      table: ROLE_TABLE,
      kind: "update",
      label: "Rol",
      roleOrder,
      startDate: situation.role.startDate,
      endDate: situation.role.endDate || END_OF_TIME,
      columns: roleColumns(input, name).filter((column) => column.column !== "SCO_DT_START"),
      source: { roleOrder: situation.role.order, startDate: situation.role.startDate },
      ...audit(ROLE_TABLE),
    });
  }

  for (const group of tableGroups(request)) {
    const { table, specs } = group;
    // Las entradas de la misma tabla son el mismo tramo: una sola fila con
    // todas sus columnas (ubicación y centro funcional en M4SCO_H_HR_WLOC).
    const dated = specs.find((spec) => sliceAt(slicesOf(situation, spec.id), request.cutDate));
    const slice = dated ? sliceAt(slicesOf(situation, dated.id), request.cutDate) : null;
    const present = specs.filter(
      (spec) => spec.followsExisting !== true || slicesOf(situation, spec.id).length > 0,
    );
    if (present.length === 0) continue;
    const touched = present.some((spec) => changed.has(spec.id));
    // Un rol nuevo copia todos los datos del rol; una actualización solo cambia lo pedido.
    if (!newRole && !touched) continue;
    if (newRole && !touched && slice === null) continue;
    const label = present.map((spec) => spec.label).join(" y ");
    // Los tramos de la tabla: las entradas del grupo leen las mismas filas.
    const groupSlices = slicesOf(situation, (present[0] ?? specs[0] ?? { id: "job" }).id);
    const endDate = slice?.endDate || END_OF_TIME;
    const columns = groupColumns(input, present, slice);
    const endColumn = present[0]?.endColumn ?? "DT_END";
    if (present.some((spec) => spec.id === "categoryGroup") && touched) {
      if (input.derived.categoryGroup === null) {
        warnings.push("No se pudo calcular la agrupación de categoría para el puesto nuevo.");
      }
    }
    if (present.some((spec) => spec.id === "categoryEquivalence") && touched) {
      warnings.push(
        "La equivalencia categoría/puesto la deriva Meta4 al grabar: el plan conserva el valor actual.",
      );
    }
    const sourceOf = (roleOrderOfRow: number) =>
      slice
        ? { source: { roleOrder: roleOrderOfRow, startDate: slice.startDate, keys: slice.keys } }
        : {};
    if (newRole) {
      operations.push({
        table,
        kind: "insert",
        label,
        roleOrder,
        startDate: request.cutDate,
        endDate,
        columns,
        ...sourceOf(situation.role.order),
        ...audit(table),
      });
      if (slice && !before(slice.endDate, request.cutDate)) {
        operations.push({
          table,
          kind: "close",
          label: `${label} (rol anterior)`,
          roleOrder: situation.role.order,
          startDate: slice.startDate,
          endDate: previousDay(request.cutDate),
          columns: [{ column: endColumn, value: previousDay(request.cutDate) }],
          ...sourceOf(situation.role.order),
          ...audit(table),
        });
      }
      continue;
    }
    // La clave que tendrá la fila nueva, para reconocerla entre las del día.
    const keyColumns = [...new Set(present.flatMap((spec) => spec.keyColumns ?? []))];
    const targetKey = (key: string) => columns.find((entry) => entry.column === key)?.value ?? null;
    const sameKey = (candidate: JobChangeSlice): boolean =>
      keyColumns.every((key) => (candidate.keys[key] ?? null) === targetKey(key));
    // Una tabla puede tener varias filas con la misma fecha de inicio si su
    // clave lleva más columnas (el puesto en la agrupación y en la
    // equivalencia): hay que mirarlas todas, no solo la que cubre la fecha.
    const sameDate = groupSlices.filter((candidate) => candidate.startDate === request.cutDate);
    const matching = sameDate.find(sameKey);
    for (const other of sameDate) {
      if (other === matching) continue;
      // Cerrarla dejaría el fin antes del inicio, así que Meta4 borra la fila y
      // mete la nueva (los registros `D` de la auditoría).
      operations.push({
        table,
        kind: "delete",
        label: `${label} (tramo que se sustituye)`,
        roleOrder,
        startDate: other.startDate,
        endDate: other.endDate,
        columns: [],
        source: { roleOrder, startDate: other.startDate, keys: other.keys },
        ...audit(table),
      });
    }
    if (matching) {
      operations.push({
        table,
        kind: "update",
        label,
        roleOrder,
        startDate: matching.startDate,
        endDate,
        columns:
          matching.endDate === endDate
            ? columns
            : [...columns, { column: endColumn, value: endDate }],
        source: { roleOrder, startDate: matching.startDate, keys: matching.keys },
        ...audit(table),
      });
      continue;
    }
    if (slice && slice.startDate !== request.cutDate) {
      operations.push({
        table,
        kind: "close",
        label: `${label} (tramo anterior)`,
        roleOrder,
        startDate: slice.startDate,
        endDate: previousDay(request.cutDate),
        columns: [{ column: endColumn, value: previousDay(request.cutDate) }],
        ...sourceOf(roleOrder),
        ...audit(table),
      });
    } else if (!slice) {
      warnings.push(`${label} no tiene ningún tramo vigente en el rol: el plan abre el primero.`);
    }
    operations.push({
      table,
      kind: "insert",
      label,
      roleOrder,
      startDate: request.cutDate,
      endDate,
      columns,
      ...sourceOf(roleOrder),
      ...audit(table),
    });
  }

  for (const spec of JOB_CHANGE_HISTORY_SPECS) {
    const future = slicesOf(situation, spec.id).filter((slice) =>
      before(request.cutDate, slice.startDate),
    );
    if (future.length > 0) {
      warnings.push(
        `${spec.label} tiene ${future.length} tramo(s) posteriores a la fecha de corte que el plan no toca.`,
      );
    }
  }
  // SRCO_VAL_PAYROLL_LOCK solo bloquea si el parámetro de aplicación lo pide.
  if (input.payrollLock.managed) {
    warnings.push(
      "Comprueba el bloqueo de nómina en PeopleNet. La fecha efectiva debe ser posterior a la última paga cerrada o bloqueada.",
    );
  }

  return {
    mode,
    cutDate: request.cutDate,
    roleOrder,
    previousRoleOrder: situation.role.order,
    roleName: name,
    changes,
    operations,
    warnings,
    errors,
  };
};
