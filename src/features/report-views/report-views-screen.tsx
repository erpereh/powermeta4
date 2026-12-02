"use client";

import { ArrowRight, FileSearch, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useWorkspaceHydrated } from "@/components/app-shell/app-shell";
import { EmptyState, Input } from "@/components/system";
import { ToolsPageHeader } from "@/components/tools/tools-page-header";
import { useWorkspaceStore } from "@/stores/use-workspace-store";

import {
  DEMO_CONCEPTS,
  DEMO_REPORTS,
  matchesReport,
  reportKey,
  reportLabel,
  reportTypeName,
  type DemoReport,
} from "./demo-reports";
import { ReportCatalogForm } from "./report-catalog-form";
import { ReportConceptsForm } from "./report-concepts-form";
import { type Column, ResponsiveReportTable } from "./report-view-controls";
import { isDebugSession } from "@/lib/auth/debug-session";

type ReportView = "reports" | "concepts";

export function ReportViewsScreen({ view }: { view: ReportView }) {
  const hydrated = useWorkspaceHydrated();
  const scope = useWorkspaceStore(({ activeCompanyId, auth }) =>
    activeCompanyId && auth && isDebugSession(auth)
      ? JSON.stringify([activeCompanyId, auth.username])
      : null,
  );

  return (
    <>
      <ToolsPageHeader
        title={view === "reports" ? "Informes" : "Relación de informes/conceptos"}
        icon={view === "reports" ? "reports" : "report-search"}
        moduleId="views"
        description={<span className="text-xs">Datos de ejemplo</span>}
        contentClassName="mx-auto max-w-6xl [&_h1]:whitespace-normal [&_h1]:wrap-break-word"
      />
      <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6">
        {hydrated && scope ? (
          <ReportVisit key={`${view}:${scope}`} view={view} />
        ) : (
          <p role="status" className="text-sm text-muted-foreground">
            {hydrated ? "No hay una empresa activa en DEBUG." : "Cargando informes…"}
          </p>
        )}
      </div>
    </>
  );
}

function ReportVisit({ view }: { view: ReportView }) {
  const [reports, setReports] = useState(DEMO_REPORTS);
  const [associations, setAssociations] = useState(DEMO_CONCEPTS);
  const [selection, setSelection] = useState<string | null>(null);
  const [returning, setReturning] = useState(false);
  const [query, setQuery] = useState("");
  const report = reports.find((candidate) => reportKey(candidate) === selection);

  function back() {
    setReturning(true);
    setSelection(null);
  }

  if (report && selection) {
    return view === "reports" ? (
      <ReportCatalogForm
        key={selection}
        report={report}
        onSave={(saved) =>
          setReports((entries) =>
            entries.map((entry) => (reportKey(entry) === selection ? saved : entry)),
          )
        }
        onBack={back}
      />
    ) : (
      <ReportConceptsForm
        key={selection}
        report={report}
        reports={reports}
        associations={associations}
        onSave={(saved) => setAssociations((entries) => ({ ...entries, [selection]: saved }))}
        onBack={back}
      />
    );
  }

  return (
    <ReportPicker
      reports={reports}
      query={query}
      onQuery={setQuery}
      onSelect={setSelection}
      focusHeading={returning}
    />
  );
}

function formatDate(value: string) {
  return value.split("-").reverse().join("/");
}

function ReportPicker({
  reports,
  query,
  onQuery,
  onSelect,
  focusHeading,
}: {
  reports: readonly DemoReport[];
  query: string;
  onQuery: (query: string) => void;
  onSelect: (key: string) => void;
  focusHeading: boolean;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const matched = reports.filter((report) => matchesReport(report, query));
  useEffect(() => {
    if (focusHeading) heading.current?.focus();
  }, [focusHeading]);

  const columns: Column<DemoReport>[] = [
    {
      label: "Nombre del informe",
      className: "w-[21%]",
      cell: (report) => (
        <button
          type="button"
          aria-label={`Abrir ${reportLabel(report)}`}
          className="flex min-h-8 w-full cursor-pointer items-start gap-2 rounded-md text-left font-medium text-foreground outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
          onClick={() => onSelect(reportKey(report))}
        >
          <span className="min-w-0 flex-1 wrap-break-word">{report.name}</span>
          <ArrowRight aria-hidden className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
        </button>
      ),
    },
    { label: "ID de informe", className: "w-[8%]", cell: ({ id }) => id },
    {
      label: "Sociedad y empresa",
      className: "w-[18%]",
      cell: ({ society, companyId, companyName }) => (
        <>
          <span className="block">
            {society} · {companyId}
          </span>
          <span className="text-xs text-muted-foreground">{companyName}</span>
        </>
      ),
    },
    {
      label: "Tipo",
      className: "w-[11%]",
      cell: ({ type }) => `${type} · ${reportTypeName(type)}`,
    },
    {
      label: "Vigencia",
      className: "w-[14%]",
      cell: ({ dates }) => (
        <>
          <span className="block">Desde {formatDate(dates.start)}</span>
          {dates.end ? <span>Hasta {formatDate(dates.end)}</span> : null}
        </>
      ),
    },
    {
      label: "Plantilla",
      className: "w-[15%]",
      cell: ({ template }) => template || "Sin plantilla",
    },
    {
      label: "Comentario",
      className: "w-[13%]",
      cell: ({ comment }) => (
        <span className="line-clamp-2 text-muted-foreground">{comment || "—"}</span>
      ),
    },
  ];

  return (
    <section aria-labelledby="report-picker-heading" className="space-y-4">
      <h2
        id="report-picker-heading"
        ref={heading}
        tabIndex={-1}
        className="text-base font-semibold focus:outline-none"
      >
        Seleccionar informe
      </h2>
      <Input
        type="search"
        aria-label="Buscar informes"
        placeholder="Buscar por nombre, ID, sociedad, empresa o tipo"
        leftIcon={<Search aria-hidden />}
        value={query}
        onChange={onQuery}
        className="max-w-lg"
        classNames={{ field: "rounded-xl" }}
      />
      {matched.length ? (
        <ResponsiveReportTable
          rows={matched}
          columns={columns}
          getKey={reportKey}
          label="Listado de informes"
        />
      ) : (
        <EmptyState icon={<FileSearch aria-hidden />} title="No se encontraron informes" />
      )}
    </section>
  );
}
