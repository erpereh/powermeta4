"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import { listAppUsersAction } from "@/app/actions/app-users";
import { Button, Surface, ToastNotice } from "@/components/system";
import type { AppUserIdentity, AppUsersView } from "@/lib/meta4/app-users/types";

import type { UserIdentity } from "./identity";
import { UserPicker } from "./user-picker";

const GENERIC_ERROR = "No se pudo completar la lectura en PeopleNet. Inténtalo de nuevo.";

const toPickerIdentity = (identity: AppUserIdentity): UserIdentity => ({
  personId: identity.personId,
  personName: identity.personName,
  userId: identity.appUserId,
  displayName: identity.displayName,
});

function Retry({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <ToastNotice title="No se pudo leer en PeopleNet" description={message} />
      <p className="text-sm text-muted-foreground">Consulta no disponible.</p>
      <Button variant="outline" size="sm" onClick={onRetry}>
        Reintentar
      </Button>
    </div>
  );
}

/**
 * Listado y ficha de cuentas reales. Las dos lecturas las hace el servidor, que
 * resuelve la sociedad y vuelve a comprobar la pertenencia de la cuenta; el
 * navegador solo manda el identificador de la cuenta elegida.
 */
export function AppUserLookup<Detail>({
  description,
  loadDetail,
  renderDetail,
}: {
  description: string;
  loadDetail: (appUserId: string) => Promise<AppUsersView<Detail>>;
  renderDetail: (detail: Detail, onBack: () => void) => ReactNode;
}) {
  const [list, setList] = useState<AppUsersView<readonly AppUserIdentity[]> | null>(null);
  const [listAttempt, setListAttempt] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [detail, setDetail] = useState<AppUsersView<Detail> | null>(null);
  const [detailAttempt, setDetailAttempt] = useState(0);
  const [returning, setReturning] = useState(false);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    let current = true;
    void listAppUsersAction()
      .then((result) => {
        if (current) setList(result);
      })
      .catch(() => {
        if (current) setList({ available: false, message: GENERIC_ERROR });
      });
    return () => {
      current = false;
    };
  }, [listAttempt]);

  useEffect(() => {
    if (selected === null) return;
    let current = true;
    setDetail(null);
    void loadDetail(selected)
      .then((result) => {
        if (current) setDetail(result);
      })
      .catch(() => {
        if (current) setDetail({ available: false, message: GENERIC_ERROR });
      });
    return () => {
      current = false;
    };
  }, [detailAttempt, loadDetail, selected]);

  const back = useCallback(() => {
    setReturning(true);
    setSelected(null);
    setDetail(null);
  }, []);

  if (selected !== null) {
    if (!detail) {
      return (
        <p role="status" className="text-sm text-muted-foreground">
          Cargando la ficha…
        </p>
      );
    }
    if (!detail.available) {
      return (
        <div className="space-y-4">
          <Retry
            message={detail.message}
            onRetry={() => setDetailAttempt((attempt) => attempt + 1)}
          />
          <Button variant="outline" size="sm" onClick={back}>
            Volver al listado
          </Button>
        </div>
      );
    }
    return renderDetail(detail.data, back);
  }

  if (!list) {
    return (
      <p role="status" className="text-sm text-muted-foreground">
        Cargando usuarios…
      </p>
    );
  }

  if (!list.available) {
    return <Retry message={list.message} onRetry={() => setListAttempt((a) => a + 1)} />;
  }

  if (list.data.length === 0) {
    return (
      <Surface className="text-sm">
        <p role="status">No hay cuentas de aplicación para las personas de la sociedad activa.</p>
      </Surface>
    );
  }

  return (
    <UserPicker
      users={list.data.map(toPickerIdentity)}
      description={description}
      onSelect={setSelected}
      focusHeading={returning}
    />
  );
}
