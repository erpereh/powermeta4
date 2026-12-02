import { expect, it } from "vitest";

import {
  DEMO_CONCEPTS,
  DEMO_REPORTS,
  matchesReport,
  missingConcepts,
  reportKey,
  validateConcept,
  validateReport,
} from "./demo-reports";

it("searches across the report identity, company name and report type", () => {
  expect(
    DEMO_REPORTS.filter((report) => matchesReport(report, "01 espana norte N Normal")).map(
      reportKey,
    ),
  ).toEqual(["DEMO-NORTE/LUM-ES/01"]);
  expect(new Set(DEMO_REPORTS.map(reportKey)).size).toBe(DEMO_REPORTS.length);
});

it("rejects an empty report name, impossible dates and an inverted range", () => {
  const report = DEMO_REPORTS[0];
  expect(validateReport({ ...report, name: " " }).name).toBeTruthy();
  expect(validateReport({ ...report, dates: { start: "2026-02-29", end: "" } }).dates).toMatch(
    /inicio/,
  );
  expect(
    validateReport({ ...report, dates: { ...report.dates, end: "2025-12-31" } }).dates,
  ).toMatch(/posterior/);
  expect(validateReport(report)).toEqual({ name: null, dates: null });
});

it("validates order and subgroups and inherits missing element IDs only", () => {
  const destination = DEMO_CONCEPTS["DEMO-NORTE/LUM-ES/01"];
  const [repeat, newConcept] = DEMO_CONCEPTS["DEMO-SUR/BRU-PT/01"];

  expect(validateConcept({ ...repeat, order: "2.5", subgroup: "RET" })).toEqual({
    order: "Indica un entero positivo.",
    subgroup: "El subgrupo debe pertenecer al grupo.",
  });
  expect(missingConcepts(destination, [repeat, newConcept, newConcept])).toEqual([newConcept]);
  expect(missingConcepts(destination, [newConcept])[0]).not.toBe(newConcept);
  expect(missingConcepts([...destination, newConcept], [repeat, newConcept])).toEqual([]);
});
