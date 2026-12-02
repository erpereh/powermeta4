"use client";

import { Play, Plus, Trash2, UserRoundCog } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import {
  activateImpersonationAction,
  changeSavedImpersonationsAction,
  listSavedImpersonationsAction,
  searchImpersonationPeopleAction,
} from "@/app/actions/impersonation";
import { getImpersonationEditorAction } from "@/app/actions/app-users";
import { useWorkspaceHydrated } from "@/components/app-shell/app-shell";
import {
  Avatar,
  Badge,
  Button,
  EmptyState,
  Modal,
  Surface,
  Tooltip,
  ToastNotice,
} from "@/components/system";
import { ToolsPageHeader } from "@/components/tools/tools-page-header";
import type { ActionResult } from "@/lib/local-database/dtos";
import type { ImpersonationEditorView } from "@/lib/meta4/app-users/types";
import { useWorkspaceStore, workspaceStore } from "@/stores/use-workspace-store";
import type { CompanyId } from "@/types/workspace";

import { DEMO_PEOPLE, findDemoPerson } from "./demo-people";
import { PeopleNetImpersonationEditor } from "./impersonation-editor";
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
  const offline = useWorkspaceStore((state) => state.auth?.offline === true);
  return (
    <ToolsPageHeader
      title="Impersonarse"
      moduleId="views"
      icon="impersonation"
      contentClassName="mx-auto max-w-[45rem]"
      description={
        debug ? (
          <span className="text-xs">Datos de ejemplo</span>
        ) : offline ? (
          <span className="text-xs">Datos locales de pruebas</span>
        ) : undefined
      }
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
      {error ? <ToastNotice title="No se pudo completar la operación" description={error} /> : null}
    </Modal>
  );
}

/**
 * Lo que PeopleNet guarda sobre la suplantación del usuario conectado, en
 * forma editable. Cero filas significa que PeopleNet no autoriza ninguna
 * suplantación, no que la lectura haya fallado.
 */
function PeopleNetImpersonation() {
  const [view, setView] = useState<ImpersonationEditorView | null>(null);

  useEffect(() => {
    let current = true;
    void getImpersonationEditorAction()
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
      <>
        <ToastNotice
          title="No se pudo leer la suplantación de PeopleNet"
          description={view.message}
        />
        <p className="text-sm text-muted-foreground">Datos no disponibles.</p>
      </>
    );
  }

  return <PeopleNetImpersonationEditor editor={view.data} />;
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
          <PeopleNetImpersonation />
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
          <ToastNotice title="No se pudo completar la operación" description={error} />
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
            <ToastNotice title="No se pudo cargar la lista" description={list.message} />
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
