"use client";

import { FlaskConical, Plus, Save, Trash2 } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { rehearseImpersonationAction, saveImpersonationAction } from "@/app/actions/app-users";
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
  Modal,
  Surface,
} from "@/components/system";
import type { AppUserIdentity } from "@/lib/meta4/app-users/types";
import type {
  ImpersonationEditor,
  ImpersonationWriteReport,
  ImpersonationWriteResult,
} from "@/lib/meta4/app-users/types";

const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Mark}/gu, "")
    .toLocaleLowerCase("es");

const OPERATION_LABEL: Record<string, string> = {
  insert: "alta",
  update: "cambio",
  delete: "baja",
};

type IdentityDraft = {
  debugUser: string;
  impersonatedUser: string;
  reason: string;
};

/** Selector de una cuenta de la sociedad activa, con búsqueda. */
function AccountPicker({
  label,
  accounts,
  value,
  placeholder,
  onChange,
}: {
  label: string;
  accounts: readonly AppUserIdentity[];
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}) {
  const labelId = useId();

  return (
    <div className="min-w-0 space-y-1.5">
      <span id={labelId} className="text-sm font-medium">
        {label}
      </span>
      <Combobox
        value={value}
        onValueChange={onChange}
        filter={(id, text, keywords) =>
          normalize([id, ...keywords].join(" ")).includes(normalize(text.trim()))
        }
      >
        <ComboboxTrigger className="h-11 rounded-xl">
          <ComboboxInput
            aria-labelledby={labelId}
            placeholder={placeholder ?? "Buscar por nombre o cuenta"}
          />
        </ComboboxTrigger>
        <ComboboxContent>
          <ComboboxList ariaLabel="Cuentas de la sociedad activa">
            {accounts.map((account) => (
              <ComboboxItem
                key={account.appUserId}
                value={account.appUserId}
                textValue={account.personName}
                keywords={[account.personName, account.appUserId]}
              >
                <span className="min-w-0">
                  <span className="block truncate text-foreground">{account.personName}</span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {account.appUserId}
                  </span>
                </span>
              </ComboboxItem>
            ))}
          </ComboboxList>
          <ComboboxEmpty>Ninguna cuenta coincide.</ComboboxEmpty>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}

function WriteReport({ report }: { report: ImpersonationWriteReport }) {
  const total = report.targets.length + report.debugUser.length + report.identities.length;
  if (total === 0) {
    return (
      <Callout title="No hay nada que grabar">
        La suplantación coincide con lo que ya tiene PeopleNet.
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
        {report.targets.map((operation) => (
          <li key={`target-${operation.kind}-${operation.appUserId}`}>
            Usuario suplantado {operation.appUserId}: {OPERATION_LABEL[operation.kind]}
          </li>
        ))}
        {report.debugUser.map((operation) => (
          <li key={`debug-${operation.kind}`}>
            Usuario de depuración
            {operation.kind === "delete" ? "" : ` ${operation.debugUser}`}:{" "}
            {OPERATION_LABEL[operation.kind]}
          </li>
        ))}
        {report.identities.map((operation) => (
          <li
            key={`identity-${operation.kind}-${operation.kind === "delete" ? operation.debugUser : operation.row.debugUser}`}
          >
            Identidad de{" "}
            {operation.kind === "delete" ? operation.debugUser : operation.row.debugUser}:{" "}
            {OPERATION_LABEL[operation.kind]}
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

/**
 * Lo que PeopleNet guarda sobre la suplantación del usuario conectado, en
 * forma editable: los usuarios autorizados (`M4RSC_USERS_TO_IMPERSONATE`), su
 * usuario de depuración (`M4RSC_DEBUG_USERS`) y la identidad en curso con su
 * motivo (`M4RSC_USER_IMPERS`).
 */
export function PeopleNetImpersonationEditor({ editor }: { editor: ImpersonationEditor }) {
  const [targets, setTargets] = useState<string[]>(
    editor.authorization.targets.map(({ appUserId }) => appUserId),
  );
  const [debugUser, setDebugUser] = useState(editor.authorization.debugUsers[0] ?? "");
  const [identities, setIdentities] = useState<IdentityDraft[]>(
    editor.authorization.current.map((identity) => ({
      debugUser: identity.debugUser ?? "",
      impersonatedUser: identity.impersonatedUser ?? "",
      reason: identity.reason ?? "",
    })),
  );
  const [candidate, setCandidate] = useState("");
  const [report, setReport] = useState<ImpersonationWriteReport | null>(null);
  const [issues, setIssues] = useState<readonly string[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useState<"ensayo" | "grabar" | null>(null);
  const [confirm, setConfirm] = useState(false);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const clearResult = () => {
    setReport(null);
    setIssues([]);
  };

  const nameOf = (appUserId: string): string =>
    editor.accounts.find((account) => account.appUserId === appUserId)?.personName ?? appUserId;

  const handle = (result: ImpersonationWriteResult) => {
    if (!mounted.current) return;
    if (!result.ok) {
      setReport(null);
      setMessage(result.message);
      setIssues(result.issues ?? []);
      return;
    }
    setMessage(null);
    setIssues([]);
    setReport(result.report);
    if (result.report.committed) {
      setTargets(result.editor.authorization.targets.map(({ appUserId }) => appUserId));
      setDebugUser(result.editor.authorization.debugUsers[0] ?? "");
      setIdentities(
        result.editor.authorization.current.map((identity) => ({
          debugUser: identity.debugUser ?? "",
          impersonatedUser: identity.impersonatedUser ?? "",
          reason: identity.reason ?? "",
        })),
      );
    }
  };

  const run = async (intent: "ensayo" | "grabar") => {
    if (pending !== null) return;
    setPending(intent);
    setMessage(null);
    try {
      const input = {
        targets,
        debugUser,
        identities: identities.map((identity) => ({
          debugUser: identity.debugUser,
          impersonatedUser: identity.impersonatedUser,
          reason: identity.reason === "" ? null : identity.reason,
        })),
      };
      handle(
        intent === "ensayo"
          ? await rehearseImpersonationAction(input)
          : await saveImpersonationAction(input),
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
    <div className="space-y-4">
      <Callout
        status={direct ? "error" : "info"}
        title={
          direct
            ? "Grabación activada: esto cambia permisos de seguridad"
            : "Suplantación de PeopleNet, en modo ensayo"
        }
      >
        {direct
          ? "Una fila en M4RSC_USERS_TO_IMPERSONATE autoriza a un usuario a actuar como otro, y ninguna de las tres tablas tiene auditoría. «Grabar» confirma los cambios en una sola transacción."
          : "Aquí se edita lo que PeopleNet guarda sobre tu suplantación. Ensayar ejecuta las sentencias en una transacción que acaba siempre en ROLLBACK; grabar necesita META4_APP_USER_MODE=directo."}
      </Callout>

      {message ? (
        <p role="alert" className="text-sm text-destructive">
          {message}
        </p>
      ) : null}

      {issues.length > 0 ? (
        <Callout status="error" title="Revisa la suplantación">
          <ul className="list-disc space-y-1 ps-4">
            {issues.map((issue) => (
              <li key={issue}>{issue}</li>
            ))}
          </ul>
        </Callout>
      ) : null}

      {report ? <WriteReport report={report} /> : null}

      <Surface flush title="Usuarios suplantados autorizados" headerTone="muted">
        <div className="space-y-4 px-3 py-3 sm:px-4">
          {targets.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              PeopleNet no autoriza todavía ninguna suplantación para tu cuenta.
            </p>
          ) : (
            <ul aria-label="Usuarios suplantados autorizados" className="space-y-2">
              {targets.map((appUserId) => (
                <li key={appUserId} className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="font-medium">{nameOf(appUserId)}</span>
                  <span className="text-xs text-muted-foreground">{appUserId}</span>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-8"
                    aria-label={`Quitar la autorización de ${nameOf(appUserId)}`}
                    onClick={() => {
                      setTargets((current) => current.filter((item) => item !== appUserId));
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
          <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
            <AccountPicker
              label="Añadir un usuario suplantado"
              accounts={editor.accounts}
              value={candidate}
              onChange={setCandidate}
            />
            <Button
              type="button"
              variant="outline"
              disabled={candidate === "" || targets.includes(candidate)}
              onClick={() => {
                setTargets((current) => [...current, candidate]);
                setCandidate("");
                clearResult();
              }}
            >
              <Plus className="size-4" aria-hidden />
              Añadir
            </Button>
          </div>
        </div>
      </Surface>

      <Surface flush title="Usuario de depuración" headerTone="muted">
        <div className="space-y-3 px-3 py-3 sm:px-4">
          <AccountPicker
            label="Cuenta de depuración"
            accounts={editor.accounts}
            value={debugUser}
            placeholder="Sin usuario de depuración"
            onChange={(value) => {
              setDebugUser(value);
              clearResult();
            }}
          />
          {debugUser === "" ? null : (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setDebugUser("");
                clearResult();
              }}
            >
              <Trash2 className="size-4" aria-hidden />
              Quitar el usuario de depuración
            </Button>
          )}
          <p className="text-xs text-muted-foreground">
            Meta4 guarda uno por usuario: la clave de M4RSC_DEBUG_USERS es tu cuenta.
          </p>
        </div>
      </Surface>

      <Surface flush title="Identidad suplantada en curso" headerTone="muted">
        <div className="space-y-4 px-3 py-3 sm:px-4">
          {identities.length === 0 ? (
            <p className="text-sm text-muted-foreground">Sin identidad en curso.</p>
          ) : (
            <ul aria-label="Identidad suplantada en curso" className="space-y-4">
              {identities.map((identity, index) => (
                <li
                  key={`${index}-${identity.debugUser}`}
                  className="space-y-3 border-b border-border/60 pb-4 last:border-0 last:pb-0"
                >
                  <div className="grid gap-3 sm:grid-cols-2">
                    <AccountPicker
                      label="Usuario de depuración"
                      accounts={editor.accounts}
                      value={identity.debugUser}
                      onChange={(value) => {
                        setIdentities((current) =>
                          current.map((item, position) =>
                            position === index ? { ...item, debugUser: value } : item,
                          ),
                        );
                        clearResult();
                      }}
                    />
                    <AccountPicker
                      label="Cuenta suplantada"
                      accounts={editor.accounts}
                      value={identity.impersonatedUser}
                      onChange={(value) => {
                        setIdentities((current) =>
                          current.map((item, position) =>
                            position === index ? { ...item, impersonatedUser: value } : item,
                          ),
                        );
                        clearResult();
                      }}
                    />
                  </div>
                  <Input
                    label="Motivo"
                    value={identity.reason}
                    maxLength={255}
                    onChange={(value) => {
                      setIdentities((current) =>
                        current.map((item, position) =>
                          position === index ? { ...item, reason: value } : item,
                        ),
                      );
                      clearResult();
                    }}
                    classNames={{ field: "rounded-xl", input: "min-w-0" }}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    aria-label="Quitar la identidad en curso"
                    onClick={() => {
                      setIdentities((current) =>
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
            onClick={() => {
              setIdentities((current) => [
                ...current,
                { debugUser, impersonatedUser: "", reason: "" },
              ]);
              clearResult();
            }}
          >
            <Plus className="size-4" aria-hidden />
            Añadir identidad
          </Button>
          <p className="text-xs text-muted-foreground">
            La cuenta suplantada tiene que estar entre los usuarios autorizados de arriba, como
            exige Meta4.
          </p>
        </div>
      </Surface>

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

      {confirm ? (
        <Modal
          open
          onOpenChange={(open) => {
            if (!open) setConfirm(false);
          }}
          title="Grabar la suplantación en PeopleNet"
          description="Autorizar una suplantación permite a un usuario actuar como otro. Las tres tablas se confirman en una sola transacción y ninguna tiene auditoría."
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
    </div>
  );
}
