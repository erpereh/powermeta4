/**
 * Identidad de una cuenta tal y como la busca y la lista la vista, venga de los
 * datos de ejemplo de DEBUG o de `M4RSC_APPUSER` en la sociedad activa.
 */
export type UserIdentity = {
  readonly personId: string;
  readonly personName: string;
  readonly userId: string;
  readonly displayName: string | null;
};

const normalizeSearch = (text: string): string =>
  text
    .normalize("NFD")
    .replace(/\p{Mark}/gu, "")
    .toLocaleLowerCase("es");

/** Busca por nombre, nombre de usuario, ID de persona o ID de usuario. */
export function matchesUserIdentity(user: UserIdentity, query: string): boolean {
  const fields = normalizeSearch(
    [user.personName, user.displayName ?? "", user.personId, user.userId].join(" "),
  );
  return normalizeSearch(query)
    .trim()
    .split(/\s+/)
    .every((term) => fields.includes(term));
}
