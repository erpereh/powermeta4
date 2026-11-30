import type { Meta4Society } from "@/lib/meta4/societies";

/**
 * Indicador administrativo de `M4RSC_APPUSER`. `active` es `null` cuando la
 * columna no trae valor: la ficha lo muestra como pendiente, nunca como «No».
 * `raw` conserva el valor leído porque algunas columnas son enumerados y no
 * booleanos (`SSOWEB_TYPE`, `ID_VERIFICATION_METHOD`, `LOGON_TYPES_FORBIDDEN`).
 */
export type AppUserIndicator = {
  readonly active: boolean | null;
  readonly raw: string | null;
};

export type AppUserDateRange = {
  readonly start: string | null;
  readonly end: string | null;
};

/** Una cuenta y la persona de la sociedad activa a la que pertenece. */
export type AppUserIdentity = {
  readonly appUserId: string;
  readonly displayName: string | null;
  readonly personId: string;
  readonly personName: string;
};

export type AppUserAlias = {
  readonly name: string;
  readonly domainId: string | null;
  readonly domainName: string | null;
};

export type AppUserRoleRef = {
  readonly id: string;
  readonly name: string | null;
};

/** Ficha de «Usuarios de aplicación», solo lectura. */
export type AppUserAccount = AppUserIdentity & {
  readonly dates: AppUserDateRange;
  readonly userType: string | null;
  readonly defaultRole: AppUserRoleRef | null;
  readonly defaultSociety: string | null;
  readonly email: string | null;
  readonly comment: string | null;
  readonly authenticateByEmail: AppUserIndicator;
  /**
   * Vacío solo cuando la lectura de `M4RSC_USER_ALIAS` devolvió cero filas;
   * `null` cuando esa lectura falló y la ficha debe decir «pendiente».
   */
  readonly aliases: readonly AppUserAlias[] | null;
  readonly password: {
    readonly expires: AppUserIndicator;
    readonly expiryDate: string | null;
    readonly periodDays: string | null;
    readonly noticeDays: string | null;
    readonly twoFactor: AppUserIndicator;
    readonly canChange: AppUserIndicator;
  };
  readonly access: {
    readonly blocked: AppUserIndicator;
    readonly webSso: AppUserIndicator;
    readonly portalPasswordForbidden: AppUserIndicator;
    readonly debuggerEnabled: AppUserIndicator;
    readonly attempts: string | null;
    readonly activated: AppUserIndicator;
  };
  /** Lecturas sin confirmar en el diccionario Meta4, nombradas en la ficha. */
  readonly pending: readonly string[];
};

export type AppUserProfileAccess = {
  readonly society: string;
  readonly societyName: string | null;
  readonly dates: AppUserDateRange;
};

/**
 * Perfil asignado a la cuenta. La vigencia se deriva del mínimo `DT_START` y
 * máximo `DT_END` de sus accesos por sociedad: `M4RSC_APP_USR_ROLE` guarda una
 * fila por perfil y sociedad y no tiene vigencia propia.
 */
export type AppUserProfile = {
  readonly id: string;
  readonly name: string | null;
  readonly categoryId: string | null;
  readonly categoryName: string | null;
  readonly dates: AppUserDateRange;
  readonly societies: readonly AppUserProfileAccess[];
  readonly isDefault: boolean;
};

/** Ficha de «Mantenimiento de usuarios», solo lectura. */
export type UserMaintenanceRecord = AppUserIdentity & {
  readonly blocked: AppUserIndicator;
  readonly dates: AppUserDateRange;
  readonly defaultSociety: string | null;
  readonly defaultProfileId: string | null;
  readonly comment: string | null;
  readonly profiles: readonly AppUserProfile[];
  readonly pending: readonly string[];
};

export type AppUsersListResult = {
  readonly society: Meta4Society;
  readonly users: readonly AppUserIdentity[];
};

/**
 * Lo que recibe el cliente. Una lectura que falla llega como `available: false`
 * con su mensaje: nunca como excepción ni como ficha vacía que parezca real.
 */
export type AppUsersView<Data> =
  | { readonly available: true; readonly data: Data }
  | { readonly available: false; readonly message: string };

export type AppUsersListView = AppUsersView<readonly AppUserIdentity[]>;
export type AppUserAccountView = AppUsersView<AppUserAccount>;
export type UserMaintenanceView = AppUsersView<UserMaintenanceRecord>;
