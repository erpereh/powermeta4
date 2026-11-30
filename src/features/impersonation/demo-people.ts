export type DemoPerson = { id: string; name: string };

export const DEMO_OPERATOR: DemoPerson = { id: "DEMO.OPERADOR", name: "Operador de prueba" };

export const DEMO_PEOPLE: readonly DemoPerson[] = [
  { id: "DEMO.PERSONA01", name: "Alba Ríos" },
  { id: "DEMO.PERSONA02", name: "Bruno Vidal" },
  { id: "DEMO.PERSONA03", name: "Clara Soler" },
  { id: "DEMO.PERSONA04", name: "Diego Pardo" },
  { id: "DEMO.PERSONA05", name: "Elena Mora" },
];

export const findDemoPerson = (id: unknown): DemoPerson | undefined =>
  DEMO_PEOPLE.find((person) => person.id === id);
