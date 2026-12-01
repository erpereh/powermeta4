"use client";

import { ArrowLeft, FlaskConical, Save } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { rehearseAppUserAction, saveAppUserAction } from "@/app/actions/app-users";
import {
  Avatar,
  Button,
  Callout,
  Input,
  Modal,
  Section,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  Surface,
} from "@/components/system";
import { PendingNotes } from "@/features/user-maintenance/read-only-fields";
import {
  APP_USER_EDITABLE_FIELDS,
  APP_USER_LOCKED_FIELDS,
  type AppUserEditableField,
  type AppUserFieldSection,
} from "@/lib/meta4/app-users/editable";
import type {
  AppUserAccount,
  AppUserEditor,
  AppUserWriteReport,
  AppUserWriteResult,
} from "@/lib/meta4/app-users/types";

/** Radix no admite un valor vacío en un elemento, así que se nombra. */
const EMPTY = "__vacio__";

const SECTIONS: readonly { id: AppUserFieldSection; title: string }[] = [
  { id: "usuario", title: "Datos de usuario" },
  { id: "contrasena", title: "Datos de contraseña" },
  { id: "acceso", title: "Otros datos" },
  { id: "conexiones", title: "Conexiones" },
  { id: "otros", title: "Campos adicionales" },
];

const BOOLEAN_OPTIONS = [
  { id: "1", name: "Sí" },
  { id: "0", name: "No" },
] as const;

const FIELD_STYLE = { field: "rounded-xl", input: "min-w-0" };

function ValueSelect({
  field,
  options,
  value,
  error,
  onChange,
}: {
  field: AppUserEditableField;
  options: readonly { id: string; name: string | null }[];
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  const labelId = useId();
  const errorId = useId();
  const selection = options.find(({ id }) => id === value);
  const label = selection ? (selection.name ?? selection.id) : "Sin valor";

  return (
    <div className="min-w-0 space-y-1.5">
      <span id={labelId} className="px-1 text-sm font-medium">
        {field.label}
        {field.required === true ? " *" : ""}
      </span>
      <Select
        value={value === "" ? EMPTY : value}
        onValueChange={(next) => onChange(next === EMPTY ? "" : next)}
      >
        <SelectTrigger
          aria-labelledby={labelId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={error ? "border-destructive" : undefined}
        >
          <span className="min-w-0 wrap-break-word text-start">{label}</span>
        </SelectTrigger>
        <SelectContent>
          {field.required === true ? null : <SelectItem value={EMPTY}>Sin valor</SelectItem>}
          {options.map((option) => (
            <SelectItem key={option.id} value={option.id}>
              {option.name === null ? option.id : `${option.name} · ${option.id}`}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error ? (
        <p id={errorId} role="alert" className="px-1 text-xs text-destructive">
          {error}
        </p>
      ) : null}
      {field.hint ? <p className="px-1 text-xs text-muted-foreground">{field.hint}</p> : null}
    </div>
  );
}

function EditableField({
  field,
  editor,
  value,
  error,
  onChange,
}: {
  field: AppUserEditableField;
  editor: AppUserEditor;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  if (field.kind === "boolText" || field.kind === "boolNumber") {
    return (
      <ValueSelect
        field={field}
        options={BOOLEAN_OPTIONS}
        value={value}
        error={error}
        onChange={onChange}
      />
    );
  }

  if (field.kind === "catalog") {
    const options = field.catalog ? editor.catalogs[field.catalog] : [];
    return (
      <ValueSelect
        field={field}
        options={options}
        value={value}
        error={error}
        onChange={onChange}
      />
    );
  }

  const type =
    field.kind === "date" ? "date" : field.kind === "datetime" ? "datetime-local" : "text";

  return (
    <div className="min-w-0 space-y-1">
      <Input
        label={field.required === true ? `${field.label} *` : field.label}
        type={type}
        value={value}
        maxLength={field.maxLength}
        inputMode={field.kind === "number" ? "numeric" : undefined}
        error={error}
        onChange={onChange}
        classNames={FIELD_STYLE}
      />
      {field.hint ? <p className="px-1 text-xs text-muted-foreground">{field.hint}</p> : null}
    </div>
  );
}

/** Lo que hizo el ensayo o la grabación, columna a columna. */
function WriteReport({ report }: { report: AppUserWriteReport }) {
  if (report.changes.length === 0) {
    return (
      <Callout title="No hay nada que grabar">
        Los campos coinciden con lo que ya tiene PeopleNet.
      </Callout>
    );
  }

  return (
    <Callout
      status={report.committed ? "success" : "info"}
      title={
        report.committed
          ? `Grabado en PeopleNet: ${report.changes.length} campos`
          : `Ensayo correcto: ${report.changes.length} campos, transacción deshecha`
      }
    >
      <ul className="space-y-1">
        {report.changes.map((change) => (
          <li key={change.column}>
            <span className="font-medium">{change.label}</span>: {change.from ?? "sin valor"} →{" "}
            {change.to ?? "sin valor"}
          </li>
        ))}
      </ul>
      {report.committed ? null : (
        <p className="mt-2 text-xs">
          PeopleNet aceptó el cambio y la transacción acabó en ROLLBACK: no se ha escrito nada.
        </p>
      )}
    </Callout>
  );
}

export function ApplicationUserEditor({
  editor,
  onBack,
}: {
  editor: AppUserEditor;
  onBack: () => void;
}) {
  const [values, setValues] = useState<Record<string, string>>({ ...editor.values });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<string | null>(null);
  const [report, setReport] = useState<AppUserWriteReport | null>(null);
  const [account, setAccount] = useState<AppUserAccount>(editor.account);
  const [pending, setPending] = useState<"ensayo" | "grabar" | null>(null);
  const [confirm, setConfirm] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    heading.current?.focus();
    return () => {
      mounted.current = false;
    };
  }, []);

  const setField = (column: string, value: string) => {
    setValues((current) => ({ ...current, [column]: value }));
    setErrors(({ [column]: _removed, ...rest }) => rest);
    setReport(null);
  };

  const handle = (result: AppUserWriteResult) => {
    if (!mounted.current) return;
    if (!result.ok) {
      setReport(null);
      setMessage(result.message);
      setErrors(
        Object.fromEntries((result.errors ?? []).map(({ column, message }) => [column, message])),
      );
      return;
    }
    setErrors({});
    setMessage(null);
    setReport(result.report);
    setAccount(result.account);
  };

  const run = async (intent: "ensayo" | "grabar") => {
    if (pending !== null) return;
    setPending(intent);
    setMessage(null);
    try {
      const input = { appUserId: account.appUserId, values };
      handle(
        intent === "ensayo" ? await rehearseAppUserAction(input) : await saveAppUserAction(input),
      );
    } catch {
      if (mounted.current) {
        setMessage("No se pudo contactar con el servidor. Inténtalo de nuevo.");
      }
    } finally {
      if (mounted.current) setPending(null);
    }
  };

  const direct = editor.mode === "directo";

  return (
    <>
      <form
        noValidate
        onSubmit={(event) => event.preventDefault()}
        aria-labelledby="application-user-heading"
        className="space-y-6"
      >
        <Surface aria-labelledby="application-user-heading">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <Avatar name={account.personName} className="size-11 shrink-0" />
              <div className="min-w-0 space-y-1">
                <p className="text-xs text-muted-foreground">Persona asociada</p>
                <h2
                  ref={heading}
                  id="application-user-heading"
                  tabIndex={-1}
                  className="wrap-break-word text-lg font-semibold tracking-tight focus:outline-none"
                >
                  {account.personName}
                </h2>
                <dl className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
                  <div className="flex flex-wrap gap-x-1.5">
                    <dt className="text-muted-foreground">ID de persona</dt>
                    <dd className="font-medium">{account.personId}</dd>
                  </div>
                  <div className="flex flex-wrap gap-x-1.5">
                    <dt className="text-muted-foreground">ID de usuario de aplicación</dt>
                    <dd className="font-medium">{account.appUserId}</dd>
                  </div>
                </dl>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={onBack}>
              <ArrowLeft className="size-4" aria-hidden />
              Cambiar persona
            </Button>
          </div>
        </Surface>

        <Callout
          status={direct ? "error" : "info"}
          title={direct ? "Grabación activada en este servidor" : "Servidor en modo ensayo"}
        >
          {direct
            ? "«Grabar en PeopleNet» confirma el UPDATE sobre M4RSC_APPUSER. Esa tabla no tiene auditoría: solo quedan el usuario, el rol y la fecha de la última modificación en la propia fila."
            : "Puedes ensayar el cambio: se ejecuta en una transacción que acaba siempre en ROLLBACK. Para grabar de verdad hace falta META4_APP_USER_MODE=directo."}
        </Callout>

        {message ? (
          <p role="alert" className="text-sm text-destructive">
            {message}
          </p>
        ) : null}

        {report ? <WriteReport report={report} /> : null}

        {SECTIONS.map(({ id, title }) => {
          const fields = APP_USER_EDITABLE_FIELDS.filter((field) => field.section === id);
          if (fields.length === 0) return null;
          return (
            <Section key={id} title={title} headingLevel={3} headingId={`application-user-${id}`}>
              <Surface>
                <div className="grid min-w-0 gap-4 sm:grid-cols-2">
                  {fields.map((field) => (
                    <EditableField
                      key={field.column}
                      field={field}
                      editor={editor}
                      value={values[field.column] ?? ""}
                      error={errors[field.column]}
                      onChange={(value) => setField(field.column, value)}
                    />
                  ))}
                </div>
              </Surface>
            </Section>
          );
        })}

        <Section
          title="Alias de usuario de aplicación"
          headingLevel={3}
          headingId="application-user-alias"
        >
          <Surface>
            {account.aliases === null ? (
              <p className="text-sm text-muted-foreground">
                Pendiente: la lectura de los alias no se ha podido completar.
              </p>
            ) : account.aliases.length === 0 ? (
              <p className="text-sm text-muted-foreground">Sin alias</p>
            ) : (
              <ul aria-label="Alias de usuario" className="space-y-2">
                {account.aliases.map((alias) => (
                  <li key={`${alias.name}-${alias.domainId ?? ""}`} className="text-sm">
                    <span className="font-medium">{alias.name}</span>{" "}
                    <span className="text-muted-foreground">
                      {alias.domainName ?? alias.domainId ?? "sin dominio"}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-2 text-xs text-muted-foreground">
              Los alias se guardan en M4RSC_USER_ALIAS, que esta pantalla no modifica.
            </p>
          </Surface>
        </Section>

        <Section
          title="Campos que no se editan"
          headingLevel={3}
          headingId="application-user-locked"
        >
          <Surface>
            <dl className="space-y-3 text-sm">
              {APP_USER_LOCKED_FIELDS.map((field) => (
                <div key={field.column} className="space-y-0.5">
                  <dt className="font-medium">{field.label}</dt>
                  <dd className="text-xs text-muted-foreground">{field.reason}</dd>
                </div>
              ))}
            </dl>
          </Surface>
        </Section>

        <PendingNotes notes={account.pending} />

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={pending !== null}
            onClick={() => {
              void run("ensayo");
            }}
          >
            <FlaskConical className="size-4" aria-hidden />
            {pending === "ensayo" ? "Ensayando…" : "Ensayar en PeopleNet (sin guardar)"}
          </Button>
          <Button
            type="button"
            disabled={!direct || pending !== null}
            title={direct ? undefined : "Necesita META4_APP_USER_MODE=directo"}
            onClick={() => setConfirm(true)}
          >
            <Save className="size-4" aria-hidden />
            Grabar en PeopleNet
          </Button>
        </div>
      </form>

      {confirm ? (
        <Modal
          open
          onOpenChange={(open) => {
            if (!open) setConfirm(false);
          }}
          title="Grabar el cambio en PeopleNet"
          description="El UPDATE se confirma sobre M4RSC_APPUSER y no hay tabla de auditoría donde quede registrado."
          footer={
            <>
              <Button variant="outline" size="sm" onClick={() => setConfirm(false)}>
                Cancelar
              </Button>
              <Button
                size="sm"
                disabled={pending !== null}
                onClick={() => {
                  setConfirm(false);
                  void run("grabar");
                }}
              >
                Grabar
              </Button>
            </>
          }
        />
      ) : null}
    </>
  );
}
