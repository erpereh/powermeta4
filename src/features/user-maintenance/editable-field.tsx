"use client";

import { useId } from "react";

import { Input, Select, SelectContent, SelectItem, SelectTrigger } from "@/components/system";
import type { AppUserEditableField } from "@/lib/meta4/app-users/editable";
import type { AppUserCatalogs } from "@/lib/meta4/app-users/types";

/** Radix no admite un valor vacío en un elemento, así que se nombra. */
export const EMPTY = "__vacio__";

export const BOOLEAN_OPTIONS = [
  { id: "1", name: "Sí" },
  { id: "0", name: "No" },
] as const;

export const FIELD_STYLE = { field: "rounded-xl", input: "min-w-0" };
export const FIELD_GRID = "grid min-w-0 gap-4 sm:grid-cols-2";

/** Desplegable con el valor vacío nombrado, para cualquier catálogo de Meta4. */
export function ValueSelect({
  label,
  options,
  value,
  error,
  hint,
  required,
  onChange,
}: {
  label: string;
  options: readonly { id: string; name: string | null }[];
  value: string;
  error?: string;
  hint?: string;
  required?: boolean;
  onChange: (value: string) => void;
}) {
  const labelId = useId();
  const errorId = useId();
  const selection = options.find(({ id }) => id === value);

  return (
    <div className="min-w-0 space-y-1.5">
      <span id={labelId} className="px-1 text-sm font-medium">
        {required === true ? `${label} *` : label}
      </span>
      <Select
        value={value === "" ? EMPTY : value}
        onValueChange={(next) => onChange(next === EMPTY ? "" : next)}
      >
        <SelectTrigger
          aria-labelledby={labelId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={error ? "border-destructive" : undefined}
        >
          <span className="min-w-0 wrap-break-word text-start">
            {selection ? (selection.name ?? selection.id) : "Sin valor"}
          </span>
        </SelectTrigger>
        <SelectContent>
          {required === true ? null : <SelectItem value={EMPTY}>Sin valor</SelectItem>}
          {options.map((option) => (
            <SelectItem key={option.id} value={option.id}>
              {option.name === null ? option.id : `${option.name} · ${option.id}`}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error ? (
        <p id={errorId} role="alert" className="px-1 text-xs text-destructive">
          {error}
        </p>
      ) : null}
      {hint ? <p className="px-1 text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

/**
 * Un campo del catálogo editable, con el control que le corresponde a su tipo
 * en Meta4: texto, número, fecha, booleano o catálogo.
 */
export function EditableField({
  field,
  catalogs,
  value,
  error,
  onChange,
}: {
  field: AppUserEditableField;
  catalogs: AppUserCatalogs;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  if (field.kind === "boolText" || field.kind === "boolNumber") {
    return (
      <ValueSelect
        label={field.label}
        options={BOOLEAN_OPTIONS}
        value={value}
        error={error}
        hint={field.hint}
        required={field.required}
        onChange={onChange}
      />
    );
  }

  if (field.kind === "catalog") {
    return (
      <ValueSelect
        label={field.label}
        options={field.catalog ? catalogs[field.catalog] : []}
        value={value}
        error={error}
        hint={field.hint}
        required={field.required}
        onChange={onChange}
      />
    );
  }

  const type =
    field.kind === "date" ? "date" : field.kind === "datetime" ? "datetime-local" : "text";

  return (
    <div className="min-w-0 space-y-1">
      <Input
        label={field.required === true ? `${field.label} *` : field.label}
        type={type}
        value={value}
        maxLength={field.maxLength}
        inputMode={field.kind === "number" ? "numeric" : undefined}
        error={error}
        onChange={onChange}
        classNames={FIELD_STYLE}
      />
      {field.hint ? <p className="px-1 text-xs text-muted-foreground">{field.hint}</p> : null}
    </div>
  );
}
