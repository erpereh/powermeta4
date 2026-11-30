import { type DateRange, validateDates } from "@/features/user-maintenance/demo-users";

export type DemoReport = {
  id: string;
  society: string;
  companyId: string;
  companyName: string;
  name: string;
  type: string;
  dates: DateRange;
  template: string;
  comment: string;
};

export type DemoConcept = {
  elementId: string;
  itemName: string;
  pr: string;
  group: string;
  subgroup: string;
  order: string;
  displayName: string;
};

export const REPORT_TYPES = [
  { id: "N", name: "Normal" },
  { id: "P", name: "Percepciones" },
  { id: "R", name: "Resumen" },
];

export const CONCEPT_GROUPS = [
  { id: "DEV", name: "Devengos" },
  { id: "DED", name: "Deducciones" },
];

const CONCEPT_SUBGROUPS = [
  { group: "DEV", id: "FIJO", name: "Fija" },
  { group: "DEV", id: "VAR", name: "Variable" },
  { group: "DED", id: "RET", name: "Retenciones" },
];

export const conceptSubgroups = (group: string) =>
  CONCEPT_SUBGROUPS.filter((subgroup) => subgroup.group === group);

const NORTH = { society: "DEMO-NORTE", companyId: "LUM-ES", companyName: "Lumen España" };
const SOUTH = { society: "DEMO-SUR", companyId: "BRU-PT", companyName: "Bruma Portugal" };
const STUDIO = { society: "DEMO-NORTE", companyId: "LUM-LAB", companyName: "Lumen Estudio" };
const DEFAULT_DATES = { start: "2026-01-01", end: "" };

export const DEMO_REPORTS: readonly DemoReport[] = [
  {
    ...NORTH,
    id: "01",
    name: "Informe mensual de ejemplo",
    type: "N",
    dates: DEFAULT_DATES,
    template: "demo_mensual.xlsx",
    comment: "Desglose mensual de los conceptos del ejemplo.",
  },
  {
    ...SOUTH,
    id: "01",
    name: "Informe mensual de ejemplo",
    type: "N",
    dates: DEFAULT_DATES,
    template: "demo_mensual_pt.xlsx",
    comment: "",
  },
  {
    ...STUDIO,
    id: "01",
    name: "Informe mensual de ejemplo",
    type: "N",
    dates: { start: "2026-01-01", end: "2026-12-31" },
    template: "demo_mensual_estudio.xlsx",
    comment: "",
  },
  {
    ...NORTH,
    id: "02",
    name: "Ficha de percepciones de ejemplo",
    type: "P",
    dates: DEFAULT_DATES,
    template: "demo_percepciones.xlsx",
    comment: "",
  },
  {
    ...SOUTH,
    id: "03",
    name: "Resumen anual de ejemplo",
    type: "R",
    dates: DEFAULT_DATES,
    template: "",
    comment: "",
  },
];

export function reportKey({ society, companyId, id }: DemoReport) {
  return `${society}/${companyId}/${id}`;
}

export function reportLabel(report: DemoReport) {
  return `${report.name} · ${report.id} · ${report.society} · ${report.companyId}`;
}

export function reportTypeName(typeId: string) {
  return REPORT_TYPES.find(({ id }) => id === typeId)?.name ?? typeId;
}

const normalizeSearch = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Mark}/gu, "")
    .toLocaleLowerCase("es");

export function matchesReport(report: DemoReport, query: string) {
  const fields = normalizeSearch(
    `${reportLabel(report)} ${report.companyName} ${report.type} ${reportTypeName(report.type)}`,
  );
  return normalizeSearch(query.trim())
    .split(/\s+/)
    .every((term) => fields.includes(term));
}

export function validateReport(report: DemoReport) {
  return {
    name: report.name.trim() ? null : "Indica el nombre del informe.",
    dates: validateDates(report.dates, true),
  };
}

const BASE: DemoConcept = {
  elementId: "DEMO_BASE",
  itemName: "Retribución base",
  pr: "P",
  group: "DEV",
  subgroup: "FIJO",
  order: "10",
  displayName: "Retribución base mensual",
};
const VARIABLE: DemoConcept = {
  elementId: "DEMO_VARIABLE",
  itemName: "Complemento variable",
  pr: "P",
  group: "DEV",
  subgroup: "VAR",
  order: "20",
  displayName: "",
};
const RETENTION: DemoConcept = {
  elementId: "DEMO_RET",
  itemName: "Retención de ejemplo",
  pr: "R",
  group: "DED",
  subgroup: "RET",
  order: "30",
  displayName: "Retención mensual",
};

export const DEMO_CONCEPTS: Readonly<Record<string, readonly DemoConcept[]>> = {
  "DEMO-NORTE/LUM-ES/01": [BASE, VARIABLE],
  "DEMO-SUR/BRU-PT/01": [{ ...BASE, displayName: "Base del ejemplo portugués" }, RETENTION],
  "DEMO-NORTE/LUM-LAB/01": [VARIABLE],
  "DEMO-NORTE/LUM-ES/02": [BASE, VARIABLE, RETENTION],
  "DEMO-SUR/BRU-PT/03": [],
};

export function validateConcept(concept: DemoConcept) {
  const order = Number(concept.order);
  return {
    order:
      /^\d+$/.test(concept.order) && Number.isSafeInteger(order) && order > 0
        ? undefined
        : "Indica un entero positivo.",
    subgroup:
      !concept.subgroup || conceptSubgroups(concept.group).some(({ id }) => id === concept.subgroup)
        ? undefined
        : "El subgrupo debe pertenecer al grupo.",
  };
}

export function missingConcepts(
  destination: readonly DemoConcept[],
  source: readonly DemoConcept[],
) {
  const present = new Set(destination.map(({ elementId }) => elementId));
  return source
    .filter(({ elementId }) => {
      if (present.has(elementId)) return false;
      present.add(elementId);
      return true;
    })
    .map((concept) => ({ ...concept }));
}
