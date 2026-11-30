import { Input } from "@/components/system";

import type { DateRange } from "./demo-users";

export function DateRangeFields({
  dates,
  context,
  onChange,
  errors,
  optionalEnd = false,
  disabled = false,
}: {
  dates: DateRange;
  context: string;
  onChange: (dates: DateRange) => void;
  errors?: Partial<Record<keyof DateRange, string>>;
  optionalEnd?: boolean;
  disabled?: boolean;
}) {
  return (
    <div className="grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,8.5rem),1fr))] gap-2">
      <Input
        type="date"
        label="Fecha de inicio"
        aria-label={`Fecha de inicio de ${context}`}
        value={dates.start}
        onChange={(start) => onChange({ ...dates, start })}
        error={errors?.start}
        disabled={disabled}
        className="min-w-0"
        classNames={{ label: "text-xs", field: "h-9 rounded-lg", input: "min-w-0 px-2.5" }}
      />
      <Input
        type="date"
        label={optionalEnd ? "Fecha de fin (opcional)" : "Fecha de fin"}
        aria-label={`Fecha de fin de ${context}${optionalEnd ? " (opcional)" : ""}`}
        value={dates.end}
        onChange={(end) => onChange({ ...dates, end })}
        error={errors?.end}
        disabled={disabled}
        className="min-w-0"
        classNames={{ label: "text-xs", field: "h-9 rounded-lg", input: "min-w-0 px-2.5" }}
      />
    </div>
  );
}
