"use client";

import { Play, Plus, Trash2, UserRoundCog } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import {
  activateImpersonationAction,
  changeSavedImpersonationsAction,
  listSavedImpersonationsAction,
  searchImpersonationPeopleAction,
} from "@/app/actions/impersonation";
import { getImpersonationAuthorizationAction } from "@/app/actions/app-users";
import { useWorkspaceHydrated } from "@/components/app-shell/app-shell";
import {
  Avatar,
  Badge,
  Button,
  Callout,
  EmptyState,
  Modal,
  Surface,
  Tooltip,
} from "@/components/system";
import { ToolsPageHeader } from "@/components/tools/tools-page-header";
import type { ActionResult } from "@/lib/local-database/dtos";
import type { ImpersonationAuthorizationView } from "@/lib/meta4/app-users/types";
import { useWorkspaceStore, workspaceStore } from "@/stores/use-workspace-store";
import type { CompanyId } from "@/types/workspace";

import { DEMO_PEOPLE, findDemoPerson } from "./demo-people";
import { NewImpersonationDialog } from "./new-impersonation-dialog";
import type { ImpersonationPerson } from "./person";
import { impersonationScope, useImpersonation } from "./simulation";

const loadError = {
  ok: false,
  errorCode: "SAVED_PEOPLE_FAILED",
  message: "No se pudo cargar la lista.",
} satisfies ActionResult<string[]>;

export function ImpersonationScreen() {
  const hydrated = useWorkspaceHydrated();
  const companyId = useWorkspaceStore((state) => state.activeCompanyId);
  const scope = useWorkspaceStore(impersonationScope);
  const debug = useWorkspaceStore((state) => state.auth?.mode === "debug");

  if (hydrated && companyId && scope) {
    return debug ? (
      <SavedImpersonations key={scope} companyId={companyId} scope={scope} />
    ) : (
      <VisitImpersonations key={scope} companyId={companyId} scope={scope} />
    );
  }

  return (
    <div>
      <Header />
      <Body>
        <p role="status" className="text-sm text-muted-foreground">
          {hydrated ? "No hay una empresa activa." : "Cargando impersonaciones…"}
        </p>
      </Body>
    </div>
  );
}

function Header({ actions, debug }: { actions?: ReactNode; debug?: boolean }) {
  return (
    <ToolsPageHeader
      title="Impersonarse"
      moduleId="views"
      icon="impersonation"
      contentClassName="mx-auto max-w-[45rem]"
      description={debug ? <span className="text-xs">Datos de ejemplo</span> : undefined}
      actions={actions}
    />
  );
}

function Body({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">{children}</div>;
}

function NewButton({
  reference,
  disabled,
  onClick,
}: {
  reference: React.RefObject<HTMLButtonElement | null>;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <Button
      ref={reference}
      size="sm"
      className="h-9 sm:px-4"
      aria-label="Nueva impersonación"
      disabled={disabled}
      onClick={onClick}
    >
      <Plus className="size-4" aria-hidden />
      <span className="sm:hidden">Nueva</span>
      <span className="hidden sm:inline">Nueva impersonación</span>
    </Button>
  );
}

function PeopleList({
  people,
  label,
  activePersonId,
  onActivate,
  onRemove,
}: {
  people: readonly ImpersonationPerson[];
  label: string;
  activePersonId: string | null;
  onActivate: (person: ImpersonationPerson) => void;
  onRemove: (person: ImpersonationPerson) => void;
}) {
  return (
    <Surface flush title={label} headerTone="muted">
      <ul aria-label={label} className="divide-y divide-border/60">
        {people.map((person) => {
          const active = person.id === activePersonId;
          return (
            <li
              key={person.id}
              className="grid gap-2 px-3 py-3 sm:flex sm:items-center sm:justify-between sm:gap-4 sm:px-4"
            >
              <div className="flex min-w-0 items-center gap-3">
                <Avatar name={person.name} className="bg-muted text-muted-foreground" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{person.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{person.id}</p>
                </div>
              </div>
              <div className="flex shrink-0 items-center justify-end gap-1.5">
                {active ? (
                  <Badge status="neutral" size="sm" showIcon={false}>
                    Activa
                  </Badge>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-9"
                    aria-label={`Impersonarse como ${person.name}`}
                    onClick={() => onActivate(person)}
                  >
                    <Play className="size-3.5" aria-hidden />
                    Impersonarse
                  </Button>
                )}
                <Tooltip content="Eliminar">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-9 hover:text-destructive"
                    aria-label={`Eliminar a ${person.name}`}
                    onClick={() => onRemove(person)}
                  >
                    <Trash2 className="size-4" aria-hidden />
                  </Button>
                </Tooltip>
              </div>
            </li>
          );
        })}
      </ul>
    </Surface>
  );
}

function RemoveDialog({
  person,
  pending,
  error,
  onOpenChange,
  onCancel,
  onConfirm,
}: {
  person: ImpersonationPerson;
  pending: boolean;
  error: string | null;
  onOpenChange: (open: boolean) => void;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <Modal
      open
      title="Eliminar impersonación"
      description={`¿Quieres quitar a ${person.name} de la lista?`}
      onOpenChange={onOpenChange}
      footer={
        <>
          <Button variant="outline" disabled={pending} onClick={onCancel}>
            Cancelar
          </Button>
          <Button
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            disabled={pending}
            onClick={onConfirm}
          >
            Eliminar
          </Button>
        </>
      }
    >
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </Modal>
  );
}

/**
 * Lo que PeopleNet guarda sobre la suplantación del usuario conectado: los
 * usuarios autorizados en `M4RSC_USERS_TO_IMPERSONATE`, sus usuarios de
 * depuración y la identidad en curso con su motivo. Cero filas significa que
 * PeopleNet no autoriza ninguna suplantación, no que la lectura haya fallado.
 */
function PeopleNetImpersonation({
  onActivate,
}: {
  onActivate: (person: ImpersonationPerson) => void;
}) {
  const [view, setView] = useState<ImpersonationAuthorizationView | null>(null);

  useEffect(() => {
    let current = true;
    void getImpersonationAuthorizationAction()
      .then((result) => {
        if (current) setView(result);
      })
      .catch(() => {
        if (current) {
          setView({
            available: false,
            message: "No se pudo leer en PeopleNet qué usuarios puedes suplantar.",
          });
        }
      });
    return () => {
      current = false;
    };
  }, []);

  if (!view) {
    return (
      <p role="status" className="text-sm text-muted-foreground">
        Leyendo la suplantación autorizada en PeopleNet…
      </p>
    );
  }

  if (!view.available) {
    return (
      <Callout status="error" title="No se pudo leer la suplantación de PeopleNet">
        {view.message}
      </Callout>
    );
  }

  const { targets, debugUsers, current } = view.data;

  return (
    <div className="space-y-3">
      <Surface flush title="Suplantación autorizada en PeopleNet" headerTone="muted">
        <div className="space-y-3 px-3 py-3 text-sm sm:px-4">
          {targets.length === 0 ? (
            <p>
              PeopleNet no autoriza a <span className="font-medium">{view.data.appUserId}</span> a
              suplantar a ningún usuario de aplicación.
            </p>
          ) : (
            <ul aria-label="Usuarios suplantados autorizados" className="space-y-2">
              {targets.map((target) => (
                <li key={target.appUserId} className="flex flex-wrap items-center gap-2">
                  <span className="font-medium">{target.personName ?? target.appUserId}</span>
                  <span className="text-xs text-muted-foreground">{target.appUserId}</span>
                  {target.inActiveSociety && target.personId !== null ? (
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8"
                      aria-label={`Impersonarse como ${target.personName ?? target.appUserId}`}
                      onClick={() =>
                        onActivate({
                          id: target.personId ?? "",
                          name: target.personName ?? target.appUserId,
                        })
                      }
                    >
                      Impersonarse
                    </Button>
                  ) : (
                    <Badge status="neutral" size="sm" showIcon={false}>
                      Fuera de la sociedad activa
                    </Badge>
                  )}
                </li>
              ))}
            </ul>
          )}
          <p className="text-xs text-muted-foreground">
            {debugUsers.length === 0
              ? "Sin usuarios de depuración asignados."
              : `Usuarios de depuración: ${debugUsers.join(", ")}.`}
          </p>
          {current.length > 0 ? (
            <ul aria-label="Identidad suplantada en PeopleNet" className="space-y-1 text-xs">
              {current.map((identity) => (
                <li key={`${identity.debugUser ?? ""}-${identity.impersonatedUser ?? ""}`}>
                  Identidad en curso: {identity.impersonatedUser ?? "sin usuario"}
                  {identity.reason === null ? "" : ` · motivo: ${identity.reason}`}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </Surface>
    </div>
  );
}

/**
 * Sesión Meta4: personas reales de la sociedad activa. Los marcadores duran la
 * visita y no se persisten; la sesión y los permisos del operador no cambian.
 */
function VisitImpersonations({ companyId, scope }: { companyId: CompanyId; scope: string }) {
  const { activePersonId, visitPeople, activate, forget } = useImpersonation();
  const [dialog, setDialog] = useState<"new" | ImpersonationPerson | null>(null);
  const [results, setResults] = useState<readonly ImpersonationPerson[]>([]);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const mounted = useRef(false);
  const request = useRef(0);
  const newButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const inScope = () => mounted.current && impersonationScope(workspaceStore.getState()) === scope;

  const search = useCallback(
    (query: string) => {
      if (query === "") {
        request.current += 1;
        setResults([]);
        setSearching(false);
        return;
      }
      const attempt = (request.current += 1);
      setSearching(true);
      void searchImpersonationPeopleAction(companyId, query)
        .then((result) => {
          if (!inScope() || attempt !== request.current) return;
          setSearching(false);
          if (result.ok) {
            setResults(result.data);
            setError(null);
            return;
          }
          setResults([]);
          setError(result.message);
        })
        .catch(() => {
          if (!inScope() || attempt !== request.current) return;
          setSearching(false);
          setResults([]);
          setError("No se pudieron buscar personas. Inténtalo de nuevo.");
        });
    },
    // `scope` no cambia sin remontar este componente.
    [companyId],
  );

  async function run(person: ImpersonationPerson, remember: boolean) {
    if (pending) return;
    setPending(true);
    setError(null);
    try {
      const result = await activateImpersonationAction(companyId, person.id);
      if (!inScope()) return;
      if (!result.ok) {
        setError(result.message);
        return;
      }
      activate(result.data, { remember });
      setDialog(null);
    } catch {
      if (mounted.current) setError("No se pudo activar la simulación. Inténtalo de nuevo.");
    } finally {
      if (mounted.current) setPending(false);
    }
  }

  function remove(person: ImpersonationPerson) {
    forget(person.id);
    setDialog(null);
    requestAnimationFrame(() => newButton.current?.focus());
  }

  return (
    <div>
      <Header
        actions={
          <NewButton
            reference={newButton}
            disabled={false}
            onClick={() => {
              setError(null);
              setResults([]);
              setDialog("new");
            }}
          />
        }
      />
      <Body>
        <div className="mb-4">
          <PeopleNetImpersonation
            onActivate={(person) => {
              void run(person, true);
            }}
          />
        </div>
        {visitPeople.length === 0 ? (
          <EmptyState
            title="Aún no hay personas en esta visita"
            description="Busca una persona de la sociedad activa y elige si quieres recordarla mientras no recargues."
            icon={<UserRoundCog aria-hidden />}
          />
        ) : (
          <PeopleList
            people={visitPeople}
            label="Personas de esta visita"
            activePersonId={activePersonId}
            onActivate={(person) => {
              void run(person, true);
            }}
            onRemove={(person) => {
              setError(null);
              setDialog(person);
            }}
          />
        )}
        {error && dialog === null ? (
          <p role="alert" className="mt-4 text-sm text-destructive">
            {error}
          </p>
        ) : null}
      </Body>

      {dialog === "new" ? (
        <NewImpersonationDialog
          mode="meta4"
          people={results}
          searching={searching}
          pending={pending}
          error={error}
          onSearch={search}
          onOpenChange={(open) => {
            if (!open && !pending) setDialog(null);
          }}
          onExecute={(person, remember) => {
            void run(person, remember);
          }}
        />
      ) : dialog ? (
        <RemoveDialog
          person={dialog}
          pending={false}
          error={null}
          onOpenChange={(open) => {
            if (!open) setDialog(null);
          }}
          onCancel={() => setDialog(null)}
          onConfirm={() => remove(dialog)}
        />
      ) : null}
    </div>
  );
}

/** Sesión DEBUG: personas ficticias y lista guardada en SQLite. */
function SavedImpersonations({ companyId, scope }: { companyId: CompanyId; scope: string }) {
  const { activePersonId, activate, stop } = useImpersonation();
  const [list, setList] = useState<ActionResult<string[]> | null>(null);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [dialog, setDialog] = useState<"new" | ImpersonationPerson | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const mounted = useRef(false);
  const saving = useRef(false);
  const newButton = useRef<HTMLButtonElement>(null);
  const handleDialogOpenChange = useCallback((open: boolean) => {
    if (!open && !saving.current) setDialog(null);
  }, []);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    let current = true;
    void listSavedImpersonationsAction(companyId)
      .then((result) => {
        if (current) setList(result);
      })
      .catch(() => {
        if (current) setList(loadError);
      });
    return () => {
      current = false;
    };
  }, [companyId, loadAttempt]);

  function openDialog(next: "new" | ImpersonationPerson | null) {
    setError(null);
    setDialog(next);
  }

  async function submitChange(
    person: ImpersonationPerson,
    intent: "activate-and-save" | "activate-temporarily" | "delete",
  ) {
    if (saving.current) return;
    saving.current = true;
    setPending(true);
    setError(null);
    try {
      const operation = intent === "activate-and-save" ? "save" : "remove";
      const result = await changeSavedImpersonationsAction(companyId, operation, person.id);
      if (!mounted.current || impersonationScope(workspaceStore.getState()) !== scope) return;
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setList(result);
      if (intent === "delete") {
        if (activePersonId === person.id) stop();
        requestAnimationFrame(() => newButton.current?.focus());
      } else {
        activate(person, { remember: intent === "activate-and-save" });
      }
      setDialog(null);
    } catch {
      if (mounted.current) setError("No se pudo actualizar la lista. Inténtalo de nuevo.");
    } finally {
      saving.current = false;
      if (mounted.current) setPending(false);
    }
  }

  const savedPeople = (list?.ok ? list.data : []).flatMap((id) => findDemoPerson(id) ?? []);

  return (
    <div>
      <Header
        debug
        actions={
          <NewButton reference={newButton} disabled={!list?.ok} onClick={() => openDialog("new")} />
        }
      />

      <Body>
        {!list ? (
          <p role="status" className="text-sm text-muted-foreground">
            Cargando impersonaciones…
          </p>
        ) : !list.ok ? (
          <Surface className="text-sm">
            <p role="alert">{list.message}</p>
            <Button
              variant="outline"
              size="sm"
              className="mt-3"
              onClick={() => {
                setList(null);
                setLoadAttempt((attempt) => attempt + 1);
              }}
            >
              Reintentar
            </Button>
          </Surface>
        ) : savedPeople.length === 0 ? (
          <EmptyState
            title="Aún no hay impersonaciones guardadas"
            icon={<UserRoundCog aria-hidden />}
          />
        ) : (
          <PeopleList
            people={savedPeople}
            label="Personas guardadas"
            activePersonId={activePersonId}
            onActivate={(person) => activate(person, { remember: true })}
            onRemove={(person) => openDialog(person)}
          />
        )}
      </Body>

      {dialog === "new" ? (
        <NewImpersonationDialog
          mode="debug"
          people={DEMO_PEOPLE}
          pending={pending}
          error={error}
          onOpenChange={handleDialogOpenChange}
          onExecute={(person, save) => {
            void submitChange(person, save ? "activate-and-save" : "activate-temporarily");
          }}
        />
      ) : dialog ? (
        <RemoveDialog
          person={dialog}
          pending={pending}
          error={error}
          onOpenChange={handleDialogOpenChange}
          onCancel={() => openDialog(null)}
          onConfirm={() => {
            void submitChange(dialog, "delete");
          }}
        />
      ) : null}
    </div>
  );
}
