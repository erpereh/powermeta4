"use client";

import { ArrowLeft } from "lucide-react";
import { useEffect, useRef } from "react";

import { Avatar, Badge, Button, PropertyList, Section, Surface } from "@/components/system";
import type { AppUserProfile, UserMaintenanceRecord } from "@/lib/meta4/app-users/types";

import {
  codeValue,
  dateRangeValue,
  dateValue,
  indicatorValue,
  PendingNotes,
  roleValue,
  societyValue,
  textValue,
} from "./read-only-fields";

/** Agrupa los perfiles por su categoría en Meta4 (`M4RSC_ROLE_CATEGOR`). */
function groupByCategory(
  profiles: readonly AppUserProfile[],
): readonly { category: string; profiles: readonly AppUserProfile[] }[] {
  const groups = new Map<string, AppUserProfile[]>();
  for (const profile of profiles) {
    const category = profile.categoryName ?? profile.categoryId ?? "Sin categoría";
    groups.set(category, [...(groups.get(category) ?? []), profile]);
  }
  return [...groups].map(([category, grouped]) => ({ category, profiles: grouped }));
}

export function UserMaintenanceDetail({
  record,
  onBack,
}: {
  record: UserMaintenanceRecord;
  onBack: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    heading.current?.focus();
  }, []);

  const groups = groupByCategory(record.profiles);

  return (
    <div className="space-y-6">
      <Surface aria-labelledby="maintenance-user-heading">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <Avatar name={record.personName} className="size-11 shrink-0" />
            <div className="min-w-0">
              <h2
                ref={heading}
                id="maintenance-user-heading"
                tabIndex={-1}
                className="wrap-break-word text-lg font-semibold tracking-tight focus:outline-none"
              >
                {record.personName}
              </h2>
              <dl className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                <div className="flex flex-wrap gap-x-1.5">
                  <dt className="text-muted-foreground">ID Persona</dt>
                  <dd className="font-medium">{record.personId}</dd>
                </div>
                <div className="flex flex-wrap gap-x-1.5">
                  <dt className="text-muted-foreground">ID Usuario de aplicación</dt>
                  <dd className="font-medium">{record.appUserId}</dd>
                </div>
              </dl>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={onBack}>
            <ArrowLeft className="size-4" aria-hidden />
            Cambiar persona
          </Button>
        </div>
      </Surface>

      <Section title="Datos de la cuenta" headingLevel={3} headingId="maintenance-account">
        <PropertyList
          aria-label="Datos de la cuenta"
          items={[
            { id: "blocked", label: "Usuario bloqueado", value: indicatorValue(record.blocked) },
            {
              id: "name",
              label: "Nombre de usuario de aplicación",
              value: textValue(record.displayName),
            },
            { id: "dates", label: "Vigencia", value: dateRangeValue(record.dates) },
            {
              id: "type",
              label: "Tipo de usuario",
              value: textValue(record.userTypeName ?? record.userType),
            },
            { id: "society", label: "Sociedad", value: societyValue(record.society) },
            {
              id: "society-def",
              label: "Sociedad por defecto",
              value: societyValue(record.defaultSociety),
            },
            { id: "role", label: "Perfil por defecto", value: roleValue(record.defaultRole) },
            {
              id: "sessions",
              label: "Sesiones simultáneas permitidas",
              value: codeValue(record.maxSessions),
            },
            {
              id: "inactivity",
              label: "Reinicio por inactividad",
              value: dateValue(record.inactivityReset),
            },
            { id: "role-type", label: "Tipo de rol", value: codeValue(record.roleTypeCode) },
            { id: "comment", label: "Comentarios", value: textValue(record.comment) },
          ]}
        />
      </Section>

      <Section title="Perfiles" headingLevel={3} headingId="maintenance-profiles">
        {groups.length === 0 ? (
          <Surface>
            <p className="text-sm text-muted-foreground">Sin perfiles asignados</p>
          </Surface>
        ) : (
          <div className="space-y-4">
            {groups.map(({ category, profiles }) => (
              <Surface key={category} flush title={category} headerTone="muted">
                <ul className="divide-y divide-border/60">
                  {profiles.map((profile) => (
                    <li key={profile.id} className="space-y-2 px-3 py-3 sm:px-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-medium">{profile.name ?? profile.id}</span>
                        <span className="text-xs text-muted-foreground">
                          {profile.profileId === null
                            ? profile.id
                            : `${profile.id} · perfil ${profile.profileId}`}
                        </span>
                        {profile.isDefault ? (
                          <Badge status="neutral" size="sm" showIcon={false}>
                            Por defecto
                          </Badge>
                        ) : null}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Vigencia: {dateRangeValue(profile.dates)}
                      </p>
                      {profile.societies.length === 0 ? (
                        <p className="text-xs text-muted-foreground">Sin accesos por sociedad</p>
                      ) : (
                        <ul
                          aria-label={`Accesos por sociedad de ${profile.name ?? profile.id}`}
                          className="space-y-1"
                        >
                          {profile.societies.map((access) => (
                            <li
                              key={`${access.society}-${access.dates.start ?? ""}`}
                              className="flex flex-wrap gap-x-2 text-sm"
                            >
                              <span className="font-medium">
                                {access.societyName
                                  ? `${access.societyName} · ${access.society}`
                                  : access.society}
                              </span>
                              <span className="text-muted-foreground">
                                {dateRangeValue(access.dates)}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </Surface>
            ))}
          </div>
        )}
      </Section>

      <Section title="Alias de usuario" headingLevel={3} headingId="maintenance-alias">
        <Surface>
          {record.aliases === null ? (
            <p className="text-sm text-muted-foreground">
              Pendiente: la lectura de los alias no se ha podido completar.
            </p>
          ) : record.aliases.length === 0 ? (
            <p className="text-sm text-muted-foreground">Sin alias</p>
          ) : (
            <ul aria-label="Alias de usuario" className="space-y-2">
              {record.aliases.map((alias) => (
                <li key={`${alias.name}-${alias.domainId ?? ""}`} className="text-sm">
                  <span className="font-medium">{alias.name}</span>{" "}
                  <span className="text-muted-foreground">
                    {alias.domainName ?? alias.domainId ?? "sin dominio"}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Surface>
      </Section>

      <Section title="Tipos de conexión prohibidos" headingLevel={3} headingId="maintenance-logon">
        <Surface>
          {record.logonForbidden === null ? (
            <p className="text-sm text-muted-foreground">
              Pendiente: la lectura de M4RSC_LOGON_TYPE_FORBIDDEN no se ha podido completar.
            </p>
          ) : record.logonForbidden.length === 0 ? (
            <p className="text-sm text-muted-foreground">Sin tipos de conexión prohibidos</p>
          ) : (
            <ul aria-label="Tipos de conexión prohibidos" className="space-y-1 text-sm">
              {record.logonForbidden.map((forbidden) => (
                <li key={`${forbidden.clientTypeGroup ?? ""}-${forbidden.logonType ?? ""}`}>
                  Grupo de cliente {forbidden.clientTypeGroup ?? "sin código"} · tipo de conexión{" "}
                  {forbidden.logonType ?? "sin código"}
                </li>
              ))}
            </ul>
          )}
        </Surface>
      </Section>

      <PendingNotes notes={record.pending} />
    </div>
  );
}
