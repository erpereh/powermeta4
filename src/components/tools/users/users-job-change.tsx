"use client";

/**
 * Cambio de puesto o categoría: reproduce el tipo de modificación del empleado
 * `02` de PeopleNet. Lee la situación actual del rol, deja preparar el cambio y
 * muestra el plan de grabación. **No graba**: el envío queda deshabilitado
 * porque la única escritura ERP aprobada es el alta de personas.
 */
import { useCallback, useId, useMemo, useState, useTransition, type FormEvent } from "react";
import { CheckCircle2, FlaskConical, Lock, Save, Search } from "lucide-react";

import {
  getJobChangePlanAction,
  getJobChangeSituationAction,
  rehearseJobChangeAction,
  saveJobChangeAction,
} from "@/app/actions/job-change";
import {
  Button,
  Callout,
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  Input,
  RadioGroup,
  RadioGroupItem,
  Section,
  Surface,
  Table,
  type TableProps,
} from "@/components/system";
import type {
  HireCatalogOption,
  HireCatalogSource,
  HireCatalogState,
} from "@/lib/meta4/hire/catalogs";
import {
  END_OF_TIME,
  JOB_CHANGE_HISTORY_SPECS,
  type JobChangeFieldId,
} from "@/lib/meta4/job-change/fields";
import type {
  JobChangeMode,
  JobChangePlan,
  JobChangeRehearsalReport,
  JobChangeRehearsalStep,
  JobChangeSituation,
} from "@/lib/meta4/job-change/types";

type PositionChoice = "job" | "position";
type OccupationType = "hours" | "ejc" | "headcount";

type FormState = {
  cutDate: string;
  reason: string;
  positionChoice: PositionChoice;
  occupationType: OccupationType;
  occupationHours: string;
  occupationEjc: string;
  occupationHeadcount: string;
  values: Partial<Record<JobChangeFieldId, string>>;
};

const MODE_LABEL = {
  "new-role": "Rol nuevo (la fecha de corte no coincide con el inicio del rol)",
  "update-role": "Actualización del rol actual (la fecha de corte es el inicio del rol)",
} as const;

const EMPTY = "—";

const formatDate = (value: string): string => {
  if (value === "") return EMPTY;
  if (value.startsWith(END_OF_TIME)) return "Vigente";
  const [year, month, day] = value.slice(0, 10).split("-");
  return year && month && day ? `${day}/${month}/${year}` : value;
};

const today = (): string => new Date().toISOString().slice(0, 10);

/** Lista de catálogo de PeopleNet con búsqueda por ID o nombre. */
function CatalogSelect({
  label,
  options,
  value,
  onValueChange,
  disabled = false,
}: {
  label: string;
  options: readonly HireCatalogOption[];
  value: string;
  onValueChange: (value: string) => void;
  disabled?: boolean;
}) {
  const id = useId();
  return (
    <div className="min-w-0 space-y-1.5">
      <span id={`${id}-label`} className="block text-xs font-medium text-muted-foreground">
        {label}
      </span>
      <Combobox value={value} onValueChange={onValueChange} disabled={disabled}>
        <ComboboxTrigger className="h-11 rounded-full">
          <ComboboxInput
            aria-label={label}
            aria-labelledby={`${id}-label`}
            placeholder={disabled ? "Catálogo no disponible" : "Buscar por ID o nombre"}
          />
        </ComboboxTrigger>
        <ComboboxContent>
          <ComboboxList ariaLabel={label}>
            {options.map((option) => (
              <ComboboxItem key={option.id} value={option.id} textValue={option.name}>
                <span className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-baseline gap-3">
                  <span className="truncate tabular-nums">{option.id}</span>
                  <span className="min-w-0 truncate text-foreground">{option.name}</span>
                </span>
              </ComboboxItem>
            ))}
            <ComboboxEmpty>
              {options.length === 0 ? "Catálogo vacío en PeopleNet" : "Sin resultados"}
            </ComboboxEmpty>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}

/** Solo se enseñan las filas que PeopleNet rechaza, con su error. */
const REHEARSAL_COLUMNS: TableProps<JobChangeRehearsalStep & { id: string }>["columns"] = [
  { key: "table", header: "Tabla", width: "26%", cell: (row) => <code>{row.table}</code> },
  {
    key: "statement",
    header: "Sentencia",
    width: "12%",
    cell: (row) =>
      row.statement === "insert" ? "INSERT" : row.statement === "delete" ? "DELETE" : "UPDATE",
  },
  { key: "label", header: "Dato", width: "22%" },
  {
    key: "message",
    header: "Mensaje de PeopleNet",
    cell: (row) => <span className="text-xs">{row.message ?? EMPTY}</span>,
  },
];

export function UsersJobChange({
  catalogs,
  mode = "ensayo",
}: {
  catalogs: HireCatalogState;
  mode?: JobChangeMode;
}) {
  const [employeeId, setEmployeeId] = useState("");
  const [situation, setSituation] = useState<JobChangeSituation | null>(null);
  const [plan, setPlan] = useState<JobChangePlan | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [report, setReport] = useState<JobChangeRehearsalReport | null>(null);
  /** Resumen de lo que se acaba de grabar, para que el cambio se note. */
  const [applied, setApplied] = useState<{
    changes: JobChangePlan["changes"];
    roleOrder: number;
    cutDate: string;
  } | null>(null);
  const [reading, startReading] = useTransition();
  const [preparing, startPreparing] = useTransition();
  const [rehearsing, startRehearsing] = useTransition();
  const [saving, startSaving] = useTransition();
  const [form, setForm] = useState<FormState>({
    cutDate: today(),
    reason: "",
    positionChoice: "job",
    occupationType: "hours",
    occupationHours: "",
    occupationEjc: "",
    occupationHeadcount: "",
    values: {},
  });

  const options = useCallback(
    (source: HireCatalogSource): readonly HireCatalogOption[] =>
      catalogs.status === "ready" ? (catalogs.catalogs[source] ?? []) : [],
    [catalogs],
  );

  const nameOf = useCallback(
    (field: JobChangeFieldId, id: string | null): string => {
      if (!id) return EMPTY;
      const source = JOB_CHANGE_HISTORY_SPECS.find((entry) => entry.id === field)?.catalog;
      const found = source ? options(source).find((option) => option.id === id) : undefined;
      return found ? `${id} · ${found.name}` : id;
    },
    [options],
  );

  const search = (event: FormEvent) => {
    event.preventDefault();
    setMessage(null);
    setPlan(null);
    setReport(null);
    setApplied(null);
    startReading(async () => {
      const result = await getJobChangeSituationAction(employeeId);
      if (!result.ok) {
        setSituation(null);
        setMessage(result.message);
        return;
      }
      setSituation(result.situation);
      const position = result.situation.fields.find((field) => field.field === "position");
      const slice = position?.slices[0];
      setForm((previous) => ({
        ...previous,
        cutDate: previous.cutDate || today(),
        positionChoice: result.situation.role.internalRoleType === "0" ? "position" : "job",
        occupationHours: slice?.extras.SCO_NUM_HOURS ?? "",
        occupationEjc: slice?.extras.SCO_NUM_EJC ?? "",
        occupationHeadcount: slice?.extras.SCO_NUM_HEADCOUNT ?? "",
        values: {},
      }));
    });
  };

  const prepare = () => {
    if (!situation) return;
    setMessage(null);
    setReport(null);
    setApplied(null);
    startPreparing(async () => {
      const result = await getJobChangePlanAction({ ...form, employeeId: situation.employeeId });
      if (!result.ok) {
        setPlan(null);
        setMessage(result.message);
        return;
      }
      setSituation(result.situation);
      setPlan(result.plan);
    });
  };

  /** Graba el cambio en PeopleNet. */
  const save = () => {
    if (!situation) return;
    setMessage(null);
    startSaving(async () => {
      const result = await saveJobChangeAction({ ...form, employeeId: situation.employeeId });
      if (!result.ok) {
        setMessage(result.message);
        return;
      }
      setSituation(result.situation);
      if (result.report.committed) {
        // Queda la situación nueva, ya leída de PeopleNet, y el resumen de lo
        // grabado: el plan y los valores elegidos dejan de tener sentido.
        setApplied({
          changes: result.plan.changes,
          roleOrder: result.plan.roleOrder,
          cutDate: result.plan.cutDate,
        });
        setPlan(null);
        setReport(null);
        setForm((previous) => ({ ...previous, reason: "", values: {} }));
        return;
      }
      setPlan(result.plan);
      setReport(result.report);
    });
  };

  /** Ejecuta el plan en PeopleNet dentro de una transacción que se deshace. */
  const rehearse = () => {
    if (!situation) return;
    setMessage(null);
    startRehearsing(async () => {
      const result = await rehearseJobChangeAction({ ...form, employeeId: situation.employeeId });
      if (!result.ok) {
        setReport(null);
        setMessage(result.message);
        return;
      }
      setSituation(result.situation);
      setPlan(result.plan);
      setReport(result.report);
    });
  };

  const setValue = (field: JobChangeFieldId, value: string) =>
    setForm((previous) => ({ ...previous, values: { ...previous.values, [field]: value } }));

  const editable = useMemo(
    () =>
      JOB_CHANGE_HISTORY_SPECS.filter(
        (spec) =>
          spec.derived !== true &&
          spec.readOnly !== true &&
          (spec.id === "job"
            ? form.positionChoice === "job"
            : spec.id === "position"
              ? form.positionChoice === "position"
              : true),
      ),
    [form.positionChoice],
  );

  const rehearsalSteps = useMemo(
    () =>
      (report?.steps ?? []).map((step, index) => ({
        ...step,
        id: `${step.table}-${step.statement}-${index}`,
      })),
    [report],
  );

  /** Resumen del plan: cuántas filas y en cuántas tablas. */
  const planSummary = useMemo(() => {
    if (!plan) return "";
    const tables = new Set(plan.operations.map((operation) => operation.table));
    return `${plan.operations.length} filas en ${tables.size} tablas`;
  }, [plan]);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-5 sm:px-6">
      <Callout
        title={
          mode === "directo"
            ? "Esta operación puede grabar en PeopleNet"
            : "Esta operación no graba en PeopleNet"
        }
        status="info"
        aria-label="Alcance de la operación"
      >
        Reproduce el tipo de modificación del empleado <code>02</code> «Cambio de puesto/posición»
        de Meta4 y escribe las mismas filas que la categoría <code>SAVE_HIRE</code>.{" "}
        {mode === "directo"
          ? "El ensayo deshace siempre la transacción; la grabación la confirma y exige confirmación expresa."
          : "Solo se puede ensayar: la transacción se deshace siempre."}
      </Callout>

      {catalogs.status === "unavailable" ? (
        <Callout status="error" title="Catálogos no disponibles">
          {catalogs.message}
        </Callout>
      ) : null}

      <Section title="Persona" description="Matrícula de la sociedad activa.">
        <Surface>
          <form onSubmit={search} className="flex flex-wrap items-end gap-3">
            <Input
              label="Matrícula"
              name="employeeId"
              value={employeeId}
              onChange={setEmployeeId}
              autoComplete="off"
              placeholder="Ej. 1023"
            />
            <Button
              type="submit"
              aria-label="Leer situación actual"
              disabled={reading || employeeId.trim() === ""}
              aria-busy={reading}
            >
              <Search aria-hidden="true" className="size-4" />
              {reading ? "Leyendo…" : "Leer situación actual"}
            </Button>
          </form>
        </Surface>
      </Section>

      {message ? (
        <Callout status="error" title="No se ha podido continuar">
          {message}
        </Callout>
      ) : null}

      {situation ? (
        <>
          <Section
            title="Situación actual"
            description={`${situation.personName ?? situation.employeeId} · periodo ${situation.period.order} · rol ${situation.role.order} (${formatDate(situation.role.startDate)} – ${formatDate(situation.role.endDate)})`}
          >
            <Surface>
              <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {situation.fields.map((field) => {
                  const slice = field.slices[0];
                  return (
                    <div key={field.field} className="min-w-0">
                      <dt className="text-xs font-medium text-muted-foreground">{field.label}</dt>
                      <dd className="min-w-0 text-sm text-foreground">
                        {slice ? nameOf(field.field, slice.value) : EMPTY}
                        <span className="block text-xs text-muted-foreground">
                          {slice
                            ? `${formatDate(slice.startDate)} – ${formatDate(slice.endDate)} · ${field.table}`
                            : `Sin tramos · ${field.table}`}
                        </span>
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </Surface>
          </Section>

          {applied ? (
            <Section
              title="Cambio guardado"
              description={`Grabado en PeopleNet con fecha ${formatDate(applied.cutDate)} · rol ${applied.roleOrder}. La situación de arriba ya es la que tiene PeopleNet.`}
            >
              <Surface>
                <div className="flex items-start gap-3">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 text-primary" />
                  <dl className="grid flex-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                    {applied.changes.map((change) => (
                      <div key={change.field} className="min-w-0">
                        <dt className="text-xs font-medium text-muted-foreground">
                          {change.label}
                        </dt>
                        <dd className="text-sm text-foreground">
                          <span className="text-muted-foreground line-through">
                            {nameOf(change.field, change.from)}
                          </span>{" "}
                          → <span className="font-medium">{nameOf(change.field, change.to)}</span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Surface>
            </Section>
          ) : null}

          <Section
            title="Cambio"
            description="La fecha de corte decide si Meta4 crea un rol nuevo o actualiza el actual."
          >
            <Surface>
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="Fecha de corte"
                  type="date"
                  value={form.cutDate}
                  onChange={(value) => setForm((previous) => ({ ...previous, cutDate: value }))}
                />
                <CatalogSelect
                  label="Motivo del cambio"
                  options={options("changeReason")}
                  value={form.reason}
                  onValueChange={(value) => setForm((previous) => ({ ...previous, reason: value }))}
                  disabled={catalogs.status !== "ready"}
                />
                <div className="sm:col-span-2">
                  <span className="block text-xs font-medium text-muted-foreground">
                    Tipo de rol interno
                  </span>
                  <RadioGroup
                    className="mt-2 flex gap-6"
                    value={form.positionChoice}
                    onValueChange={(value) => {
                      if (value === "job" || value === "position") {
                        setForm((previous) => ({ ...previous, positionChoice: value }));
                      }
                    }}
                  >
                    <RadioGroupItem value="job" label="Puesto" />
                    <RadioGroupItem value="position" label="Posición" />
                  </RadioGroup>
                </div>
                {editable.map((spec) => (
                  <CatalogSelect
                    key={spec.id}
                    label={spec.label}
                    options={spec.catalog ? options(spec.catalog) : []}
                    value={form.values[spec.id] ?? ""}
                    onValueChange={(value) => setValue(spec.id, value)}
                    disabled={catalogs.status !== "ready" || !spec.catalog}
                  />
                ))}
                {form.positionChoice === "position" ? (
                  <div className="sm:col-span-2 space-y-3 rounded-2xl border border-border p-4">
                    <span className="block text-xs font-medium text-muted-foreground">
                      Ocupación de la posición
                    </span>
                    <RadioGroup
                      className="flex gap-6"
                      value={form.occupationType}
                      onValueChange={(value) => {
                        if (value === "hours" || value === "ejc" || value === "headcount") {
                          setForm((previous) => ({ ...previous, occupationType: value }));
                        }
                      }}
                    >
                      <RadioGroupItem value="hours" label="Horas" />
                      <RadioGroupItem value="ejc" label="EJC" />
                      <RadioGroupItem value="headcount" label="Efectivos" />
                    </RadioGroup>
                    <div className="grid gap-3 sm:grid-cols-3">
                      <Input
                        label="Horas"
                        value={form.occupationHours}
                        onChange={(value) =>
                          setForm((previous) => ({ ...previous, occupationHours: value }))
                        }
                      />
                      <Input
                        label="EJC"
                        value={form.occupationEjc}
                        onChange={(value) =>
                          setForm((previous) => ({ ...previous, occupationEjc: value }))
                        }
                      />
                      <Input
                        label="Efectivos"
                        value={form.occupationHeadcount}
                        onChange={(value) =>
                          setForm((previous) => ({ ...previous, occupationHeadcount: value }))
                        }
                      />
                    </div>
                  </div>
                ) : null}
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Button
                  type="button"
                  aria-label="Preparar el cambio"
                  onClick={prepare}
                  disabled={preparing}
                  aria-busy={preparing}
                >
                  {preparing ? "Preparando…" : "Preparar el cambio"}
                </Button>
                <span className="text-xs text-muted-foreground">
                  Centro de coste y agrupación de categoría no se eligen: Meta4 los deriva o los
                  conserva.
                </span>
              </div>
            </Surface>
          </Section>
        </>
      ) : null}

      {plan ? (
        <Section
          title="Plan de grabación"
          description={`${MODE_LABEL[plan.mode]} · rol ${plan.roleOrder} · ${planSummary}${
            plan.roleName ? ` · ${plan.roleName}` : ""
          }`}
        >
          <div className="space-y-4">
            {plan.errors.length > 0 ? (
              <Callout status="error" title="El cambio no se puede preparar">
                <ul className="list-disc space-y-1 pl-4">
                  {plan.errors.map((error) => (
                    <li key={error}>{error}</li>
                  ))}
                </ul>
              </Callout>
            ) : null}
            {plan.changes.length > 0 ? (
              <Surface title="Cambios">
                <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {plan.changes.map((change) => (
                    <div key={change.field} className="min-w-0">
                      <dt className="text-xs font-medium text-muted-foreground">{change.label}</dt>
                      <dd className="text-sm text-foreground">
                        {nameOf(change.field, change.from)} → {nameOf(change.field, change.to)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Surface>
            ) : null}
            {plan.warnings.length > 0 ? (
              <Callout status="info" title="Avisos">
                <ul className="list-disc space-y-1 pl-4">
                  {plan.warnings.map((warning) => (
                    <li key={warning}>{warning}</li>
                  ))}
                </ul>
              </Callout>
            ) : null}
            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="button"
                aria-label="Ensayar en PeopleNet"
                onClick={rehearse}
                disabled={rehearsing || plan.errors.length > 0}
                aria-busy={rehearsing}
              >
                <FlaskConical aria-hidden="true" className="size-4" />
                {rehearsing ? "Ensayando…" : "Ensayar en PeopleNet (sin guardar)"}
              </Button>
              {mode === "directo" ? (
                <Button
                  type="button"
                  variant="outline"
                  aria-label="Grabar en PeopleNet"
                  onClick={save}
                  disabled={saving || plan.errors.length > 0}
                  aria-busy={saving}
                >
                  <Save aria-hidden="true" className="size-4" />
                  {saving ? "Grabando…" : "Grabar en PeopleNet"}
                </Button>
              ) : (
                <Button type="button" variant="outline" disabled aria-disabled="true">
                  <Lock aria-hidden="true" className="size-4" />
                  Grabar en PeopleNet
                </Button>
              )}
              <span className="text-xs text-muted-foreground">
                El ensayo ejecuta las filas en una transacción y la deshace: comprueba claves, tipos
                y obligatorios sin dejar nada escrito.{" "}
                {mode === "directo"
                  ? "La grabación confirma la transacción y el cambio queda en PeopleNet."
                  : "La grabación está desactivada en este servidor."}
              </span>
            </div>
          </div>
        </Section>
      ) : null}

      {report ? (
        <Section
          title={report.committed ? "Grabado en PeopleNet" : "Ensayo en PeopleNet"}
          description={`${report.executed} operaciones ejecutadas, ${report.failed} rechazadas. ${
            report.committed
              ? "La transacción se ha confirmado: el cambio está en PeopleNet."
              : "La transacción se ha deshecho: no hay nada escrito."
          }`}
        >
          <div className="space-y-4">
            <Callout
              status={report.failed === 0 ? "success" : "error"}
              title={
                report.failed > 0
                  ? `PeopleNet rechazó ${report.failed} de ${report.executed} filas`
                  : report.committed
                    ? "El cambio está grabado en PeopleNet"
                    : "PeopleNet aceptó todas las filas"
              }
            >
              {report.failed > 0
                ? "Mira el mensaje de cada fila rechazada: es el error exacto que devolvió SQL Server. Nada se ha grabado."
                : report.committed
                  ? "Ábrelo en Meta4 para contrastar los tramos del rol."
                  : "Las claves, los tipos y los obligatorios son válidos. Al terminar se ha hecho ROLLBACK, así que la persona sigue como estaba."}
            </Callout>
            {report.failed > 0 ? (
              <Surface flush>
                <Table
                  data={rehearsalSteps.filter((step) => step.status === "error")}
                  columns={REHEARSAL_COLUMNS}
                  getRowId={(row) => row.id}
                  autoHeight
                  variableRowHeight
                  emptyState="Sin filas rechazadas."
                />
              </Surface>
            ) : null}
          </div>
        </Section>
      ) : null}
    </div>
  );
}
