"use client";

import { Bookmark, BookmarkCheck, Play } from "lucide-react";
import { useId, useState } from "react";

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

import { DEMO_OPERATOR, DEMO_PEOPLE, findDemoPerson, type DemoPerson } from "./demo-people";

const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Mark}/gu, "")
    .toLocaleLowerCase("es");

export function NewImpersonationDialog({
  pending,
  error,
  onOpenChange,
  onExecute,
}: {
  pending: boolean;
  error: string | null;
  onOpenChange: (open: boolean) => void;
  onExecute: (person: DemoPerson, save: boolean) => void;
}) {
  const labelId = useId();
  const [selectedId, setSelectedId] = useState("");
  const [save, setSave] = useState(true);
  const selected = findDemoPerson(selectedId);

  return (
    <Modal
      open
      onOpenChange={onOpenChange}
      title="Nueva impersonación"
      footer={
        <>
          <Tooltip content="Guardar impersonación">
            <Button
              variant="outline"
              size="icon"
              className="size-10"
              aria-label="Guardar impersonación"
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
        <div className="space-y-1.5">
          <span id={labelId} className="text-sm font-medium">
            Usuario suplantado
          </span>
          <Combobox
            value={selectedId}
            onValueChange={setSelectedId}
            filter={(id, query, keywords) =>
              normalize([id, ...keywords].join(" ")).includes(normalize(query.trim()))
            }
            disabled={pending}
          >
            <ComboboxTrigger className="h-11 rounded-xl">
              <ComboboxInput
                aria-labelledby={labelId}
                placeholder="Buscar por nombre o código"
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
              <ComboboxList ariaLabel="Personas de prueba">
                {DEMO_PEOPLE.map((person) => (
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
              <ComboboxEmpty>No se encontraron personas.</ComboboxEmpty>
            </ComboboxContent>
          </Combobox>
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
