import { CopyPlus, ListTree } from "lucide-react";
import { useState } from "react";

import { Button, EmptyState, Input, Modal, Section } from "@/components/system";

import {
  CONCEPT_GROUPS,
  conceptSubgroups,
  missingConcepts,
  reportKey,
  reportLabel,
  validateConcept,
  type DemoConcept,
  type DemoReport,
} from "./demo-reports";
import {
  type Column,
  DemoReportEditor,
  DemoSelect,
  ResponsiveReportTable,
} from "./report-view-controls";

const PR_OPTIONS = [
  { id: "", name: "Sin valor" },
  { id: "P", name: "P" },
  { id: "R", name: "R" },
];
const GROUP_OPTIONS = [
  { id: "", name: "Sin grupo" },
  ...CONCEPT_GROUPS.map(({ id, name }) => ({ id, name: `${id} · ${name}` })),
];
const COMPACT_INPUT = { field: "h-9 rounded-lg", input: "min-w-0 px-2.5 xl:text-sm" };

export function ReportConceptsForm({
  report,
  reports,
  associations,
  onSave,
  onBack,
}: {
  report: DemoReport;
  reports: readonly DemoReport[];
  associations: Readonly<Record<string, readonly DemoConcept[]>>;
  onSave: (concepts: readonly DemoConcept[]) => void;
  onBack: () => void;
}) {
  const key = reportKey(report);
  const concepts = associations[key] ?? [];
  const [draft, setDraft] = useState(concepts);
  const [submitted, setSubmitted] = useState(false);
  const [inheritOpen, setInheritOpen] = useState(false);
  const [sourceKey, setSourceKey] = useState("");
  const inherited = sourceKey ? missingConcepts(draft, associations[sourceKey] ?? []) : [];

  function edit(concept: DemoConcept, changes: Partial<DemoConcept>) {
    setDraft((rows) =>
      rows.map((row) => (row.elementId === concept.elementId ? { ...row, ...changes } : row)),
    );
  }

  function save() {
    if (draft.some((row) => Object.values(validateConcept(row)).some(Boolean))) {
      setSubmitted(true);
      return false;
    }
    const saved = draft
      .map((row) => ({
        ...row,
        order: String(Number(row.order)),
        displayName: row.displayName.trim(),
      }))
      .sort((left, right) => Number(left.order) - Number(right.order));
    onSave(saved);
    setDraft(saved);
    setSubmitted(false);
    return true;
  }

  const columns: Column<DemoConcept>[] = [
    {
      label: "ID de elemento",
      className: "w-[14%]",
      cell: ({ elementId }) => <span className="font-medium">{elementId}</span>,
    },
    { label: "Nombre del ítem", className: "w-[17%]", cell: ({ itemName }) => itemName },
    {
      label: "P/R",
      className: "w-[9%]",
      cell: (row) => (
        <DemoSelect
          label={`P/R de ${row.elementId}`}
          value={row.pr}
          options={PR_OPTIONS}
          onChange={(pr) => edit(row, { pr })}
        />
      ),
    },
    {
      label: "Grupo",
      className: "w-[15%]",
      cell: (row) => (
        <DemoSelect
          label={`Grupo de ${row.elementId}`}
          value={row.group}
          options={GROUP_OPTIONS}
          onChange={(group) => edit(row, { group, subgroup: "" })}
        />
      ),
    },
    {
      label: "Subgrupo",
      className: "w-[15%]",
      cell: (row) => (
        <DemoSelect
          label={`Subgrupo de ${row.elementId}`}
          value={row.subgroup}
          disabled={!row.group}
          error={submitted ? validateConcept(row).subgroup : undefined}
          options={[
            { id: "", name: "Sin subgrupo" },
            ...conceptSubgroups(row.group).map(({ id, name }) => ({ id, name: `${id} · ${name}` })),
          ]}
          onChange={(subgroup) => edit(row, { subgroup })}
        />
      ),
    },
    {
      label: "Orden",
      className: "w-[9%]",
      cell: (row) => (
        <Input
          aria-label={`Orden de ${row.elementId}`}
          inputMode="numeric"
          value={row.order}
          error={submitted ? validateConcept(row).order : undefined}
          onChange={(order) => edit(row, { order })}
          classNames={COMPACT_INPUT}
        />
      ),
    },
    {
      label: "Nombre modificado",
      className: "w-[21%]",
      cell: (row) => (
        <Input
          aria-label={`Nombre modificado de ${row.elementId}`}
          value={row.displayName}
          maxLength={120}
          onChange={(displayName) => edit(row, { displayName })}
          classNames={COMPACT_INPUT}
        />
      ),
    },
  ];

  return (
    <>
      <DemoReportEditor
        report={report}
        showReportDetails
        dirty={JSON.stringify(draft) !== JSON.stringify(concepts)}
        onBack={onBack}
        onCommit={save}
      >
        <Section
          title="Conceptos asociados"
          headingLevel={3}
          actions={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSourceKey("");
                setInheritOpen(true);
              }}
            >
              <CopyPlus className="size-4" aria-hidden />
              Heredar asociación
            </Button>
          }
        >
          {draft.length ? (
            <ResponsiveReportTable
              label="Conceptos asociados"
              columns={columns}
              rows={draft}
              getKey={(row) => row.elementId}
            />
          ) : (
            <EmptyState
              icon={<ListTree aria-hidden />}
              title="Este informe no tiene conceptos asociados"
            />
          )}
        </Section>
      </DemoReportEditor>
      <Modal
        open={inheritOpen}
        onOpenChange={setInheritOpen}
        title="Heredar asociación"
        description="Elige el informe de origen. Se conservarán los conceptos que ya están en el destino."
        footer={
          <>
            <Button variant="outline" onClick={() => setInheritOpen(false)}>
              Cancelar
            </Button>
            <Button
              disabled={!inherited.length}
              onClick={() => {
                setDraft((rows) => [
                  ...rows,
                  ...missingConcepts(rows, associations[sourceKey] ?? []),
                ]);
                setInheritOpen(false);
              }}
            >
              Añadir al borrador
            </Button>
          </>
        }
      >
        <DemoSelect
          label="Informe de origen"
          visibleLabel
          value={sourceKey}
          options={[
            { id: "", name: "Seleccionar informe" },
            ...reports
              .filter((source) => reportKey(source) !== key)
              .map((source) => ({ id: reportKey(source), name: reportLabel(source) })),
          ]}
          onChange={setSourceKey}
        />
        <p role="status" className="mt-3 text-sm text-muted-foreground">
          {sourceKey &&
            (inherited.length === 0
              ? "El informe de origen no aporta conceptos nuevos."
              : inherited.length === 1
                ? "Se añadirá 1 concepto al borrador."
                : `Se añadirán ${inherited.length} conceptos al borrador.`)}
        </p>
      </Modal>
    </>
  );
}
