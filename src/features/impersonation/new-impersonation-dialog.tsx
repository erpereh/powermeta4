"use client";

import { Bookmark, BookmarkCheck, Play } from "lucide-react";
import { useEffect, useId, useState } from "react";

import {
  Avatar,
  Button,
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  Modal,
  Tooltip,
} from "@/components/system";

import { DEMO_OPERATOR } from "./demo-people";
import type { ImpersonationPerson } from "./person";

const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Mark}/gu, "")
    .toLocaleLowerCase("es");

/** Espera antes de preguntar al servidor mientras se escribe. */
const SEARCH_DELAY_MS = 250;

export function NewImpersonationDialog({
  mode,
  people,
  pending,
  searching = false,
  error,
  onSearch,
  onOpenChange,
  onExecute,
}: {
  /** `debug` lista personas ficticias; `meta4` busca en la sociedad activa. */
  mode: "debug" | "meta4";
  people: readonly ImpersonationPerson[];
  pending: boolean;
  searching?: boolean;
  error: string | null;
  onSearch?: (query: string) => void;
  onOpenChange: (open: boolean) => void;
  onExecute: (person: ImpersonationPerson, save: boolean) => void;
}) {
  const labelId = useId();
  const [selectedId, setSelectedId] = useState("");
  const [query, setQuery] = useState("");
  const [save, setSave] = useState(true);
  const selected = people.find((person) => person.id === selectedId);
  const remote = mode === "meta4";

  useEffect(() => {
    if (!remote || !onSearch) return;
    const timer = setTimeout(() => onSearch(query.trim()), SEARCH_DELAY_MS);
    return () => clearTimeout(timer);
  }, [onSearch, query, remote]);

  const saveLabel = remote ? "Recordar durante la visita" : "Guardar impersonación";

  return (
    <Modal
      open
      onOpenChange={onOpenChange}
      title="Nueva impersonación"
      footer={
        <>
          <Tooltip content={saveLabel}>
            <Button
              variant="outline"
              size="icon"
              className="size-10"
              aria-label={saveLabel}
              aria-pressed={save}
              disabled={!selected || pending}
              onClick={() => setSave((current) => !current)}
            >
              {save ? (
                <BookmarkCheck className="size-4 text-primary" aria-hidden />
              ) : (
                <Bookmark className="size-4" aria-hidden />
              )}
            </Button>
          </Tooltip>
          <Button
            disabled={!selected || pending}
            onClick={() => {
              if (selected) onExecute(selected, save);
            }}
          >
            <Play className="size-4" aria-hidden />
            Ejecutar
          </Button>
        </>
      }
    >
      <div className="space-y-4" aria-busy={pending}>
        {remote ? null : (
          <dl className="space-y-1.5">
            <dt className="text-sm font-medium">Usuario de depuración</dt>
            <dd className="flex items-center gap-2.5 rounded-xl border border-border bg-muted/40 px-3 py-2">
              <Avatar name={DEMO_OPERATOR.name} className="bg-muted text-muted-foreground" />
              <div className="min-w-0">
                <p className="text-sm font-medium">{DEMO_OPERATOR.name}</p>
                <p className="text-xs text-muted-foreground">{DEMO_OPERATOR.id}</p>
              </div>
            </dd>
          </dl>
        )}
        <div className="space-y-1.5">
          <span id={labelId} className="text-sm font-medium">
            Usuario suplantado
          </span>
          <Combobox
            value={selectedId}
            onValueChange={setSelectedId}
            onQueryChange={setQuery}
            filter={
              remote
                ? () => true
                : (id, text, keywords) =>
                    normalize([id, ...keywords].join(" ")).includes(normalize(text.trim()))
            }
            disabled={pending}
          >
            <ComboboxTrigger className="h-11 rounded-xl">
              <ComboboxInput
                aria-labelledby={labelId}
                placeholder={
                  remote ? "Buscar por nombre o matrícula" : "Buscar por nombre o código"
                }
                onKeyDown={(event) => {
                  if (
                    event.key === "Escape" &&
                    event.currentTarget.getAttribute("aria-expanded") === "true"
                  ) {
                    event.stopPropagation();
                  }
                }}
              />
            </ComboboxTrigger>
            <ComboboxContent>
              <ComboboxList
                ariaLabel={remote ? "Personas de la sociedad activa" : "Personas de prueba"}
              >
                {people.map((person) => (
                  <ComboboxItem
                    key={person.id}
                    value={person.id}
                    textValue={person.name}
                    keywords={[person.name]}
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-foreground">{person.name}</span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {person.id}
                      </span>
                    </span>
                  </ComboboxItem>
                ))}
              </ComboboxList>
              <ComboboxEmpty>
                {searching
                  ? "Buscando personas…"
                  : remote && query.trim() === ""
                    ? "Escribe un nombre o una matrícula para buscar."
                    : "No se encontraron personas."}
              </ComboboxEmpty>
            </ComboboxContent>
          </Combobox>
          {remote ? (
            <p className="px-1 text-xs text-muted-foreground">
              Solo personas de la sociedad activa. La persona se vuelve a comprobar en el servidor
              al ejecutar.
            </p>
          ) : null}
        </div>
        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
      </div>
    </Modal>
  );
}
