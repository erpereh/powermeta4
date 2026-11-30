import { ArrowLeft, Building2, Check, ChevronDown, MessageSquare, Save } from "lucide-react";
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
  useToast,
} from "@/components/system";
import { cn } from "@/lib/utils";

import { DateRangeFields } from "./date-range-fields";
import {
  DEMO_SOCIETIES,
  PORTAL_PROFILES,
  PROFESSIONAL_PROFILES,
  updateAssignment,
  updatePortalProfile,
  updateProfessionalProfiles,
  validateDemoUser,
  type DemoAssignment,
  type DemoPortalProfile,
  type DemoProfessionalProfile,
  type DemoProfileId,
  type DemoUser,
} from "./demo-users";
import {
  ProfileCommentsDialog,
  SelectProfilesDialog,
  SocietyAccessDialog,
} from "./profile-dialogs";

type Profile = DemoPortalProfile | DemoProfessionalProfile;
type ProfileDialog =
  | { kind: "societies" | "comments"; profile: Profile }
  | { kind: "profiles" | "discard" };

function profileTitle(profile: Profile): string {
  return "category" in profile ? profile.label : profile.id;
}

export function UserMaintenanceForm({
  user,
  onSave,
  onBack,
}: {
  user: DemoUser;
  onSave: (user: DemoUser) => void;
  onBack: () => void;
}) {
  const [draft, setDraft] = useState(user);
  const [advanced, setAdvanced] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [dialog, setDialog] = useState<ProfileDialog | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const errorSummary = useRef<HTMLParagraphElement>(null);
  const advancedId = useId();
  const societyLabel = useId();
  const { toast } = useToast();
  const dirty = JSON.stringify(draft) !== JSON.stringify(user);
  const issue = submitted ? validateDemoUser(draft) : null;
  const society = DEMO_SOCIETIES.find(({ id }) => id === draft.defaultSociety);
  const professional = PROFESSIONAL_PROFILES.filter(({ id }) => draft.profiles[id]);
  const editedProfile = dialog && "profile" in dialog ? dialog.profile : null;
  const editedAssignment = editedProfile ? draft.profiles[editedProfile.id] : undefined;

  useEffect(() => {
    heading.current?.focus();
  }, []);

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!dirty || dialog) return;
    const failure = validateDemoUser(draft);
    if (failure) {
      setSubmitted(true);
      if (failure.area === "account") setAdvanced(true);
      requestAnimationFrame(() => errorSummary.current?.focus());
      return;
    }
    const saved = { ...draft, displayName: draft.displayName.trim() };
    onSave(saved);
    setDraft(saved);
    setSubmitted(false);
    toast({ title: "Cambios guardados", status: "success" });
  }

  function setDefault(id: DemoProfileId) {
    setDraft((current) => ({
      ...current,
      defaultProfile: current.defaultProfile === id ? null : id,
    }));
  }

  const closeDialog = () => setDialog(null);

  return (
    <>
      <form onSubmit={save} noValidate className="space-y-6">
        <Surface aria-labelledby="maintenance-user-heading">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <Avatar name={draft.personName} className="size-11 shrink-0" />
              <div className="min-w-0">
                <h2
                  ref={heading}
                  id="maintenance-user-heading"
                  tabIndex={-1}
                  className="wrap-break-word text-lg font-semibold tracking-tight focus:outline-none"
                >
                  {draft.personName}
                </h2>
                <dl className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                  <div className="flex flex-wrap gap-x-1.5">
                    <dt className="text-muted-foreground">ID Persona</dt>
                    <dd className="font-medium">{draft.personId}</dd>
                  </div>
                  <div className="flex flex-wrap gap-x-1.5">
                    <dt className="text-muted-foreground">ID Usuario de aplicación</dt>
                    <dd className="font-medium">{draft.userId}</dd>
                  </div>
                </dl>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => (dirty ? setDialog({ kind: "discard" }) : onBack())}
            >
              <ArrowLeft className="size-4" aria-hidden />
              Cambiar persona
            </Button>
          </div>
          <div className="mt-5 border-t border-border/70 pt-3">
            <Checkbox
              label="Usuario bloqueado"
              checked={draft.blocked}
              onCheckedChange={(blocked) => setDraft((current) => ({ ...current, blocked }))}
              className="min-h-6"
            />
            <div className="mt-2">
              <Button
                variant="ghost"
                size="sm"
                className="-ms-1 px-1.5 text-sm"
                aria-controls={advancedId}
                aria-expanded={advanced}
                onClick={() => setAdvanced((current) => !current)}
              >
                <ChevronDown className={advanced ? "size-4 rotate-180" : "size-4"} aria-hidden />
                Información avanzada
              </Button>
              <div id={advancedId} hidden={!advanced}>
                <div className="mt-3 grid min-w-0 gap-4 sm:grid-cols-2">
                  <Input
                    label="Nombre de usuario de aplicación"
                    value={draft.displayName}
                    onChange={(displayName) => setDraft((current) => ({ ...current, displayName }))}
                    maxLength={100}
                    className="min-w-0"
                    classNames={{ label: "text-xs", field: "h-9 rounded-lg" }}
                  />
                  <DateRangeFields
                    dates={draft.dates}
                    context="la cuenta"
                    optionalEnd
                    onChange={(dates) => setDraft((current) => ({ ...current, dates }))}
                  />
                  <div className="min-w-0 space-y-1.5">
                    <span id={societyLabel} className="px-1 text-xs font-medium">
                      Sociedad por defecto
                    </span>
                    <Select
                      value={draft.defaultSociety}
                      onValueChange={(value) => {
                        const defaultSociety =
                          DEMO_SOCIETIES.find(({ id }) => id === value)?.id ?? "";
                        setDraft((current) => ({ ...current, defaultSociety }));
                      }}
                    >
                      <SelectTrigger aria-labelledby={societyLabel}>
                        {society ? `${society.name} · ${society.id}` : "Sin sociedad por defecto"}
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">Sin sociedad por defecto</SelectItem>
                        {DEMO_SOCIETIES.map(({ id, name }) => (
                          <SelectItem key={id} value={id}>
                            {name} · {id}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Surface>

        <Section title="SSE / SSM">
          <Surface flush>
            <ul className="divide-y divide-border/70">
              {PORTAL_PROFILES.map((profile) => (
                <ProfileRow
                  key={profile.id}
                  profile={profile}
                  assignment={draft.profiles[profile.id]}
                  isDefault={draft.defaultProfile === profile.id}
                  onToggle={(checked) =>
                    setDraft((current) => updatePortalProfile(current, profile.id, checked))
                  }
                  onDatesChange={(dates) =>
                    setDraft((current) => updateAssignment(current, profile.id, { dates }))
                  }
                  onDefault={() => setDefault(profile.id)}
                  onDialog={(kind) => setDialog({ kind, profile })}
                />
              ))}
            </ul>
          </Surface>
        </Section>

        <Section
          title="Profesional de RRHH / Administrador"
          actions={
            <Button size="sm" variant="outline" onClick={() => setDialog({ kind: "profiles" })}>
              Seleccionar perfiles
            </Button>
          }
        >
          <Surface flush>
            {professional.length ? (
              <ul className="divide-y divide-border/70">
                {professional.map((profile) => (
                  <ProfileRow
                    key={profile.id}
                    profile={profile}
                    assignment={draft.profiles[profile.id]}
                    isDefault={draft.defaultProfile === profile.id}
                    onDefault={() => setDefault(profile.id)}
                    onDialog={(kind) => setDialog({ kind, profile })}
                  />
                ))}
              </ul>
            ) : (
              <p className="px-4 py-4 text-sm text-muted-foreground">Sin perfiles asignados</p>
            )}
          </Surface>
        </Section>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border/70 pt-4">
          {issue ? (
            <p
              ref={errorSummary}
              role="alert"
              tabIndex={-1}
              className="me-auto text-sm text-destructive focus:outline-none"
            >
              {issue.message}
            </p>
          ) : null}
          <Button type="submit" disabled={!dirty}>
            <Save className="size-4" aria-hidden />
            Guardar
          </Button>
        </div>
      </form>

      {dialog?.kind === "discard" ? (
        <Modal
          open
          onOpenChange={(open) => !open && closeDialog()}
          title="¿Descartar los cambios?"
          description="Se perderán los cambios pendientes de esta ficha."
          footer={
            <>
              <Button variant="outline" onClick={closeDialog}>
                Cancelar
              </Button>
              <Button onClick={onBack}>Descartar cambios</Button>
            </>
          }
        />
      ) : null}
      {dialog?.kind === "profiles" ? (
        <SelectProfilesDialog
          profiles={draft.profiles}
          onCancel={closeDialog}
          onAccept={(selected) => {
            setDraft((current) => updateProfessionalProfiles(current, selected));
            closeDialog();
          }}
        />
      ) : null}
      {editedProfile && editedAssignment && dialog?.kind === "societies" ? (
        <SocietyAccessDialog
          profile={profileTitle(editedProfile)}
          initialAccess={editedAssignment.societies}
          onCancel={closeDialog}
          onAccept={(societies) => {
            setDraft((current) => updateAssignment(current, editedProfile.id, { societies }));
            closeDialog();
          }}
        />
      ) : null}
      {editedProfile && editedAssignment && dialog?.kind === "comments" ? (
        <ProfileCommentsDialog
          profile={profileTitle(editedProfile)}
          initialComment={editedAssignment.comment}
          onCancel={closeDialog}
          onAccept={(comment) => {
            setDraft((current) => updateAssignment(current, editedProfile.id, { comment }));
            closeDialog();
          }}
        />
      ) : null}
    </>
  );
}

function ProfileRow({
  profile,
  assignment,
  isDefault,
  onToggle,
  onDatesChange,
  onDefault,
  onDialog,
}: {
  profile: Profile;
  assignment?: DemoAssignment;
  isDefault: boolean;
  onToggle?: (checked: boolean) => void;
  onDatesChange?: (dates: DemoAssignment["dates"]) => void;
  onDefault: () => void;
  onDialog: (kind: "comments" | "societies") => void;
}) {
  const title = profileTitle(profile);
  const description = "category" in profile ? profile.category : profile.label;

  return (
    <li className="grid min-w-0 gap-x-4 gap-y-3 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
      <div className="min-w-0 space-y-0.5">
        {onToggle ? (
          <Checkbox
            checked={Boolean(assignment)}
            onCheckedChange={onToggle}
            aria-label={`Activar perfil ${title}`}
            label={title}
            className="min-h-6 font-medium"
          />
        ) : (
          <p className="text-sm font-medium">{title}</p>
        )}
        <p className={cn("text-xs text-muted-foreground", onToggle && "ps-8")}>{description}</p>
      </div>
      {assignment ? (
        <div className="flex flex-wrap gap-1">
          <Button
            size="sm"
            variant={isDefault ? "secondary" : "ghost"}
            className={isDefault ? "text-primary" : undefined}
            aria-label={`Perfil por defecto: ${title}`}
            aria-pressed={isDefault}
            onClick={onDefault}
          >
            {isDefault ? <Check className="size-3.5" aria-hidden /> : null}
            Por defecto
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className={assignment.comment ? "text-primary" : undefined}
            aria-label={`Comentarios de ${title}`}
            onClick={() => onDialog("comments")}
          >
            <MessageSquare className="size-3.5" aria-hidden />
            Comentarios
          </Button>
          <Button
            size="sm"
            variant="outline"
            aria-label={`Sociedades de ${title}`}
            onClick={() => onDialog("societies")}
          >
            <Building2 className="size-3.5" aria-hidden />
            Sociedades
          </Button>
        </div>
      ) : null}
      {assignment && onDatesChange ? (
        <div className="w-full min-w-0 max-w-sm sm:col-span-2">
          <DateRangeFields dates={assignment.dates} context={title} onChange={onDatesChange} />
        </div>
      ) : null}
    </li>
  );
}
