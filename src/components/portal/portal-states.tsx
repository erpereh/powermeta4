import { CircleAlert, Lock, PlugZap } from "lucide-react";
import type { ReactNode } from "react";

import { Accordion, IconChip, ToastNotice } from "@/components/system";
import { DevelopmentText } from "@/components/system/development-text";
import { PENDING_LABELS } from "@/lib/portal/pending";
import type { PendingId, WriteOperation } from "@/lib/portal/types";
import { cn } from "@/lib/utils";

function PendingChips({ pending }: { pending: readonly PendingId[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Pendientes">
      {pending.map((id) => (
        <li
          key={id}
          title={PENDING_LABELS[id].detail}
          className="rounded-full border border-border bg-background px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
        >
          <span className="tabular-nums">{id}</span> · {PENDING_LABELS[id].title}
        </li>
      ))}
    </ul>
  );
}

/**
 * Estado honesto de una lectura sin contrato real: explica qué lee el
 * original y qué falta, sin mostrar datos simulados.
 */
export function DependencyState({
  title = "Datos pendientes de conexión",
  message,
  pending,
  meta4 = [],
  className,
  children,
  essential = false,
}: {
  title?: string;
  message: string;
  pending: readonly PendingId[];
  meta4?: readonly string[];
  className?: string;
  children?: ReactNode;
  /** Identity/access restrictions remain visible; implementation dependencies do not. */
  essential?: boolean;
}) {
  return (
    <div
      data-development-only={essential ? undefined : true}
      role="status"
      className={cn("flex min-w-0 flex-col gap-2", className)}
    >
      <div className="flex min-w-0 items-start gap-3">
        <IconChip icon={PlugZap} tone="amber" size="sm" appearance="plain" />
        <div className="min-w-0 space-y-1">
          <p className="text-sm font-medium text-foreground">{title}</p>
          <p className="text-sm text-muted-foreground">
            <DevelopmentText
              presentation={
                essential
                  ? "No se puede consultar esta información con la sesión actual."
                  : undefined
              }
            >
              La conexión necesaria todavía no está disponible.
            </DevelopmentText>
          </p>
        </div>
      </div>
      <div data-development-only>
        <Accordion
          items={[
            {
              id: "details",
              title: "Ver detalles",
              description: (
                <div className="space-y-3 text-sm text-muted-foreground [overflow-wrap:anywhere]">
                  <p>{message}</p>
                  {meta4.length > 0 ? (
                    <p className="min-w-0 break-words text-xs text-muted-foreground [overflow-wrap:anywhere]">
                      <span className="font-medium text-foreground">Lectura original: </span>
                      <code className="font-mono">{meta4.join(" · ")}</code>
                    </p>
                  ) : null}
                  <PendingChips pending={pending} />
                  {children}
                </div>
              ),
            },
          ]}
          classNames={{
            item: "border-0 bg-transparent",
            trigger: "px-0 py-2",
            content: "px-0",
            description: "text-sm",
          }}
        />
      </div>
    </div>
  );
}

/** Aviso fijo junto al envío: el método Meta4 y por qué no se ejecuta. */
export function WriteBlockedNotice({
  write,
  id,
  mode = "request",
}: {
  write: WriteOperation;
  id?: string;
  mode?: "request" | "query";
}) {
  return (
    <div
      data-development-only
      id={id}
      className="flex min-w-0 items-start gap-2.5 text-xs text-muted-foreground"
    >
      <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
      <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
        <p>
          <span className="font-medium text-foreground">
            {mode === "query" ? "Consulta no disponible." : "Envío no disponible."}
          </span>{" "}
          {mode === "query"
            ? "Falta un servicio de cálculo publicado."
            : "Falta un servicio publicado y la autorización de escritura."}
        </p>
        <Accordion
          items={[
            {
              id: "details",
              title: "Ver detalles",
              description: (
                <p>
                  El original ejecuta{" "}
                  <code className="font-mono text-foreground">{write.meta4Method}</code>
                  {write.arguments ? (
                    <>
                      {" "}
                      (<code className="font-mono">{write.arguments}</code>)
                    </>
                  ) : null}
                  .{" "}
                  {mode === "query"
                    ? `Su cálculo solo existe en el runtime Meta4 y no hay un servicio publicado para ejecutarlo (${write.pending.join(", ")}). No se muestra ningún resultado estimado.`
                    : `No hay un servicio publicado ni autorización de escritura para hacerlo desde powermeta4 (${write.pending.join(", ")}). Nada se envía ni se guarda.`}
                </p>
              ),
            },
          ]}
          classNames={{
            item: "border-0 bg-transparent",
            trigger: "px-0 py-2 text-xs",
            content: "px-0",
            description: "text-xs",
          }}
        />
      </div>
    </div>
  );
}

export function PortalError({ message }: { message: string }) {
  return (
    <>
      <ToastNotice title="No se han podido cargar los datos" description={message} />
      <p className="text-sm text-muted-foreground">Datos no disponibles.</p>
    </>
  );
}

export function SensitiveLocked({ message }: { message: string }) {
  return (
    <div role="status" className="flex min-w-0 items-start gap-3 text-sm">
      <CircleAlert className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
      <div className="min-w-0 space-y-1">
        <p className="font-medium text-foreground">
          <DevelopmentText presentation="Acceso restringido">
            Alcance pendiente de verificación
          </DevelopmentText>
        </p>
        <p className="text-muted-foreground">
          <DevelopmentText presentation="No tienes acceso a estos datos del equipo.">
            Los datos sensibles están bloqueados mientras se verifica el equipo.
          </DevelopmentText>
        </p>
        <div data-development-only>
          <Accordion
            items={[{ id: "details", title: "Ver detalles", description: message }]}
            classNames={{
              item: "border-0 bg-transparent",
              trigger: "px-0 py-2 text-xs",
              description: "text-sm",
            }}
          />
        </div>
      </div>
    </div>
  );
}
