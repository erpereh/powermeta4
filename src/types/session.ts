import type { Meta4Society } from "@/lib/meta4/societies";

export type AuthMode = "meta4" | "debug";

export type Meta4SocietyCode = Meta4Society;

export type AuthContext = {
  mode: AuthMode;
  username: string;
  canUseMeta4: boolean;
  societyCode: Meta4SocietyCode | null;
  availableSocieties: Meta4SocietyCode[];
  /**
   * La sesión trabaja contra el espejo local de PeopleNet del modo DEBUG. La
   * interfaz lo muestra: los datos son locales e inventados. Ausente equivale
   * a `false`, para no obligar a declararlo en cada sesión Meta4 real.
   */
  offline?: boolean;
};

export type AuthView = {
  mode: AuthMode;
  username: string;
  canUseMeta4: boolean;
  societyCode: Meta4SocietyCode | null;
  availableSocieties: Meta4SocietyCode[];
  /** Datos locales del modo DEBUG en lugar de PeopleNet. */
  offline?: boolean;
};
