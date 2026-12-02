"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, FlaskConical, Search } from "lucide-react";

import {
  getJobChangePlanAction,
  getJobChangeSituationAction,
  rehearseJobChangeAction,
  saveJobChangeAction,
} from "@/app/actions/job-change";
import {
  Accordion,
  Button,
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  Input,
  Modal,
  RadioGroup,
  RadioGroupItem,
  Surface,
  ToastNotice,
  type ProductToastStatus,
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
import { normalizeEmployeeId } from "@/lib/meta4/job-change/request";
import type {
  JobChangeMode,
  JobChangePlan,
  JobChangeRehearsalReport,
  JobChangeRequest,
  JobChangeSituation,
} from "@/lib/meta4/job-change/types";
import { cn } from "@/lib/utils";

type Draft = Omit<JobChangeRequest, "employeeId">;
type Pending = "search" | "review" | "rehearse" | "save";
type Notice = { title: string; description?: string; status?: ProductToastStatus };
type Step = 0 | 1 | 2;

const STEPS = ["Persona", "Cambio", "Revisión"] as const;
const STEP_HEADINGS = ["Buscar persona", "Configurar el cambio", "Revisar el cambio"] as const;
const OCCUPATION = {
  hours: { field: "occupationHours", label: "Horas" },
  ejc: { field: "occupationEjc", label: "EJC" },
  headcount: { field: "occupationHeadcount", label: "Efectivos" },
} as const;
const EDITABLE_FIELDS = JOB_CHANGE_HISTORY_SPECS.filter(
  (field) => !field.derived && !field.readOnly,
);
const EMPTY = "—";
const ACCORDION_STYLES = {
  trigger: "min-h-11 px-2",
  title: "text-sm",
  description: "px-2",
};

function formatDate(value: string) {
  if (value.startsWith(END_OF_TIME)) return "Vigente";
  const [year, month, day] = value.slice(0, 10).split("-");
  return year && month && day ? `${day}/${month}/${year}` : value;
}

function draftFor(situation?: JobChangeSituation): Draft {
  const extras = situation?.fields.find((field) => field.field === "position")?.slices[0]?.extras;
  return {
    cutDate: new Date().toLocaleDateString("sv-SE"),
    reason: "",
    positionChoice: situation?.role.internalRoleType === "0" ? "position" : "job",
    occupationType: extras?.SCO_NUM_HOURS
      ? "hours"
      : extras?.SCO_NUM_EJC
        ? "ejc"
        : extras?.SCO_NUM_HEADCOUNT
          ? "headcount"
          : "hours",
    occupationHours: extras?.SCO_NUM_HOURS ?? "",
    occupationEjc: extras?.SCO_NUM_EJC ?? "",
    occupationHeadcount: extras?.SCO_NUM_HEADCOUNT ?? "",
    values: {},
  };
}

function requestFor(draft: Draft, employeeId: string): JobChangeRequest {
  const occupationType = draft.positionChoice === "position" ? draft.occupationType : null;
  return {
    ...draft,
    employeeId,
    occupationHours: occupationType === "hours" ? draft.occupationHours : "",
    occupationEjc: occupationType === "ejc" ? draft.occupationEjc : "",
    occupationHeadcount: occupationType === "headcount" ? draft.occupationHeadcount : "",
  };
}

/** Lista de catálogo de PeopleNet con búsqueda por ID o nombre. */
function CatalogSelect({
  label,
  options,
  value,
  onValueChange,
  unavailable = false,
  busy = false,
  error,
}: {
  label: string;
  options: readonly HireCatalogOption[];
  value: string;
  onValueChange: (value: string) => void;
  unavailable?: boolean;
  busy?: boolean;
  error?: string;
}) {
  const id = useId();
  return (
    <div className="min-w-0 space-y-1.5">
      <span id={`${id}-label`} className="block text-xs font-medium text-muted-foreground">
        {label}
      </span>
      <Combobox value={value} onValueChange={onValueChange} disabled={unavailable || busy}>
        <ComboboxTrigger className="h-11 rounded-full">
          <ComboboxInput
            aria-label={label}
            aria-labelledby={`${id}-label`}
            aria-invalid={Boolean(error) || undefined}
            aria-describedby={error ? `${id}-error` : undefined}
            placeholder={unavailable ? "Catálogo no disponible" : "Buscar por código o nombre"}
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
      {error ? (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function UsersJobChange({
  catalogs,
  mode = "ensayo",
}: {
  catalogs: HireCatalogState;
  mode?: JobChangeMode;
}) {
  const [step, setStep] = useState<Step>(0);
  const [employeeId, setEmployeeId] = useState("");
  const [employeeError, setEmployeeError] = useState("");
  const [situation, setSituation] = useState<JobChangeSituation | null>(null);
  const [draft, setDraft] = useState<Draft>(draftFor);
  const [plan, setPlan] = useState<JobChangePlan | null>(null);
  const [report, setReport] = useState<JobChangeRehearsalReport | null>(null);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [pending, setPending] = useState<Pending | null>(null);
  const inFlight = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const changeForm = useRef<HTMLFormElement>(null);
  const previousStep = useRef(step);
  const headingId = useId();
  const cutDateErrors = plan?.fieldErrors?.cutDate?.join(" ");
  const committed = report?.committed === true;

  useEffect(() => {
    if (previousStep.current !== step || committed) {
      previousStep.current = step;
      heading.current?.focus();
    }
  }, [committed, step]);

  useEffect(() => {
    if (pending || step !== 1 || !plan?.errors.length) return;
    changeForm.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [pending, plan, step]);

  const options = (source: HireCatalogSource) =>
    catalogs.status === "ready" ? (catalogs.catalogs[source] ?? []) : [];

  const nameOf = (field: JobChangeFieldId, id: string | null) => {
    if (!id) return EMPTY;
    const source = JOB_CHANGE_HISTORY_SPECS.find((entry) => entry.id === field)?.catalog;
    const found = source ? options(source).find((option) => option.id === id) : undefined;
    return found?.name ? `${id} · ${found.name}` : id;
  };

  function updateDraft(patch: Partial<Draft>) {
    setDraft((current) => ({ ...current, ...patch }));
    setPlan(null);
    setReport(null);
    setNotice(null);
  }

  async function run(kind: Pending, action: () => Promise<void>) {
    if (inFlight.current) return;
    inFlight.current = true;
    setPending(kind);
    setNotice(null);
    try {
      await action();
    } catch {
      if (kind === "save") {
        setStep(0);
        setSituation(null);
        setPlan(null);
        setReport(null);
        setNotice({
          title: "No se pudo confirmar el resultado",
          description: "Consulta la situación actual en PeopleNet antes de volver a grabar.",
        });
      } else {
        setNotice({
          title: "No se pudo completar la operación",
          description: "Vuelve a intentarlo.",
        });
      }
    } finally {
      inFlight.current = false;
      setPending(null);
    }
  }

  function search(event: FormEvent) {
    event.preventDefault();
    const id = normalizeEmployeeId(employeeId);
    if (!id) {
      setEmployeeError("Introduce una matrícula válida.");
      return;
    }
    void run("search", async () => {
      const result = await getJobChangeSituationAction(id);
      if (!result.ok) {
        setNotice({ title: "No se pudo encontrar la persona", description: result.message });
        return;
      }
      if (
        situation?.employeeId !== result.situation.employeeId ||
        situation.society !== result.situation.society
      ) {
        setDraft(draftFor(result.situation));
      }
      setSituation(result.situation);
      setPlan(null);
      setReport(null);
      setStep(1);
    });
  }

  function prepare(event: FormEvent) {
    event.preventDefault();
    if (!situation) return;
    const request = requestFor(draft, situation.employeeId);
    void run("review", async () => {
      const result = await getJobChangePlanAction(request);
      if (!result.ok) {
        setNotice({ title: "No se pudo preparar el cambio", description: result.message });
        return;
      }
      setSituation(result.situation);
      setPlan(result.plan);
      setReport(null);
      if (result.plan.errors.length) {
        setNotice({ title: "Revisa los datos del cambio", description: result.plan.errors[0] });
        return;
      }
      if (result.plan.warnings.length) {
        setNotice({
          status: "warning",
          title: "Revisa los avisos antes de continuar",
          description:
            result.plan.warnings.length === 1
              ? result.plan.warnings[0]
              : "Consulta los avisos en la revisión del cambio.",
        });
      }
      setStep(2);
    });
  }

  function execute(commit: boolean) {
    if (
      !situation ||
      !plan ||
      plan.errors.length ||
      report?.committed ||
      (commit && mode !== "directo")
    )
      return;
    const request = requestFor(draft, situation.employeeId);
    setConfirming(false);
    void run(commit ? "save" : "rehearse", async () => {
      const action = commit ? saveJobChangeAction : rehearseJobChangeAction;
      const result = await action(request);
      if (!result.ok) {
        setReport(null);
        setNotice({
          title: commit ? "No se pudo grabar el cambio" : "No se pudo completar el ensayo",
          description: result.message,
        });
        return;
      }
      setSituation(result.situation);
      setPlan(result.plan);
      setReport(result.report);
      if (result.report.committed) {
        setNotice({
          title: "Cambio guardado en PeopleNet",
          description: result.refreshWarning,
          status: result.refreshWarning ? "warning" : "success",
        });
      } else if (result.report.failed || commit) {
        setNotice({
          title: commit ? "PeopleNet rechazó el cambio" : "PeopleNet rechazó el ensayo",
          description: "Puedes consultar los detalles en la revisión.",
        });
      } else {
        setNotice({
          title: "Ensayo completado",
          description: "PeopleNet validó el cambio. La situación sigue igual.",
          status: "success",
        });
      }
    });
  }

  function back(target: Step) {
    if (inFlight.current) return;
    setNotice(null);
    setStep(target);
  }

  function startOver() {
    setSituation(null);
    setEmployeeId("");
    setEmployeeError("");
    setDraft(draftFor());
    setPlan(null);
    setReport(null);
    back(0);
  }

  const renderCatalog = (field: (typeof EDITABLE_FIELDS)[number]) => (
    <CatalogSelect
      key={field.id}
      label={field.label}
      options={field.catalog ? options(field.catalog) : []}
      value={draft.values[field.id] ?? ""}
      onValueChange={(value) => updateDraft({ values: { ...draft.values, [field.id]: value } })}
      unavailable={catalogs.status !== "ready" || !field.catalog}
      busy={Boolean(pending)}
      error={
        field.id === "job" || field.id === "position"
          ? plan?.fieldErrors?.[field.id]?.join(" ")
          : undefined
      }
    />
  );
  const occupation = OCCUPATION[draft.occupationType];
  const personName = situation?.personName ?? situation?.employeeId;
  const rejected = report?.steps.filter((entry) => entry.status === "error") ?? [];
  const finishLabel = committed ? "Resumen del cambio aplicado" : STEP_HEADINGS[step];

  return (
    <div className="mx-auto w-full max-w-3xl space-y-4 px-4 py-5 sm:px-6 sm:py-7">
      {notice && !pending ? <ToastNotice {...notice} /> : null}
      {catalogs.status === "unavailable" ? (
        <ToastNotice title="Catálogos no disponibles" description={catalogs.message} />
      ) : null}
      <ol aria-label="Pasos del cambio" className="grid grid-cols-3 gap-2 sm:gap-4">
        {STEPS.map((label, index) => {
          const current = index === step;
          const passed = index < step;
          return (
            <li
              key={label}
              aria-current={current ? "step" : undefined}
              className={cn(
                "flex min-w-0 items-center gap-1.5 border-b-2 pb-2.5 text-xs font-medium sm:gap-2 sm:text-sm",
                current ? "border-primary text-foreground" : "border-border text-muted-foreground",
              )}
            >
              <span
                className={cn(
                  "grid size-6 shrink-0 place-items-center rounded-full text-xs",
                  current ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
                )}
                aria-hidden="true"
              >
                {passed ? <Check className="size-3.5" /> : index + 1}
              </span>
              {label}
              {passed ? <span className="sr-only"> completado</span> : null}
            </li>
          );
        })}
      </ol>
      <Surface aria-labelledby={headingId} aria-busy={Boolean(pending)}>
        <div className="space-y-4 sm:space-y-5">
          <header className="space-y-1">
            <h2
              id={headingId}
              ref={heading}
              tabIndex={-1}
              className="w-fit rounded-sm text-lg font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-ring"
            >
              {finishLabel}
            </h2>
            {step > 0 && situation ? (
              <p className="text-sm break-words text-muted-foreground">
                <span className="font-medium text-foreground">{personName}</span>
                {situation.personName ? ` · ${situation.employeeId}` : ""}
              </p>
            ) : null}
          </header>

          {step === 0 ? (
            <form
              onSubmit={search}
              className="grid items-start gap-3 sm:grid-cols-[minmax(0,1fr)_auto]"
            >
              <Input
                label="Matrícula"
                name="employeeId"
                value={employeeId}
                onChange={(value) => {
                  setEmployeeId(value);
                  setEmployeeError("");
                  setNotice(null);
                }}
                autoComplete="off"
                disabled={Boolean(pending)}
                error={employeeError}
              />
              <Button
                type="submit"
                className="w-full sm:mt-6 sm:w-auto"
                disabled={Boolean(pending) || !employeeId.trim()}
              >
                <Search aria-hidden="true" className="size-4" />
                {pending === "search" ? "Buscando…" : "Buscar persona"}
              </Button>
            </form>
          ) : null}

          {step === 1 && situation ? (
            <>
              <Accordion
                classNames={ACCORDION_STYLES}
                items={[
                  {
                    id: "situation",
                    title: "Situación actual",
                    description: (
                      <div className="space-y-3">
                        <p className="text-xs text-muted-foreground">
                          {`Rol ${situation.role.order} · ${formatDate(situation.role.startDate)} – ${formatDate(situation.role.endDate)}`}
                        </p>
                        <dl className="grid gap-3 text-sm sm:grid-cols-2">
                          {situation.fields.map((field) => (
                            <div key={field.field} className="min-w-0">
                              <dt className="text-xs text-muted-foreground">{field.label}</dt>
                              <dd className="break-words text-foreground">
                                {nameOf(field.field, field.slices[0]?.value ?? null)}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    ),
                  },
                ]}
              />
              <form ref={changeForm} onSubmit={prepare} className="space-y-4 sm:space-y-5">
                <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                  <Input
                    label="Fecha efectiva"
                    type="date"
                    required
                    value={draft.cutDate}
                    disabled={Boolean(pending)}
                    error={cutDateErrors}
                    onChange={(cutDate) => updateDraft({ cutDate })}
                  />
                  <CatalogSelect
                    label="Motivo (opcional)"
                    options={options("changeReason")}
                    value={draft.reason}
                    onValueChange={(reason) => updateDraft({ reason })}
                    unavailable={catalogs.status !== "ready"}
                    busy={Boolean(pending)}
                  />
                </div>
                <fieldset disabled={Boolean(pending)} className="space-y-2">
                  <legend className="mb-1 text-xs font-medium text-muted-foreground">
                    Tipo de asignación
                  </legend>
                  <RadioGroup
                    aria-label="Tipo de asignación"
                    orientation="horizontal"
                    className="gap-4"
                    value={draft.positionChoice}
                    onValueChange={(value) => {
                      if (value === "job" || value === "position")
                        updateDraft({ positionChoice: value });
                    }}
                  >
                    <RadioGroupItem value="job" label="Puesto" />
                    <RadioGroupItem value="position" label="Posición" />
                  </RadioGroup>
                </fieldset>
                <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                  {EDITABLE_FIELDS.filter(
                    (field) => field.id === draft.positionChoice || field.id === "category",
                  ).map(renderCatalog)}
                </div>
                {draft.positionChoice === "position" ? (
                  <fieldset disabled={Boolean(pending)} className="space-y-3">
                    <legend className="mb-2 text-xs font-medium text-muted-foreground">
                      Ocupación de la posición
                    </legend>
                    <RadioGroup
                      aria-label="Tipo de ocupación"
                      orientation="horizontal"
                      className="gap-4"
                      value={draft.occupationType}
                      onValueChange={(value) => {
                        if (value === "hours" || value === "ejc" || value === "headcount") {
                          updateDraft({ occupationType: value });
                        }
                      }}
                    >
                      <RadioGroupItem value="hours" label="Horas" />
                      <RadioGroupItem value="ejc" label="EJC" />
                      <RadioGroupItem value="headcount" label="Efectivos" />
                    </RadioGroup>
                    <div className="max-w-3xs">
                      <Input
                        label={occupation.label}
                        inputMode={draft.occupationType === "headcount" ? "numeric" : "decimal"}
                        value={draft[occupation.field]}
                        error={plan?.fieldErrors?.occupation?.join(" ")}
                        onChange={(value) => updateDraft({ [occupation.field]: value })}
                      />
                    </div>
                  </fieldset>
                ) : null}
                <Accordion
                  classNames={ACCORDION_STYLES}
                  items={[
                    {
                      id: "additional",
                      title: "Más opciones",
                      description: (
                        <div className="grid gap-4 sm:grid-cols-2">
                          {EDITABLE_FIELDS.filter(
                            ({ id }) => id !== "job" && id !== "position" && id !== "category",
                          ).map(renderCatalog)}
                        </div>
                      ),
                    },
                  ]}
                />
                {plan?.errors.length ? (
                  <ul className="space-y-1 text-sm text-destructive">
                    {plan.errors
                      .filter(
                        (error) =>
                          !Object.values(plan.fieldErrors ?? {}).some((errors) =>
                            errors.includes(error),
                          ),
                      )
                      .map((error) => (
                        <li key={error}>{error}</li>
                      ))}
                  </ul>
                ) : null}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => back(0)}
                    disabled={Boolean(pending)}
                  >
                    <ArrowLeft aria-hidden="true" className="size-4" /> Atrás
                  </Button>
                  <Button type="submit" disabled={Boolean(pending) || catalogs.status !== "ready"}>
                    {pending === "review" ? "Preparando…" : "Revisar cambio"}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Button>
                </div>
              </form>
              {catalogs.status === "unavailable" ? (
                <p className="text-sm text-muted-foreground">
                  El cambio requiere los catálogos de PeopleNet.
                </p>
              ) : null}
            </>
          ) : null}

          {step === 2 && plan && situation ? (
            <>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <span className="font-medium">{formatDate(plan.cutDate)}</span>
                <span className="text-muted-foreground">
                  {plan.mode === "new-role"
                    ? `Nuevo rol · ${plan.roleOrder}`
                    : `Actualización del rol · ${plan.roleOrder}`}
                </span>
              </div>
              <dl className="divide-y divide-border border-y border-border">
                {plan.changes.map((change) => (
                  <div key={change.field} className="space-y-2 py-3">
                    <dt className="text-sm font-medium">{change.label}</dt>
                    <dd className="grid grid-cols-2 gap-3 text-sm sm:gap-5">
                      <div className="min-w-0 break-words text-muted-foreground">
                        <span className="mb-1 block text-xs">Actual</span>
                        {nameOf(change.field, change.from)}
                      </div>
                      <div className="min-w-0 break-words">
                        <span className="mb-1 block text-xs text-muted-foreground">Nuevo</span>
                        {nameOf(change.field, change.to)}
                      </div>
                    </dd>
                  </div>
                ))}
              </dl>
              {!committed && (plan.warnings.length > 0 || rejected.length > 0) ? (
                <Accordion
                  classNames={ACCORDION_STYLES}
                  items={[
                    ...(plan.warnings.length
                      ? [
                          {
                            id: "warnings",
                            title: "Ver avisos",
                            description: (
                              <ul className="list-disc space-y-1 pl-4">
                                {plan.warnings.map((warning) => (
                                  <li key={warning}>{warning}</li>
                                ))}
                              </ul>
                            ),
                          },
                        ]
                      : []),
                    ...(rejected.length
                      ? [
                          {
                            id: "rejected",
                            title: "Ver detalles del rechazo",
                            description: (
                              <ul className="space-y-2">
                                {rejected.map((entry, index) => (
                                  <li key={`${entry.label}-${index}`} className="break-words">
                                    <strong className="text-foreground">{entry.label}</strong> ·{" "}
                                    {entry.message ?? "PeopleNet rechazó la operación."}
                                  </li>
                                ))}
                              </ul>
                            ),
                          },
                        ]
                      : []),
                  ]}
                />
              ) : null}
              {committed ? (
                <div className="flex justify-end">
                  <Button type="button" onClick={startOver}>
                    Buscar otra persona
                  </Button>
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
                  <Button
                    type="button"
                    variant="ghost"
                    disabled={Boolean(pending)}
                    onClick={() => back(1)}
                  >
                    <ArrowLeft aria-hidden="true" className="size-4" /> Atrás
                  </Button>
                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      type="button"
                      variant={mode === "directo" ? "outline" : "primary"}
                      disabled={Boolean(pending)}
                      onClick={() => execute(false)}
                    >
                      <FlaskConical aria-hidden="true" className="size-4" />
                      {pending === "rehearse" ? "Ensayando…" : "Ensayar sin guardar"}
                    </Button>
                    {mode === "directo" ? (
                      <Button
                        type="button"
                        disabled={Boolean(pending)}
                        onClick={() => setConfirming(true)}
                      >
                        {pending === "save" ? "Grabando…" : "Grabar en PeopleNet"}
                      </Button>
                    ) : null}
                  </div>
                </div>
              )}
              {mode === "directo" && !committed ? (
                <Modal
                  open={confirming}
                  onOpenChange={setConfirming}
                  title="Confirmar cambio en PeopleNet"
                  description={`Se grabará el cambio de ${personName} con fecha efectiva ${formatDate(plan.cutDate)}.`}
                  footer={
                    <>
                      <Button type="button" variant="ghost" onClick={() => setConfirming(false)}>
                        Cancelar
                      </Button>
                      <Button type="button" onClick={() => execute(true)}>
                        Confirmar grabación
                      </Button>
                    </>
                  }
                />
              ) : null}
            </>
          ) : null}
        </div>
      </Surface>
    </div>
  );
}
