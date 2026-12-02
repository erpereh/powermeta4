import { ArrowLeft, Plus, Save } from "lucide-react";
import { type FormEvent, useEffect, useId, useRef, useState } from "react";

import {
  Avatar,
  Button,
  Checkbox,
  Input,
  Modal,
  Section,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  Surface,
  Textarea,
  useToast,
} from "@/components/system";
import { DateRangeFields } from "@/features/user-maintenance/date-range-fields";
import { DEMO_SOCIETIES } from "@/features/user-maintenance/demo-users";

import {
  DEFAULT_ROLES,
  DOMAINS,
  EMPTY_ALIAS,
  USER_TYPES,
  normalizeApplicationUser,
  validateApplicationUser,
  type DemoApplicationUser,
} from "./demo-application-users";

const OTHER_OPTIONS = [
  { field: "canChangePassword", label: "Permitir al usuario cambiar la contraseña" },
  { field: "blocked", label: "Usuario bloqueado" },
  { field: "webSso", label: "Permitir autenticación Single Sign On Web" },
  { field: "preventPortalPassword", label: "Impedir el acceso al portal con usuario y contraseña" },
  { field: "debuggerEnabled", label: "Depurador" },
  { field: "activated", label: "Usuario activado" },
] as const;

const FIELD_STYLE = { field: "rounded-xl", input: "min-w-0" };
const FIELD_GRID = "grid min-w-0 gap-4 sm:grid-cols-2";

export function ApplicationUserForm({
  user,
  onSave,
  onBack,
}: {
  user: DemoApplicationUser;
  onSave: (user: DemoApplicationUser) => void;
  onBack: () => void;
}) {
  const [draft, setDraft] = useState(user);
  const [submitted, setSubmitted] = useState(false);
  const [discardOpen, setDiscardOpen] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const errorSummary = useRef<HTMLParagraphElement>(null);
  const aliasInput = useRef<HTMLInputElement>(null);
  const aliasButton = useRef<HTMLButtonElement>(null);
  const emailHintId = useId();
  const { toast } = useToast();
  const dirty = JSON.stringify(draft) !== JSON.stringify(user);
  const errors = submitted ? validateApplicationUser(draft) : {};

  useEffect(() => {
    heading.current?.focus();
  }, []);

  function setField<Field extends keyof DemoApplicationUser>(
    field: Field,
    value: DemoApplicationUser[Field],
  ) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  function setExpiry(field: keyof DemoApplicationUser["expiry"], value: string) {
    setDraft((current) => ({ ...current, expiry: { ...current.expiry, [field]: value } }));
  }

  function setAlias(field: keyof typeof EMPTY_ALIAS, value: string) {
    setDraft((current) => ({
      ...current,
      alias: { ...(current.alias ?? EMPTY_ALIAS), [field]: value },
    }));
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!dirty || discardOpen) return;
    if (Object.keys(validateApplicationUser(draft)).length) {
      setSubmitted(true);
      requestAnimationFrame(() => errorSummary.current?.focus());
      return;
    }
    const saved = normalizeApplicationUser(draft);
    onSave(saved);
    setDraft(saved);
    setSubmitted(false);
    toast({ title: "Cambios guardados", status: "success" });
  }

  return (
    <>
      <form
        onSubmit={save}
        noValidate
        aria-labelledby="application-user-heading"
        className="space-y-6"
      >
        <Surface aria-labelledby="application-user-heading">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <Avatar name={draft.personName} className="size-11 shrink-0" />
              <div className="min-w-0 space-y-1">
                <p className="text-xs text-muted-foreground">Persona asociada</p>
                <h2
                  ref={heading}
                  id="application-user-heading"
                  tabIndex={-1}
                  className="wrap-break-word text-lg font-semibold tracking-tight focus:outline-none"
                >
                  {draft.personName}
                </h2>
                <dl className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
                  <div className="flex flex-wrap gap-x-1.5">
                    <dt className="text-muted-foreground">ID de persona</dt>
                    <dd className="font-medium">{draft.personId}</dd>
                  </div>
                  <div className="flex flex-wrap gap-x-1.5">
                    <dt className="text-muted-foreground">ID de usuario de aplicación</dt>
                    <dd className="font-medium">{draft.userId}</dd>
                  </div>
                </dl>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => (dirty ? setDiscardOpen(true) : onBack())}
            >
              <ArrowLeft className="size-4" aria-hidden />
              Cambiar persona
            </Button>
          </div>
        </Surface>

        {Object.keys(errors).length > 0 ? (
          <p ref={errorSummary} role="alert" tabIndex={-1} className="text-sm text-destructive">
            Revisa los campos indicados antes de guardar.
          </p>
        ) : null}

        <Section title="Datos de usuario" headingLevel={3} headingId="application-user-data">
          <Surface>
            <div className={FIELD_GRID}>
              <Input
                label="Nombre de usuario de aplicación"
                value={draft.displayName}
                maxLength={100}
                error={errors.displayName}
                onChange={(value) => setField("displayName", value)}
                classNames={FIELD_STYLE}
              />
              <DateRangeFields
                context="la cuenta"
                dates={draft.dates}
                optionalEnd
                errors={errors}
                onChange={(value) => setField("dates", value)}
              />
              <CatalogSelect
                label="Tipo de usuario"
                options={USER_TYPES}
                value={draft.userType}
                onChange={(value) => setField("userType", value)}
              />
              <CatalogSelect
                label="Rol por defecto"
                options={DEFAULT_ROLES}
                value={draft.defaultRole}
                onChange={(value) => setField("defaultRole", value)}
              />
              <CatalogSelect
                label="Sociedad por defecto"
                options={DEMO_SOCIETIES}
                value={draft.defaultSociety}
                onChange={(value) => setField("defaultSociety", value)}
              />
              <div className="flex min-w-0 flex-col justify-center gap-1">
                <Checkbox
                  label="Autenticar con el correo de la persona"
                  checked={draft.authenticateByEmail}
                  onCheckedChange={(value) => setField("authenticateByEmail", value)}
                  aria-describedby={emailHintId}
                  className="min-h-8"
                />
                <p id={emailHintId} className="ps-8 text-xs wrap-break-word text-muted-foreground">
                  {draft.email}
                </p>
              </div>
              <Textarea
                label="Comentario"
                value={draft.comment}
                maxLength={1000}
                onChange={(event) => setField("comment", event.target.value)}
                wrapperClassName="sm:col-span-2"
                className="min-h-20 rounded-xl"
              />
            </div>
          </Surface>
        </Section>

        <Section
          title="Alias de usuario de aplicación"
          headingLevel={3}
          headingId="application-user-alias"
        >
          <Surface>
            {draft.alias ? (
              <div className="space-y-4">
                <div className={FIELD_GRID}>
                  <Input
                    ref={aliasInput}
                    label="Alias de usuario"
                    value={draft.alias.name}
                    maxLength={100}
                    error={errors.aliasName}
                    onChange={(value) => setAlias("name", value)}
                    classNames={FIELD_STYLE}
                  />
                  <CatalogSelect
                    label="Dominio"
                    options={DOMAINS}
                    value={draft.alias.domainId}
                    error={errors.domainId}
                    onChange={(value) => setAlias("domainId", value)}
                  />
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setField("alias", null);
                    requestAnimationFrame(() => aliasButton.current?.focus());
                  }}
                >
                  Quitar alias
                </Button>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-muted-foreground">Sin alias</p>
                <Button
                  ref={aliasButton}
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setField("alias", EMPTY_ALIAS);
                    requestAnimationFrame(() => aliasInput.current?.focus());
                  }}
                >
                  <Plus className="size-4" aria-hidden />
                  Configurar alias
                </Button>
              </div>
            )}
          </Surface>
        </Section>

        <Section title="Datos de contraseña" headingLevel={3} headingId="application-user-password">
          <Surface>
            <div className="space-y-4">
              <Checkbox
                label="La contraseña expira"
                checked={draft.passwordExpires}
                onCheckedChange={(value) => setField("passwordExpires", value)}
                className="min-h-8"
              />
              <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <Input
                  type="date"
                  label="Fecha de expiración"
                  value={draft.expiry.date}
                  error={errors.expiryDate}
                  disabled={!draft.passwordExpires}
                  onChange={(value) => setExpiry("date", value)}
                  classNames={FIELD_STYLE}
                />
                <Input
                  inputMode="numeric"
                  label="Periodo de vencimiento (días)"
                  value={draft.expiry.periodDays}
                  error={errors.periodDays}
                  disabled={!draft.passwordExpires}
                  onChange={(value) => setExpiry("periodDays", value)}
                  classNames={FIELD_STYLE}
                />
                <Input
                  inputMode="numeric"
                  label="Días de aviso"
                  value={draft.expiry.noticeDays}
                  error={errors.noticeDays}
                  disabled={!draft.passwordExpires}
                  onChange={(value) => setExpiry("noticeDays", value)}
                  classNames={FIELD_STYLE}
                />
              </div>
              <div className="border-t border-border/70 pt-3">
                <Checkbox
                  label="Utilizar doble factor de autenticación"
                  checked={draft.twoFactor}
                  onCheckedChange={(value) => setField("twoFactor", value)}
                  className="min-h-8"
                />
              </div>
            </div>
          </Surface>
        </Section>

        <Section title="Otros datos" headingLevel={3} headingId="application-user-other">
          <Surface>
            <div className={FIELD_GRID}>
              {OTHER_OPTIONS.map(({ field, label }) => (
                <Checkbox
                  key={field}
                  label={label}
                  checked={draft[field]}
                  onCheckedChange={(value) => setField(field, value)}
                  className="min-h-8"
                />
              ))}
              <Input
                inputMode="numeric"
                label="Número de intentos de conexión"
                value={draft.attempts}
                error={errors.attempts}
                onChange={(value) => setField("attempts", value)}
                classNames={FIELD_STYLE}
              />
            </div>
          </Surface>
        </Section>

        <div className="flex justify-end border-t border-border/70 pt-4">
          <Button type="submit" disabled={!dirty}>
            <Save className="size-4" aria-hidden />
            Guardar
          </Button>
        </div>
      </form>

      <Modal
        open={discardOpen}
        onOpenChange={setDiscardOpen}
        title="¿Descartar los cambios?"
        description="Se perderán los cambios pendientes de esta ficha."
        footer={
          <>
            <Button variant="outline" onClick={() => setDiscardOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={onBack}>Descartar cambios</Button>
          </>
        }
      />
    </>
  );
}

function CatalogSelect({
  label,
  options,
  value,
  onChange,
  error,
}: {
  label: string;
  options: readonly { id: string; name: string }[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) {
  const labelId = useId();
  const errorId = useId();
  const selection = options.find(({ id }) => id === value);

  return (
    <div className="min-w-0 space-y-1.5">
      <span id={labelId} className="px-1 text-sm font-medium">
        {label}
      </span>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger
          aria-labelledby={labelId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={error ? "border-destructive" : undefined}
        >
          <span className="min-w-0 wrap-break-word text-start">
            {selection ? `${selection.name} · ${selection.id}` : "Seleccionar…"}
          </span>
        </SelectTrigger>
        <SelectContent>
          {options.map(({ id, name }) => (
            <SelectItem key={id} value={id}>
              {name} · {id}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error ? (
        <p id={errorId} className="px-1 text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
