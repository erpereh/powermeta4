import { describe, expect, it } from "vitest";

import { assessCase, type EvaluationCase } from "../../../scripts/chat/cases";

describe("chat:evaluate", () => {
  const evaluation: EvaluationCase = {
    id: "general.seguimiento",
    inputs: ["Di hola", "Di adiós"],
    expect: { kind: "general", contains: ["adiós"] },
  };
  const first = { text: "Hola", sources: [] };
  const last = { text: "Adiós", sources: [] };

  it("fails an earlier provider error even when the last answer matches", () => {
    const result = assessCase(evaluation, [
      { ...first, errorCode: "CHAT_SERVICE_UNAVAILABLE" },
      last,
    ]);

    expect(result.failures).toEqual(["turno 1: CHAT_SERVICE_UNAVAILABLE"]);
  });

  it("fails a blank or missing response", () => {
    expect(assessCase(evaluation, [first, { ...last, text: "  " }]).failures).toEqual([
      "turno 2: respuesta vacía",
    ]);
    expect(assessCase(evaluation, [first]).failures).toEqual(["se completaron 1 de 2 turnos"]);
  });

  it("passes complete turns with the requested action and final content", () => {
    expect(
      assessCase(
        { ...evaluation, expect: { kind: "accion", action: "analysis", contains: ["adiós"] } },
        [first, { ...last, sources: ["peoplenet-call:analysis", "manual:p14"] }],
      ),
    ).toEqual({ kind: "accion", failures: [] });
  });
});
