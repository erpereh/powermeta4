"use client";

import { Play, Plus, Trash2, UserRoundCog } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import {
  changeSavedImpersonationsAction,
  listSavedImpersonationsAction,
} from "@/app/actions/impersonation";
import { useWorkspaceHydrated } from "@/components/app-shell/app-shell";
import { Avatar, Badge, Button, EmptyState, Modal, Surface, Tooltip } from "@/components/system";
import { ToolsPageHeader } from "@/components/tools/tools-page-header";
import type { ActionResult } from "@/lib/local-database/dtos";
import { useWorkspaceStore, workspaceStore } from "@/stores/use-workspace-store";
import type { CompanyId } from "@/types/workspace";

import { findDemoPerson, type DemoPerson } from "./demo-people";
import { NewImpersonationDialog } from "./new-impersonation-dialog";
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

  if (hydrated && companyId && scope) {
    return <SavedImpersonations key={scope} companyId={companyId} scope={scope} />;
  }

  return (
    <div>
      <ToolsPageHeader
        title="Impersonarse"
        moduleId="views"
        icon="impersonation"
        contentClassName="mx-auto max-w-[45rem]"
      />
      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <p role="status" className="text-sm text-muted-foreground">
          {hydrated ? "No hay una empresa activa." : "Cargando impersonaciones…"}
        </p>
      </div>
    </div>
  );
}

function SavedImpersonations({ companyId, scope }: { companyId: CompanyId; scope: string }) {
  const { activePersonId, activate, stop } = useImpersonation();
  const [list, setList] = useState<ActionResult<string[]> | null>(null);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [dialog, setDialog] = useState<"new" | DemoPerson | null>(null);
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

  function openDialog(next: "new" | DemoPerson | null) {
    setError(null);
    setDialog(next);
  }

  async function submitChange(
    person: DemoPerson,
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
        activate(person.id);
      }
      setDialog(null);
    } catch {
      if (mounted.current) setError("No se pudo actualizar la lista. Inténtalo de nuevo.");
    } finally {
      saving.current = false;
      if (mounted.current) setPending(false);
    }
  }

  const savedIds = list?.ok ? list.data : [];

  return (
    <div>
      <ToolsPageHeader
        title="Impersonarse"
        moduleId="views"
        icon="impersonation"
        contentClassName="mx-auto max-w-[45rem]"
        actions={
          <Button
            ref={newButton}
            size="sm"
            className="h-9 sm:px-4"
            aria-label="Nueva impersonación"
            disabled={!list?.ok}
            onClick={() => openDialog("new")}
          >
            <Plus className="size-4" aria-hidden />
            <span className="sm:hidden">Nueva</span>
            <span className="hidden sm:inline">Nueva impersonación</span>
          </Button>
        }
      />

      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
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
        ) : savedIds.length === 0 ? (
          <EmptyState
            title="Aún no hay impersonaciones guardadas"
            icon={<UserRoundCog aria-hidden />}
          />
        ) : (
          <Surface flush title="Personas guardadas" headerTone="muted">
            <ul aria-label="Personas guardadas" className="divide-y divide-border/60">
              {savedIds.map((id) => {
                const person = findDemoPerson(id);
                if (!person) return null;
                const active = person.id === activePersonId;
                return (
                  <li
                    key={id}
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
                          onClick={() => activate(person.id)}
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
                          onClick={() => openDialog(person)}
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
        )}
      </div>

      {dialog === "new" ? (
        <NewImpersonationDialog
          pending={pending}
          error={error}
          onOpenChange={handleDialogOpenChange}
          onExecute={(person, save) => {
            void submitChange(person, save ? "activate-and-save" : "activate-temporarily");
          }}
        />
      ) : dialog ? (
        <Modal
          open
          title="Eliminar impersonación"
          description={`¿Quieres quitar a ${dialog.name} de la lista?`}
          onOpenChange={handleDialogOpenChange}
          footer={
            <>
              <Button variant="outline" disabled={pending} onClick={() => openDialog(null)}>
                Cancelar
              </Button>
              <Button
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                disabled={pending}
                onClick={() => {
                  void submitChange(dialog, "delete");
                }}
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
      ) : null}
    </div>
  );
}
