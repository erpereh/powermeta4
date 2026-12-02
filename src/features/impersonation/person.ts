/**
 * Persona que puede simularse. En modo DEBUG son las personas ficticias de
 * `demo-people.ts`; con una sesión Meta4 son matrículas reales de la sociedad
 * activa, siempre revalidadas en servidor antes de activarse.
 */
export type ImpersonationPerson = {
  readonly id: string;
  readonly name: string;
};

/** Identificadores que acepta el servidor: matrículas y claves de Meta4. */
export const isImpersonationPersonId = (value: unknown): value is string =>
  typeof value === "string" && value.trim() !== "" && value.length <= 64;
