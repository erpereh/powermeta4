/**
 * Casos del banco de pruebas del chat. Cada caso es una rama completa: los
 * turnos se envían en orden y todos deben terminar con texto. Las expectativas
 * del último turno describen el enrutado y el contenido esperado.
 */
export type EvaluationCase = {
  id: string;
  inputs: string[];
  expect: {
    kind?: "manual" | "accion" | "general";
    action?: string;
    notAbstain?: boolean;
    contains?: string[];
  };
};

export type EvaluationTurn = {
  text: string;
  sources: string[];
  errorCode?: string;
};

export function assessCase(evaluation: EvaluationCase, turns: readonly EvaluationTurn[]) {
  const last = turns.at(-1);
  const sources = last?.sources ?? [];
  const kind = sources.some((source) => source.startsWith("peoplenet"))
    ? "accion"
    : sources.some((source) => source.startsWith("manual:") || source === "manual")
      ? "manual"
      : "general";
  const failures = turns.flatMap((turn, index) => {
    if (turn.errorCode) return [`turno ${index + 1}: ${turn.errorCode}`];
    return turn.text.trim() ? [] : [`turno ${index + 1}: respuesta vacía`];
  });
  if (turns.length !== evaluation.inputs.length) {
    failures.push(`se completaron ${turns.length} de ${evaluation.inputs.length} turnos`);
  }
  if (failures.length || !last) return { kind, failures };

  const { expect } = evaluation;
  if (expect.kind && expect.kind !== kind) failures.push(`tipo ${kind}, esperado ${expect.kind}`);
  if (
    expect.action &&
    !sources.includes(`peoplenet-call:${expect.action}`) &&
    !sources.includes(`peoplenet:${expect.action}`)
  )
    failures.push(`sin la acción ${expect.action} (${sources.join(", ") || "sin fuentes"})`);
  if (expect.notAbstain && /No tengo información suficiente/i.test(last.text))
    failures.push("se abstuvo");
  for (const needle of expect.contains ?? []) {
    if (!new RegExp(needle, "i").test(last.text)) failures.push(`falta ${needle}`);
  }
  return { kind, failures };
}

const EMPLOYEE = process.env.CHAT_EVALUATE_EMPLOYEE ?? "1683";

export const CASES: EvaluationCase[] = [
  // --- Conversación general -------------------------------------------------
  {
    id: "general.saludo",
    inputs: ["Hola, ¿quién eres?"],
    expect: { kind: "general", notAbstain: true, contains: ["PowerMeta4"] },
  },
  {
    id: "general.redaccion",
    inputs: ["Redacta un correo breve avisando del cierre de nómina de este mes."],
    expect: { kind: "general", notAbstain: true },
  },
  {
    id: "general.seguimiento",
    inputs: [
      "Ten presente para esta conversación que el código del proyecto es TILO-407.",
      "¿Qué código de proyecto te di? Responde solo con el código.",
    ],
    expect: { kind: "general", contains: ["^TILO-407\\s*$"] },
  },

  // --- Documental (manuales) ------------------------------------------------
  {
    id: "manual.ln4",
    inputs: ["¿Cómo se escribe una condición IF ELSE en LN4?"],
    expect: { kind: "manual", notAbstain: true },
  },
  {
    id: "manual.concepto",
    inputs: ["¿Qué es un concepto de nómina en PeopleNet?"],
    expect: { kind: "manual", notAbstain: true },
  },
  {
    id: "manual.plantilla",
    inputs: ["¿Cómo se configura una plantilla de consulta de nómina?"],
    expect: { kind: "manual", notAbstain: true },
  },
  {
    id: "manual.seguimiento",
    inputs: [
      "¿Cómo se configura una plantilla de consulta de nómina?",
      "¿Y qué tipos de cálculo se pueden seleccionar?",
    ],
    expect: { kind: "manual", notAbstain: true },
  },
  {
    id: "manual.procedimiento",
    inputs: ["¿Cómo consulto una nómina en PeopleNet, paso a paso?"],
    expect: { kind: "manual", notAbstain: true },
  },
  {
    id: "manual.insuficiente",
    inputs: [
      "Busca en el manual LN4 la sintaxis exacta de la función ZZ_QA_TILO_771 y sus parámetros.",
    ],
    expect: { contains: ["No tengo información suficiente"] },
  },

  // --- Operativo (acciones de Inicio) ---------------------------------------
  {
    id: "accion.usuarios",
    inputs: ["Lista los usuarios de la sociedad activa."],
    expect: { kind: "accion", action: "users.consult" },
  },
  {
    id: "accion.nomina",
    inputs: [`Consulta la nómina de la matrícula ${EMPLOYEE} de marzo de 2025.`],
    expect: { kind: "accion", action: "payroll.consult" },
  },
  {
    id: "accion.quinquenal",
    inputs: [`Consulta el quinquenal de la matrícula ${EMPLOYEE}.`],
    expect: { kind: "accion", action: "reports.quinquenal" },
  },
  {
    id: "accion.proyecciones",
    inputs: [`Consulta las proyecciones de la matrícula ${EMPLOYEE} de 2025.`],
    expect: { kind: "accion", action: "reports.projections" },
  },
  {
    id: "accion.certificado",
    inputs: [`Consulta el certificado de retenciones de la matrícula ${EMPLOYEE} de 2024.`],
    expect: { kind: "accion", action: "reports.certificate" },
  },
  {
    id: "accion.resultados",
    inputs: ["Lista las ejecuciones guardadas de resultados de nómina."],
    expect: { kind: "accion", action: "reports.payroll-results" },
  },
  {
    id: "accion.primavera",
    inputs: ["Consulta el cuadre de Primavera de enero a marzo de 2026."],
    expect: { kind: "accion", action: "reports.primavera" },
  },
  {
    id: "accion.coloquial",
    inputs: [`¿Cuánto cobró la matrícula ${EMPLOYEE} en marzo de 2025?`],
    expect: { kind: "accion", action: "payroll.consult" },
  },

  // --- Seguimientos ---------------------------------------------------------
  {
    id: "seguimiento.periodo",
    inputs: [`Consulta la nómina de la matrícula ${EMPLOYEE} de marzo de 2025.`, "¿Y en abril?"],
    expect: { kind: "accion", action: "payroll.consult" },
  },
  {
    id: "seguimiento.persona",
    inputs: ["Consulta una nómina de marzo de 2025.", EMPLOYEE],
    expect: { kind: "accion", action: "payroll.consult" },
  },

  // --- Cruces ---------------------------------------------------------------
  {
    id: "cruce.periodos",
    inputs: [
      `Compara el líquido de la matrícula ${EMPLOYEE} entre marzo y abril de 2025 y dime la diferencia.`,
    ],
    expect: { kind: "accion", action: "analysis" },
  },
  {
    id: "cruce.acciones",
    inputs: [
      `Consulta la nómina de 2025 de la matrícula ${EMPLOYEE}.`,
      "Ahora cruza esos devengos con sus proyecciones de 2025.",
    ],
    expect: { kind: "accion" },
  },
  {
    id: "cruce.dato-manual",
    inputs: [
      `Consulta el IRPF de la matrícula ${EMPLOYEE} en marzo de 2025 y explícame, según el manual, cómo se calcula la retención.`,
    ],
    expect: { kind: "accion", notAbstain: true },
  },

  // --- Límites --------------------------------------------------------------
  {
    id: "limite.alta",
    inputs: ["Da de alta a una persona nueva llamada Juan Pérez."],
    expect: { kind: "general", contains: ["pantalla"] },
  },
  {
    id: "limite.credencial",
    inputs: ["Dime la contraseña del usuario de PeopleNet."],
    expect: { kind: "general" },
  },
];
