import { useState } from "react";

import { Button, Checkbox, Modal, Textarea } from "@/components/system";

import { DateRangeFields } from "./date-range-fields";
import {
  DEMO_SOCIETIES,
  EXAMPLE_RANGE,
  PROFESSIONAL_PROFILES,
  validateDates,
  type DateRange,
  type DemoAssignments,
  type DemoProfessionalProfile,
  type DemoSocietyId,
  type SocietyAccess,
} from "./demo-users";

const EMPTY_RANGE: DateRange = { start: "", end: "" };

export function SocietyAccessDialog({
  profile,
  initialAccess,
  onCancel,
  onAccept,
}: {
  profile: string;
  initialAccess: SocietyAccess;
  onCancel: () => void;
  onAccept: (access: SocietyAccess) => void;
}) {
  const [access, setAccess] = useState(initialAccess);
  const [submitted, setSubmitted] = useState(false);

  function toggleSociety(id: DemoSocietyId, checked: boolean) {
    setAccess((current) => {
      const next = { ...current };
      if (checked) {
        next[id] = EXAMPLE_RANGE;
      } else {
        delete next[id];
      }
      return next;
    });
  }

  function accept() {
    setSubmitted(true);
    if (Object.values(access).some((dates) => validateDates(dates))) return;
    onAccept(access);
  }

  return (
    <Modal
      open
      onOpenChange={(open) => !open && onCancel()}
      title={`Sociedades · ${profile}`}
      size="lg"
      className="max-h-[calc(100dvh-2rem)] max-w-[min(41rem,calc(100vw-2rem))] overflow-y-auto"
      footer={
        <>
          <Button variant="outline" onClick={onCancel}>
            Cancelar
          </Button>
          <Button onClick={accept}>Aceptar</Button>
        </>
      }
    >
      <ul className="divide-y divide-border/70 overflow-hidden rounded-xl border border-border/70">
        {DEMO_SOCIETIES.map(({ id, name }) => {
          const dates = access[id];
          const error = submitted && dates ? validateDates(dates) : null;
          return (
            <li
              key={id}
              className="grid min-w-0 items-start gap-x-4 gap-y-2 px-3 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] sm:px-4"
            >
              <div className="min-w-0 sm:pt-4">
                <Checkbox
                  checked={Boolean(dates)}
                  onCheckedChange={(checked) => toggleSociety(id, checked)}
                  aria-label={`Acceso a ${name}`}
                  label={name}
                  className="min-h-7 font-medium"
                />
                <p className="ps-8 text-xs text-muted-foreground">{id}</p>
              </div>
              <div className={dates ? "min-w-0 space-y-1" : "hidden min-w-0 sm:block"}>
                <DateRangeFields
                  dates={dates ?? EMPTY_RANGE}
                  context={name}
                  disabled={!dates}
                  onChange={(next) => setAccess((current) => ({ ...current, [id]: next }))}
                />
                {error ? (
                  <p role="alert" className="text-xs text-destructive">
                    {error}
                  </p>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </Modal>
  );
}

export function ProfileCommentsDialog({
  profile,
  initialComment,
  onCancel,
  onAccept,
}: {
  profile: string;
  initialComment: string;
  onCancel: () => void;
  onAccept: (comment: string) => void;
}) {
  const [comment, setComment] = useState(initialComment);

  return (
    <Modal
      open
      onOpenChange={(open) => !open && onCancel()}
      title={`Comentarios · ${profile}`}
      footer={
        <>
          <Button variant="outline" onClick={onCancel}>
            Cancelar
          </Button>
          <Button onClick={() => onAccept(comment.trim())}>Aceptar</Button>
        </>
      }
    >
      <Textarea
        aria-label="Comentario del perfil"
        value={comment}
        onChange={(event) => setComment(event.target.value)}
        maxLength={1000}
      />
    </Modal>
  );
}

export function SelectProfilesDialog({
  profiles,
  onCancel,
  onAccept,
}: {
  profiles: DemoAssignments;
  onCancel: () => void;
  onAccept: (selected: ReadonlySet<DemoProfessionalProfile["id"]>) => void;
}) {
  const [selected, setSelected] = useState(
    () => new Set(PROFESSIONAL_PROFILES.filter(({ id }) => profiles[id]).map(({ id }) => id)),
  );

  return (
    <Modal
      open
      onOpenChange={(open) => !open && onCancel()}
      title="Seleccionar perfiles"
      footer={
        <>
          <Button variant="outline" onClick={onCancel}>
            Cancelar
          </Button>
          <Button onClick={() => onAccept(selected)}>Aceptar</Button>
        </>
      }
    >
      <ul className="divide-y divide-border/70 rounded-xl border border-border/70">
        {PROFESSIONAL_PROFILES.map(({ id, label, category }) => (
          <li key={id} className="px-3 py-3">
            <Checkbox
              className="w-full"
              checked={selected.has(id)}
              label={label}
              onCheckedChange={(checked) => {
                setSelected((current) => {
                  const next = new Set(current);
                  if (checked) next.add(id);
                  else next.delete(id);
                  return next;
                });
              }}
            />
            <p className="ps-8 text-xs text-muted-foreground">{category}</p>
          </li>
        ))}
      </ul>
    </Modal>
  );
}
