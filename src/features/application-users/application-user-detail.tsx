"use client";

import { ArrowLeft } from "lucide-react";
import { useEffect, useRef } from "react";

import { Avatar, PropertyList, Section, Surface, Button } from "@/components/system";
import {
  dateRangeValue,
  dateValue,
  indicatorValue,
  PendingNotes,
  textValue,
} from "@/features/user-maintenance/read-only-fields";
import type { AppUserAccount } from "@/lib/meta4/app-users/types";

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

  const defaultRole = account.defaultRole;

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
            { id: "type", label: "Tipo de usuario", value: textValue(account.userType) },
            {
              id: "role",
              label: "Rol por defecto",
              value: textValue(defaultRole ? (defaultRole.name ?? defaultRole.id) : null),
            },
            {
              id: "society",
              label: "Sociedad por defecto",
              value: textValue(account.defaultSociety),
            },
            { id: "email", label: "Correo", value: textValue(account.email) },
            {
              id: "email-as-id",
              label: "Autenticar con el correo de la persona",
              value: indicatorValue(account.authenticateByEmail),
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
              value: indicatorValue(account.password.expires),
            },
            {
              id: "expiry-date",
              label: "Fecha de expiración",
              value: dateValue(account.password.expiryDate),
            },
            {
              id: "period",
              label: "Periodo de vencimiento (días)",
              value: textValue(account.password.periodDays),
            },
            {
              id: "notice",
              label: "Días de aviso",
              value: textValue(account.password.noticeDays),
            },
            {
              id: "two-factor",
              label: "Utilizar doble factor de autenticación",
              value: indicatorValue(account.password.twoFactor),
            },
            {
              id: "can-change",
              label: "Permitir al usuario cambiar la contraseña",
              value: indicatorValue(account.password.canChange),
            },
          ]}
        />
      </Section>

      <Section title="Otros datos" headingLevel={3} headingId="application-user-other">
        <PropertyList
          aria-label="Otros datos"
          items={[
            {
              id: "blocked",
              label: "Usuario bloqueado",
              value: indicatorValue(account.access.blocked),
            },
            {
              id: "sso",
              label: "Permitir autenticación Single Sign On Web",
              value: indicatorValue(account.access.webSso),
            },
            {
              id: "portal",
              label: "Impedir el acceso al portal con usuario y contraseña",
              value: indicatorValue(account.access.portalPasswordForbidden),
            },
            {
              id: "debugger",
              label: "Depurador",
              value: indicatorValue(account.access.debuggerEnabled),
            },
            {
              id: "activated",
              label: "Usuario activado",
              value: indicatorValue(account.access.activated),
            },
            {
              id: "attempts",
              label: "Número de intentos de conexión",
              value: textValue(account.access.attempts),
            },
          ]}
        />
      </Section>

      <PendingNotes notes={account.pending} />
    </div>
  );
}
