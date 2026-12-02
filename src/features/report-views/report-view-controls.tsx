import { ArrowLeft, Save } from "lucide-react";
import { type FormEvent, type ReactNode, useEffect, useId, useRef, useState } from "react";

import { Button, Modal, Surface, useToast } from "@/components/system";
import { cn } from "@/lib/utils";

import { reportTypeName, type DemoReport } from "./demo-reports";

export type Column<Row> = {
  label: string;
  className?: string;
  cell: (row: Row) => ReactNode;
};

export function ResponsiveReportTable<Row>({
  label,
  rows,
  columns,
  getKey,
}: {
  label: string;
  rows: readonly Row[];
  columns: readonly Column<Row>[];
  getKey: (row: Row) => string;
}) {
  return (
    <Surface flush>
      <table
        aria-label={label}
        role="table"
        className="block w-full text-sm xl:table xl:table-fixed"
      >
        <thead role="rowgroup" className="sr-only bg-muted/50 xl:not-sr-only xl:table-header-group">
          <tr role="row">
            {columns.map(({ label, className }) => (
              <th
                key={label}
                scope="col"
                role="columnheader"
                className={cn("px-3 py-3 text-left text-xs font-semibold", className)}
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block xl:table-row-group">
          {rows.map((row) => (
            <tr
              key={getKey(row)}
              role="row"
              className="grid grid-cols-1 gap-3 border-b border-border/70 p-4 last:border-b-0 sm:grid-cols-2 xl:table-row xl:p-0"
            >
              {columns.map(({ label, cell }, index) => (
                <td
                  key={label}
                  role="cell"
                  className={cn(
                    "block min-w-0 wrap-break-word align-top xl:table-cell xl:px-3 xl:py-3",
                    index === 0 && "sm:col-span-2",
                  )}
                >
                  <span
                    className="mb-1 block text-xs text-muted-foreground xl:hidden"
                    aria-hidden="true"
                  >
                    {label}
                  </span>
                  {cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Surface>
  );
}

export function DemoSelect({
  label,
  visibleLabel = false,
  value,
  options,
  onChange,
  disabled,
  error,
}: {
  label: string;
  visibleLabel?: boolean;
  value: string;
  options: readonly { id: string; name: string }[];
  onChange: (value: string) => void;
  disabled?: boolean;
  error?: string;
}) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="min-w-0 space-y-1.5">
      {visibleLabel ? (
        <label htmlFor={id} className="block px-1 text-sm font-medium">
          {label}
        </label>
      ) : null}
      <select
        id={id}
        aria-label={visibleLabel ? undefined : label}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        className={cn(
          "h-9 w-full min-w-0 rounded-lg border border-border bg-card px-2 text-sm text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:opacity-60",
          visibleLabel && "h-11 rounded-xl px-3",
          error && "border-destructive",
        )}
      >
        {options.map(({ id, name }) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </select>
      {error ? (
        <p id={errorId} className="text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function DemoReportEditor({
  report,
  showReportDetails = false,
  dirty,
  onBack,
  onCommit,
  children,
}: {
  report: DemoReport;
  showReportDetails?: boolean;
  dirty: boolean;
  onBack: () => void;
  onCommit: () => boolean;
  children: ReactNode;
}) {
  const [discardOpen, setDiscardOpen] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const errorSummary = useRef<HTMLParagraphElement>(null);
  const id = useId();
  const { toast } = useToast();

  useEffect(() => {
    heading.current?.focus();
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!dirty || discardOpen) return;
    if (!onCommit()) {
      setInvalid(true);
      requestAnimationFrame(() => errorSummary.current?.focus());
      return;
    }
    setInvalid(false);
    toast({ title: "Cambios guardados", status: "success" });
  }

  return (
    <>
      <form aria-labelledby={id} className="space-y-5" noValidate onSubmit={submit}>
        <Surface>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 space-y-2">
              <h2
                id={id}
                ref={heading}
                tabIndex={-1}
                className="text-lg font-semibold tracking-tight wrap-break-word focus:outline-none"
              >
                {report.name}
              </h2>
              <dl className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
                <div>
                  <dt className="text-muted-foreground">ID de informe</dt>
                  <dd className="font-medium">{report.id}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Sociedad</dt>
                  <dd className="font-medium">{report.society}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Empresa</dt>
                  <dd className="font-medium">
                    {report.companyName} · {report.companyId}
                  </dd>
                </div>
                {showReportDetails ? (
                  <>
                    <div>
                      <dt className="text-muted-foreground">Tipo</dt>
                      <dd className="font-medium">
                        {report.type} · {reportTypeName(report.type)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Plantilla</dt>
                      <dd className="font-medium">{report.template || "Sin plantilla"}</dd>
                    </div>
                  </>
                ) : null}
              </dl>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => (dirty ? setDiscardOpen(true) : onBack())}
            >
              <ArrowLeft className="size-4" aria-hidden />
              Cambiar informe
            </Button>
          </div>
        </Surface>
        {invalid ? (
          <p role="alert" tabIndex={-1} ref={errorSummary} className="text-sm text-destructive">
            Revisa los campos indicados antes de guardar.
          </p>
        ) : null}
        {children}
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
        description="Se perderán los cambios pendientes de este informe."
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
