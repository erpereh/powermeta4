import type { AuthContext, AuthView } from "@/types/session";

/**
 * Sesión local del usuario DEBUG, con espejo de PeopleNet o sin él. Las
 * pantallas de muestra (`debugOnly`) y las vistas de informes solo existen en
 * esa sesión: con el espejo activo la sesión se presenta como Meta4, así que la
 * comprobación tiene que mirar también el indicador de datos locales.
 */
export const isDebugSession = (auth: AuthView | AuthContext | null | undefined): boolean =>
  auth?.mode === "debug" || auth?.offline === true;
