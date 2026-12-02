"use client";

import { ScanFace, Undo2 } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

import { Button } from "@/components/system";
import { useWorkspaceStore, workspaceStore } from "@/stores/use-workspace-store";
import type { AuthView } from "@/types/session";
import type { CompanyId } from "@/types/workspace";

import type { ImpersonationPerson } from "./person";

type Scope = { activeCompanyId: CompanyId | null; auth: AuthView | null };

export function impersonationScope({ activeCompanyId, auth }: Scope): string | null {
  return activeCompanyId && auth
    ? JSON.stringify([activeCompanyId, auth.mode, auth.username])
    : null;
}

type ImpersonationValue = {
  activePersonId: string | null;
  activePerson: ImpersonationPerson | null;
  /** Marcadores de personas reales: duran la visita y no se persisten. */
  visitPeople: readonly ImpersonationPerson[];
  activate: (person: ImpersonationPerson, options?: { remember?: boolean }) => void;
  forget: (personId: string) => void;
  stop: () => void;
};

const ImpersonationContext = createContext<ImpersonationValue | null>(null);

export function useImpersonation() {
  const context = useContext(ImpersonationContext);
  if (!context) throw new Error("La simulación debe usarse dentro de AppShell.");
  return context;
}

type State = {
  scope: string;
  active: ImpersonationPerson | null;
  remembered: readonly ImpersonationPerson[];
};

export function ImpersonationProvider({ children }: { children: ReactNode }) {
  const scope = useWorkspaceStore(impersonationScope);
  const [state, setState] = useState<State | null>(null);

  useEffect(
    () =>
      workspaceStore.subscribe((next, previous) => {
        if (impersonationScope(next) !== impersonationScope(previous)) setState(null);
      }),
    [],
  );

  const activate = useCallback((person: ImpersonationPerson, options?: { remember?: boolean }) => {
    const current = impersonationScope(workspaceStore.getState());
    if (!current) return;
    setState((previous) => {
      const base = previous?.scope === current ? previous.remembered : [];
      const remembered = options?.remember
        ? [person, ...base.filter(({ id }) => id !== person.id)]
        : base;
      return { scope: current, active: person, remembered };
    });
  }, []);

  const forget = useCallback((personId: string) => {
    setState((previous) =>
      previous
        ? {
            ...previous,
            active: previous.active?.id === personId ? null : previous.active,
            remembered: previous.remembered.filter(({ id }) => id !== personId),
          }
        : previous,
    );
  }, []);

  const stop = useCallback(() => {
    setState((previous) => (previous ? { ...previous, active: null } : previous));
  }, []);

  const current = state?.scope === scope ? state : null;
  const activePerson = current?.active ?? null;

  return (
    <ImpersonationContext.Provider
      value={{
        activePersonId: activePerson?.id ?? null,
        activePerson,
        visitPeople: current?.remembered ?? [],
        activate,
        forget,
        stop,
      }}
    >
      {children}
    </ImpersonationContext.Provider>
  );
}

export function ImpersonationHeader() {
  const { activePerson, stop } = useImpersonation();

  if (!activePerson) return null;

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
          <span className="truncate text-sm font-semibold">{activePerson.name}</span>
        </div>
      </div>
      <Button size="sm" variant="outline" className="h-9 shrink-0" onClick={stop}>
        <Undo2 className="size-4" aria-hidden />
        Volver a mi usuario
      </Button>
    </div>
  );
}
