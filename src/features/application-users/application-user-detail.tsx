"use client";

import { ArrowLeft } from "lucide-react";
import { useEffect, useRef } from "react";

import { Avatar, Button, PropertyList, Section, Surface } from "@/components/system";
import {
  codeValue,
  dateRangeValue,
  dateValue,
  indicatorValue,
  PendingNotes,
  roleValue,
  societyValue,
  textValue,
  timestampValue,
} from "@/features/user-maintenance/read-only-fields";
import type { AppUserAccount, AppUserConnection } from "@/lib/meta4/app-users/types";

/** Una conexión registrada en `M4RSC_APPUSER`, como la muestra PeopleNet. */
function ConnectionList({ label, connection }: { label: string; connection: AppUserConnection }) {
  return (
    <PropertyList
      aria-label={label}
      items={[
        { id: "at", label: "Fecha", value: timestampValue(connection.at) },
        { id: "rsm", label: "Modelo de seguridad (RSM)", value: textValue(connection.rsm) },
        { id: "role", label: "Rol", value: textValue(connection.roleId) },
        { id: "attempts", label: "Intentos", value: codeValue(connection.attempts) },
        { id: "success", label: "Conexión correcta", value: indicatorValue(connection.success) },
      ]}
    />
  );
}

export function ApplicationUserDetail({
  account,
  onBack,
}: {
  account: AppUserAccount;
  onBack: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    heading.current?.focus();
  }, []);

  const { password, access, connections } = account;

  return (
    <div className="space-y-6">
      <Surface aria-labelledby="application-user-heading">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <Avatar name={account.personName} className="size-11 shrink-0" />
            <div className="min-w-0 space-y-1">
              <p className="text-xs text-muted-foreground">Persona asociada</p>
              <h2
                ref={heading}
                id="application-user-heading"
                tabIndex={-1}
                className="wrap-break-word text-lg font-semibold tracking-tight focus:outline-none"
              >
                {account.personName}
              </h2>
              <dl className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
                <div className="flex flex-wrap gap-x-1.5">
                  <dt className="text-muted-foreground">ID de persona</dt>
                  <dd className="font-medium">{account.personId}</dd>
                </div>
                <div className="flex flex-wrap gap-x-1.5">
                  <dt className="text-muted-foreground">ID de usuario de aplicación</dt>
                  <dd className="font-medium">{account.appUserId}</dd>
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

      <Section title="Datos de usuario" headingLevel={3} headingId="application-user-data">
        <PropertyList
          aria-label="Datos de usuario"
          items={[
            {
              id: "name",
              label: "Nombre de usuario de aplicación",
              value: textValue(account.displayName),
            },
            { id: "dates", label: "Vigencia", value: dateRangeValue(account.dates) },
            {
              id: "type",
              label: "Tipo de usuario",
              value: textValue(account.userTypeName ?? account.userType),
            },
            { id: "role", label: "Rol por defecto", value: roleValue(account.defaultRole) },
            {
              id: "profile",
              label: "Perfil de seguridad del rol",
              value: textValue(account.defaultRole?.profileId ?? null),
            },
            { id: "society", label: "Sociedad", value: societyValue(account.society) },
            {
              id: "society-def",
              label: "Sociedad por defecto",
              value: societyValue(account.defaultSociety),
            },
            { id: "email", label: "Correo", value: textValue(account.email) },
            {
              id: "email-as-id",
              label: "Autenticar con el correo de la persona",
              value: indicatorValue(account.authenticateByEmail),
            },
            {
              id: "generic",
              label: "Usuario genérico",
              value: indicatorValue(account.genericUser),
            },
            { id: "role-type", label: "Tipo de rol", value: codeValue(account.roleTypeCode) },
            {
              id: "hr-insights",
              label: "Nivel de autorización HR Insights",
              value: textValue(account.hrInsightsLevel),
            },
            { id: "comment", label: "Comentario", value: textValue(account.comment) },
          ]}
        />
      </Section>

      <Section
        title="Alias de usuario de aplicación"
        headingLevel={3}
        headingId="application-user-alias"
      >
        <Surface>
          {account.aliases === null ? (
            <p className="text-sm text-muted-foreground">
              Pendiente: la lectura de los alias no se ha podido completar.
            </p>
          ) : account.aliases.length === 0 ? (
            <p className="text-sm text-muted-foreground">Sin alias</p>
          ) : (
            <ul aria-label="Alias de usuario" className="space-y-2">
              {account.aliases.map((alias) => (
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

      <Section title="Datos de contraseña" headingLevel={3} headingId="application-user-password">
        <PropertyList
          aria-label="Datos de contraseña"
          items={[
            {
              id: "expires",
              label: "La contraseña expira",
              value: indicatorValue(password.expires),
            },
            {
              id: "expiry-date",
              label: "Fecha de expiración",
              value: dateValue(password.expiryDate),
            },
            {
              id: "changed",
              label: "Último cambio de contraseña",
              value: dateValue(password.changedAt),
            },
            {
              id: "period",
              label: "Periodo de vencimiento (días)",
              value: codeValue(password.periodDays),
            },
            { id: "notice", label: "Días de aviso", value: codeValue(password.noticeDays) },
            {
              id: "can-change",
              label: "Permitir al usuario cambiar la contraseña",
              value: indicatorValue(password.canChange),
            },
            {
              id: "verification",
              label: "Método de verificación",
              value: codeValue(password.verificationMethodCode),
            },
          ]}
        />
      </Section>

      <Section title="Otros datos" headingLevel={3} headingId="application-user-other">
        <PropertyList
          aria-label="Otros datos"
          items={[
            { id: "blocked", label: "Usuario bloqueado", value: indicatorValue(access.blocked) },
            { id: "activated", label: "Usuario activado", value: indicatorValue(access.activated) },
            {
              id: "debugger",
              label: "Depurador",
              value: indicatorValue(access.debuggerEnabled),
            },
            {
              id: "attempts",
              label: "Número de intentos de conexión",
              value: codeValue(access.attempts),
            },
            {
              id: "web-attempts",
              label: "Intentos de conexión web",
              value: codeValue(access.webAttempts),
            },
            {
              id: "sessions",
              label: "Sesiones simultáneas permitidas",
              value: codeValue(access.maxSessions),
            },
            {
              id: "inactivity",
              label: "Reinicio por inactividad",
              value: dateValue(access.inactivityReset),
            },
            {
              id: "sso",
              label: "Tipo de Single Sign On Web",
              value: codeValue(access.webSsoTypeCode),
            },
            {
              id: "logon",
              label: "Tipos de conexión prohibidos",
              value: codeValue(access.logonTypesForbiddenCode),
            },
          ]}
        />
        <Surface className="mt-3">
          {access.logonForbidden === null ? (
            <p className="text-sm text-muted-foreground">
              Pendiente: la lectura de los tipos de conexión prohibidos no se ha podido completar.
            </p>
          ) : access.logonForbidden.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Sin tipos de conexión prohibidos en el detalle
            </p>
          ) : (
            <ul aria-label="Detalle de tipos de conexión prohibidos" className="space-y-1 text-sm">
              {access.logonForbidden.map((forbidden) => (
                <li key={`${forbidden.clientTypeGroup ?? ""}-${forbidden.logonType ?? ""}`}>
                  Grupo de cliente {forbidden.clientTypeGroup ?? "sin código"} · tipo de conexión{" "}
                  {forbidden.logonType ?? "sin código"}
                </li>
              ))}
            </ul>
          )}
        </Surface>
      </Section>

      <Section title="Conexiones" headingLevel={3} headingId="application-user-connections">
        <div className="space-y-4">
          <Surface flush title="Última conexión" headerTone="muted">
            <div className="px-3 py-3 sm:px-4">
              <ConnectionList label="Última conexión" connection={connections.last} />
            </div>
          </Surface>
          <Surface flush title="Conexión en curso" headerTone="muted">
            <div className="px-3 py-3 sm:px-4">
              <ConnectionList label="Conexión en curso" connection={connections.current} />
            </div>
          </Surface>
        </div>
      </Section>

      <PendingNotes notes={account.pending} />
    </div>
  );
}
