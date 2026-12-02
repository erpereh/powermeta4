import type { ReactNode } from "react";

import { Callout, ToastNotice } from "@/components/system";
import type {
  AppUserDateRange,
  AppUserIndicator,
  AppUserRoleRef,
  AppUserSocietyRef,
} from "@/lib/meta4/app-users/types";
import { formatDate } from "@/lib/payroll/receipt-format";

/** Un valor que PeopleNet devuelve vacío: no es un dato pendiente. */
export function EmptyValue() {
  return <span className="text-muted-foreground">Sin valor</span>;
}

export function textValue(value: string | null): ReactNode {
  return value === null ? <EmptyValue /> : value;
}

/**
 * «Sí» o «No» para las columnas que Meta4 tipa como booleanas. Sin valor se
 * muestra como pendiente, y un valor que no es booleano conserva su código
 * para no afirmar lo que la columna no dice.
 */
export function indicatorValue(indicator: AppUserIndicator): ReactNode {
  if (indicator.active === null) {
    return indicator.raw === null ? (
      <span className="text-muted-foreground">Pendiente</span>
    ) : (
      `Código ${indicator.raw}`
    );
  }
  return indicator.active ? "Sí" : "No";
}

/**
 * Columna que Meta4 tipa como número o enumerado (`SSOWEB_TYPE`,
 * `ID_VERIFICATION_METHOD`, `LOGON_TYPES_FORBIDDEN`, `ID_ROL_TYPE`): se
 * muestra su código, sin traducirlo a un sí o un no.
 */
export function codeValue(value: string | null): ReactNode {
  return value === null ? <EmptyValue /> : value;
}

/** Sociedad con su nombre en Meta4 y su código. */
export function societyValue(society: AppUserSocietyRef | null): ReactNode {
  if (society === null) return <EmptyValue />;
  return society.name === null ? society.id : `${society.name} · ${society.id}`;
}

/** Rol de aplicación con su nombre y su identificador. */
export function roleValue(role: AppUserRoleRef | null): ReactNode {
  if (role === null) return <EmptyValue />;
  return role.name === null ? role.id : `${role.name} · ${role.id}`;
}

export function dateRangeValue({ start, end }: AppUserDateRange): ReactNode {
  if (start === null && end === null) return <EmptyValue />;
  const from = start === null ? "sin inicio" : formatDate(start);
  const to = end === null ? "sin fin" : formatDate(end);
  return `${from} → ${to}`;
}

export function dateValue(value: string | null): ReactNode {
  return value === null ? <EmptyValue /> : formatDate(value);
}

/** Fecha y hora de una conexión registrada por Meta4. */
export function timestampValue(value: string | null): ReactNode {
  if (value === null) return <EmptyValue />;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return new Intl.DateTimeFormat("es-ES", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(parsed);
}

/** Lecturas que esta ficha no puede confirmar todavía, nombradas una a una. */
export function PendingNotes({ notes }: { notes: readonly string[] }) {
  if (notes.length === 0) return null;
  return (
    <>
      <ToastNotice
        status="warning"
        title="Lecturas pendientes de confirmar"
        description={notes.join(" ")}
      />
      <Callout title="Datos pendientes">
        <ul className="list-disc space-y-1 ps-4">
          {notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </Callout>
    </>
  );
}
