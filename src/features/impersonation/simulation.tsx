"use client";

import { ScanFace, Undo2 } from "lucide-react";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

import { Button } from "@/components/system";
import { useWorkspaceStore, workspaceStore } from "@/stores/use-workspace-store";
import type { AuthView } from "@/types/session";
import type { CompanyId } from "@/types/workspace";

import { findDemoPerson } from "./demo-people";

type Scope = { activeCompanyId: CompanyId | null; auth: AuthView | null };

export function impersonationScope({ activeCompanyId, auth }: Scope): string | null {
  return activeCompanyId && auth
    ? JSON.stringify([activeCompanyId, auth.mode, auth.username])
    : null;
}

const ImpersonationContext = createContext<{
  activePersonId: string | null;
  activate: (id: string) => void;
  stop: () => void;
} | null>(null);

export function useImpersonation() {
  const context = useContext(ImpersonationContext);
  if (!context) throw new Error("La simulación debe usarse dentro de AppShell.");
  return context;
}

export function ImpersonationProvider({ children }: { children: ReactNode }) {
  const scope = useWorkspaceStore(impersonationScope);
  const [active, setActive] = useState<{ scope: string; id: string } | null>(null);

  useEffect(
    () =>
      workspaceStore.subscribe((next, previous) => {
        if (impersonationScope(next) !== impersonationScope(previous)) setActive(null);
      }),
    [],
  );

  function activate(id: string) {
    if (scope && scope === impersonationScope(workspaceStore.getState()) && findDemoPerson(id)) {
      setActive({ id, scope });
    }
  }

  const activePersonId = active?.scope === scope ? active.id : null;
  return (
    <ImpersonationContext.Provider
      value={{ activePersonId, activate, stop: () => setActive(null) }}
    >
      {children}
    </ImpersonationContext.Provider>
  );
}

export function ImpersonationHeader() {
  const { activePersonId, stop } = useImpersonation();
  const person = findDemoPerson(activePersonId);

  if (!person) return null;

  return (
    <div
      data-impersonation-header
      className="sticky top-0 z-30 flex h-(--impersonation-header-height) shrink-0 items-center justify-between gap-2 border-b border-border bg-muted px-3 sm:gap-4 sm:px-6"
    >
      <div role="status" className="flex min-w-0 items-center gap-2">
        <ScanFace className="hidden size-4 shrink-0 text-muted-foreground sm:block" aria-hidden />
        <div className="flex min-w-0 flex-col sm:flex-row sm:items-center sm:gap-2">
          <span className="shrink-0 text-xs font-medium text-muted-foreground">
            Simulación activa
          </span>
          <span className="truncate text-sm font-semibold">{person.name}</span>
        </div>
      </div>
      <Button size="sm" variant="outline" className="h-9 shrink-0" onClick={stop}>
        <Undo2 className="size-4" aria-hidden />
        Volver a mi usuario
      </Button>
    </div>
  );
}
