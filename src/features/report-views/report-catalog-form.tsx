import { useState } from "react";

import { Input, Section, Surface, Textarea } from "@/components/system";
import { DateRangeFields } from "@/features/user-maintenance/date-range-fields";
import { isCalendarDate } from "@/features/user-maintenance/demo-users";

import { REPORT_TYPES, validateReport, type DemoReport } from "./demo-reports";
import { DemoReportEditor, DemoSelect } from "./report-view-controls";

const TYPE_OPTIONS = REPORT_TYPES.map(({ id, name }) => ({ id, name: `${id} · ${name}` }));

export function ReportCatalogForm({
  report,
  onSave,
  onBack,
}: {
  report: DemoReport;
  onSave: (report: DemoReport) => void;
  onBack: () => void;
}) {
  const [draft, setDraft] = useState(report);
  const [submitted, setSubmitted] = useState(false);
  const errors = submitted ? validateReport(draft) : null;
  const dateErrors = errors?.dates
    ? { [isCalendarDate(draft.dates.start) ? "end" : "start"]: errors.dates }
    : undefined;

  function setField<Field extends keyof DemoReport>(field: Field, value: DemoReport[Field]) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  function save() {
    const issues = validateReport(draft);
    if (issues.name || issues.dates) {
      setSubmitted(true);
      return false;
    }
    const saved = {
      ...draft,
      name: draft.name.trim(),
      template: draft.template.trim(),
      comment: draft.comment.trim(),
    };
    onSave(saved);
    setDraft(saved);
    setSubmitted(false);
    return true;
  }

  return (
    <DemoReportEditor
      report={report}
      dirty={JSON.stringify(draft) !== JSON.stringify(report)}
      onBack={onBack}
      onCommit={save}
    >
      <Section title="Datos del informe" headingLevel={3}>
        <Surface>
          <div className="grid min-w-0 gap-4 md:grid-cols-2">
            <Input
              label="Nombre del informe"
              value={draft.name}
              onChange={(value) => setField("name", value)}
              error={errors?.name ?? undefined}
              maxLength={120}
              classNames={{ field: "rounded-xl" }}
            />
            <DemoSelect
              label="Tipo de informe"
              visibleLabel
              options={TYPE_OPTIONS}
              value={draft.type}
              onChange={(value) => setField("type", value)}
            />
            <DateRangeFields
              context="vigencia"
              optionalEnd
              dates={draft.dates}
              errors={dateErrors}
              onChange={(value) => setField("dates", value)}
            />
            <Input
              label="Plantilla"
              value={draft.template}
              onChange={(value) => setField("template", value)}
              maxLength={120}
              classNames={{ field: "rounded-xl" }}
            />
            <Textarea
              label="Comentario"
              value={draft.comment}
              onChange={(event) => setField("comment", event.target.value)}
              maxLength={1000}
              className="md:col-span-2"
            />
          </div>
        </Surface>
      </Section>
    </DemoReportEditor>
  );
}
