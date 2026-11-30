import type { ReactNode } from "react";

import { Callout } from "@/components/system";
import type { AppUserDateRange, AppUserIndicator } from "@/lib/meta4/app-users/types";
import { formatDate } from "@/lib/payroll/receipt-format";

/** Un valor que PeopleNet devuelve vacío: no es un dato pendiente. */
export function EmptyValue() {
  return <span className="text-muted-foreground">Sin valor</span>;
}

export function textValue(value: string | null): ReactNode {
  return value === null ? <EmptyValue /> : value;
}

/**
 * «Sí», «No» o «Pendiente» cuando la columna no trae valor. Un enumerado
 * conserva su código a la vista para no afirmar lo que no está confirmado.
 */
export function indicatorValue(indicator: AppUserIndicator): ReactNode {
  if (indicator.active === null) {
    return <span className="text-muted-foreground">Pendiente</span>;
  }
  const label = indicator.active ? "Sí" : "No";
  return indicator.raw === "0" || indicator.raw === "1" ? label : `${label} (${indicator.raw})`;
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

/** Lecturas que esta ficha no puede confirmar todavía, nombradas una a una. */
export function PendingNotes({ notes }: { notes: readonly string[] }) {
  if (notes.length === 0) return null;
  return (
    <Callout title="Lecturas pendientes de confirmar">
      <ul className="list-disc space-y-1 ps-4">
        {notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </Callout>
  );
}
