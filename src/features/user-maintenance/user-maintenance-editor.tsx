"use client";

import { ArrowLeft, FlaskConical, Plus, Save, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { rehearseUserMaintenanceAction, saveUserMaintenanceAction } from "@/app/actions/app-users";
import { Avatar, Button, Callout, Input, Modal, Section, Surface } from "@/components/system";
import { userMaintenanceFields } from "@/lib/meta4/app-users/editable";
import type {
  UserMaintenanceAccessValue,
  UserMaintenanceAliasValue,
  UserMaintenanceEditor,
  UserMaintenanceReport,
  UserMaintenanceWriteResult,
} from "@/lib/meta4/app-users/types";

import { EditableField, FIELD_GRID, FIELD_STYLE, ValueSelect } from "./editable-field";

const EMPTY_ACCESS: UserMaintenanceAccessValue = {
  appRole: "",
  society: "",
  start: "",
  end: "",
};

const OPERATION_LABEL = { insert: "alta", update: "cambio", delete: "baja" } as const;

/** Lo que hizo el ensayo o la grabación de la pantalla completa. */
function WriteReport({ report }: { report: UserMaintenanceReport }) {
  const total = report.account.length + report.accesses.length + report.aliases.length;
  if (total === 0) {
    return (
      <Callout title="No hay nada que grabar">
        La ficha coincide con lo que ya tiene PeopleNet.
      </Callout>
    );
  }

  return (
    <Callout
      status={report.committed ? "success" : "info"}
      title={
        report.committed
          ? `Grabado en PeopleNet: ${total} cambios`
          : `Ensayo correcto: ${total} cambios, transacción deshecha`
      }
    >
      <ul className="space-y-1">
        {report.account.map((change) => (
          <li key={change.column}>
            <span className="font-medium">{change.label}</span>: {change.from ?? "sin valor"} →{" "}
            {change.to ?? "sin valor"}
          </li>
        ))}
        {report.accesses.map((operation) => (
          <li key={`${operation.kind}-${operation.appRole}-${operation.society}`}>
            Perfil {operation.appRole} en {operation.society}: {OPERATION_LABEL[operation.kind]}
          </li>
        ))}
        {report.aliases.map((operation) => (
          <li key={`${operation.kind}-${operation.domain}`}>
            Alias en {operation.domain}: {OPERATION_LABEL[operation.kind]}
          </li>
        ))}
      </ul>
      {report.committed ? null : (
        <p className="mt-2 text-xs">
          PeopleNet aceptó cada sentencia y la transacción acabó en ROLLBACK: no se ha escrito nada.
        </p>
      )}
    </Callout>
  );
}

export function UserMaintenanceEditorScreen({
  editor,
  onBack,
}: {
  editor: UserMaintenanceEditor;
  onBack: () => void;
}) {
  const [values, setValues] = useState<Record<string, string>>({ ...editor.values });
  const [accesses, setAccesses] = useState<UserMaintenanceAccessValue[]>([...editor.accesses]);
  const [aliases, setAliases] = useState<UserMaintenanceAliasValue[]>([...(editor.aliases ?? [])]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [issues, setIssues] = useState<readonly string[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [report, setReport] = useState<UserMaintenanceReport | null>(null);
  const [record, setRecord] = useState(editor.record);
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

  const clearResult = () => {
    setReport(null);
    setIssues([]);
  };

  const setField = (column: string, value: string) => {
    setValues((current) => ({ ...current, [column]: value }));
    setErrors(({ [column]: _removed, ...rest }) => rest);
    clearResult();
  };

  const changeAccess = (index: number, patch: Partial<UserMaintenanceAccessValue>) => {
    setAccesses((current) =>
      current.map((access, position) => (position === index ? { ...access, ...patch } : access)),
    );
    clearResult();
  };

  const handle = (result: UserMaintenanceWriteResult) => {
    if (!mounted.current) return;
    if (!result.ok) {
      setReport(null);
      setMessage(result.message);
      setIssues(result.issues ?? []);
      setErrors(
        Object.fromEntries((result.errors ?? []).map(({ column, message }) => [column, message])),
      );
      return;
    }
    setErrors({});
    setIssues([]);
    setMessage(null);
    setReport(result.report);
    setRecord(result.editor.record);
    if (result.report.committed) {
      setValues({ ...result.editor.values });
      setAccesses([...result.editor.accesses]);
      setAliases([...(result.editor.aliases ?? [])]);
    }
  };

  const run = async (intent: "ensayo" | "grabar") => {
    if (pending !== null) return;
    setPending(intent);
    setMessage(null);
    try {
      const input = { appUserId: record.appUserId, values, accesses, aliases };
      handle(
        intent === "ensayo"
          ? await rehearseUserMaintenanceAction(input)
          : await saveUserMaintenanceAction(input),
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
  const fields = userMaintenanceFields();

  return (
    <>
      <form
        noValidate
        onSubmit={(event) => event.preventDefault()}
        aria-labelledby="maintenance-user-heading"
        className="space-y-6"
      >
        <Surface aria-labelledby="maintenance-user-heading">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <Avatar name={record.personName} className="size-11 shrink-0" />
              <div className="min-w-0">
                <h2
                  ref={heading}
                  id="maintenance-user-heading"
                  tabIndex={-1}
                  className="wrap-break-word text-lg font-semibold tracking-tight focus:outline-none"
                >
                  {record.personName}
                </h2>
                <dl className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                  <div className="flex flex-wrap gap-x-1.5">
                    <dt className="text-muted-foreground">ID Persona</dt>
                    <dd className="font-medium">{record.personId}</dd>
                  </div>
                  <div className="flex flex-wrap gap-x-1.5">
                    <dt className="text-muted-foreground">ID Usuario de aplicación</dt>
                    <dd className="font-medium">{record.appUserId}</dd>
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
            ? "«Grabar en PeopleNet» confirma en una sola transacción el UPDATE de la cuenta y las altas, cambios y bajas de perfiles y alias. Ninguna de las tres tablas tiene auditoría."
            : "Puedes ensayar la pantalla completa: se ejecuta en una transacción que acaba siempre en ROLLBACK. Para grabar de verdad hace falta META4_APP_USER_MODE=directo."}
        </Callout>

        {message ? (
          <p role="alert" className="text-sm text-destructive">
            {message}
          </p>
        ) : null}

        {issues.length > 0 ? (
          <Callout status="error" title="Revisa los perfiles y los alias">
            <ul className="list-disc space-y-1 ps-4">
              {issues.map((issue) => (
                <li key={issue}>{issue}</li>
              ))}
            </ul>
          </Callout>
        ) : null}

        {report ? <WriteReport report={report} /> : null}

        <Section title="Datos de la cuenta" headingLevel={3} headingId="maintenance-account">
          <Surface>
            <div className={FIELD_GRID}>
              {fields.map((field) => (
                <EditableField
                  key={field.column}
                  field={field}
                  catalogs={editor.catalogs}
                  value={values[field.column] ?? ""}
                  error={errors[field.column]}
                  onChange={(value) => setField(field.column, value)}
                />
              ))}
            </div>
          </Surface>
        </Section>

        <Section
          title="Perfiles y accesos por sociedad"
          headingLevel={3}
          headingId="maintenance-profiles"
        >
          <Surface>
            {accesses.length === 0 ? (
              <p className="text-sm text-muted-foreground">Sin perfiles asignados</p>
            ) : (
              <ul aria-label="Perfiles y accesos" className="space-y-4">
                {accesses.map((access, index) => (
                  <li
                    key={`${index}-${access.appRole}-${access.society}`}
                    className="space-y-3 border-b border-border/60 pb-4 last:border-0 last:pb-0"
                  >
                    <div className={FIELD_GRID}>
                      <ValueSelect
                        label="Perfil"
                        required
                        options={editor.catalogs.appRoles}
                        value={access.appRole}
                        onChange={(value) => changeAccess(index, { appRole: value })}
                      />
                      <ValueSelect
                        label="Sociedad"
                        required
                        options={editor.catalogs.societies}
                        value={access.society}
                        onChange={(value) => changeAccess(index, { society: value })}
                      />
                      <Input
                        label="Inicio de vigencia"
                        type="date"
                        value={access.start}
                        onChange={(value) => changeAccess(index, { start: value })}
                        classNames={FIELD_STYLE}
                      />
                      <Input
                        label="Fin de vigencia"
                        type="date"
                        value={access.end}
                        onChange={(value) => changeAccess(index, { end: value })}
                        classNames={FIELD_STYLE}
                      />
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      aria-label={`Quitar el perfil ${access.appRole || "nuevo"} de ${access.society || "su sociedad"}`}
                      onClick={() => {
                        setAccesses((current) =>
                          current.filter((_item, position) => position !== index),
                        );
                        clearResult();
                      }}
                    >
                      <Trash2 className="size-4" aria-hidden />
                      Quitar
                    </Button>
                  </li>
                ))}
              </ul>
            )}
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={() => {
                setAccesses((current) => [...current, EMPTY_ACCESS]);
                clearResult();
              }}
            >
              <Plus className="size-4" aria-hidden />
              Añadir perfil
            </Button>
          </Surface>
        </Section>

        <Section title="Alias de usuario" headingLevel={3} headingId="maintenance-alias">
          <Surface>
            {editor.aliases === null ? (
              <p className="text-sm text-muted-foreground">
                Pendiente: la lectura de los alias no se ha podido completar, así que no se pueden
                editar.
              </p>
            ) : (
              <>
                {aliases.length === 0 ? (
                  <p className="text-sm text-muted-foreground">Sin alias</p>
                ) : (
                  <ul aria-label="Alias de usuario" className="space-y-4">
                    {aliases.map((alias, index) => (
                      <li
                        key={`${index}-${alias.domain}`}
                        className="space-y-3 border-b border-border/60 pb-4 last:border-0 last:pb-0"
                      >
                        <div className={FIELD_GRID}>
                          <ValueSelect
                            label="Dominio"
                            required
                            options={editor.catalogs.domains}
                            value={alias.domain}
                            onChange={(value) => {
                              setAliases((current) =>
                                current.map((item, position) =>
                                  position === index ? { ...item, domain: value } : item,
                                ),
                              );
                              clearResult();
                            }}
                          />
                          <Input
                            label="Alias"
                            value={alias.alias}
                            maxLength={255}
                            onChange={(value) => {
                              setAliases((current) =>
                                current.map((item, position) =>
                                  position === index ? { ...item, alias: value } : item,
                                ),
                              );
                              clearResult();
                            }}
                            classNames={FIELD_STYLE}
                          />
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          aria-label={`Quitar el alias de ${alias.domain || "su dominio"}`}
                          onClick={() => {
                            setAliases((current) =>
                              current.filter((_item, position) => position !== index),
                            );
                            clearResult();
                          }}
                        >
                          <Trash2 className="size-4" aria-hidden />
                          Quitar
                        </Button>
                      </li>
                    ))}
                  </ul>
                )}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={() => {
                    setAliases((current) => [...current, { domain: "", alias: "" }]);
                    clearResult();
                  }}
                >
                  <Plus className="size-4" aria-hidden />
                  Añadir alias
                </Button>
              </>
            )}
          </Surface>
        </Section>

        <Section title="Campos que no se editan" headingLevel={3} headingId="maintenance-locked">
          <Surface>
            <dl className="space-y-3 text-sm">
              <div className="space-y-0.5">
                <dt className="font-medium">Usuario bloqueado</dt>
                <dd className="text-xs text-muted-foreground">
                  En Meta4 se cambia con la acción LOCK_UNLOCK_USER, cuya regla LN4 aún no está
                  traducida.
                </dd>
              </div>
              <div className="space-y-0.5">
                <dt className="font-medium">Contraseña</dt>
                <dd className="text-xs text-muted-foreground">
                  La cifra Meta4 en SET_PASSWORD y CREATE_PASSWORD; no se puede reproducir.
                </dd>
              </div>
              <div className="space-y-0.5">
                <dt className="font-medium">Tipos de conexión prohibidos</dt>
                <dd className="text-xs text-muted-foreground">
                  Los escribe la acción SAVE_FORBID_PORTAL_LOGIN sobre M4RSC_LOGON_TYPE_FORBIDDEN.
                </dd>
              </div>
            </dl>
          </Surface>
        </Section>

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
          title="Grabar la ficha en PeopleNet"
          description="Se confirman en una sola transacción el cambio de la cuenta y las altas, cambios y bajas de perfiles y alias. Ninguna de las tres tablas tiene auditoría."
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
