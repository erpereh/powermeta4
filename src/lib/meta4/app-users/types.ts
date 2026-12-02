import type { Meta4Society } from "@/lib/meta4/societies";

import type {
  ImpersonationDebugOperation,
  ImpersonationIdentityOperation,
  ImpersonationTargetOperation,
} from "./impersonation";

/**
 * Indicador booleano de `M4RSC_APPUSER`. Son las columnas que el diccionario
 * tipa como booleanas (`BOOL_STRING`, `CHK_F_BOOL`, `T_BOOL_0_1_NO_DEF`).
 * `active` es `null` cuando la columna no trae valor: la ficha lo muestra como
 * pendiente, nunca como «No». `raw` conserva el valor leído.
 *
 * Las columnas que Meta4 tipa como número (`SSOWEB_TYPE`,
 * `ID_VERIFICATION_METHOD`, `ID_ROL_TYPE`) o como enumerado
 * (`LOGON_TYPES_FORBIDDEN`, tipo `LOGON_TYPES` con valores `0|1|2`) no son
 * indicadores: viajan como código y la ficha muestra el código.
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
  /** `M4RSC_APPROLE.ID_PROFILE`: el perfil de seguridad del rol. */
  readonly profileId: string | null;
};

/** Sociedad con su nombre en Meta4 (`M4RCH_ORGANIZATION`). */
export type AppUserSocietyRef = {
  readonly id: string;
  readonly name: string | null;
};

/** Una conexión registrada en la cuenta: la última y la que está en curso. */
export type AppUserConnection = {
  readonly at: string | null;
  readonly rsm: string | null;
  readonly roleId: string | null;
  readonly attempts: string | null;
  readonly success: AppUserIndicator;
};

/** Tipo de conexión prohibido a la cuenta (`M4RSC_LOGON_TYPE_FORBIDDEN`). */
export type AppUserLogonForbidden = {
  readonly logonType: string | null;
  readonly clientTypeGroup: string | null;
};

/**
 * `null` cuando la lectura falló y la ficha debe decir «pendiente»; una lista
 * vacía cuando PeopleNet devolvió cero filas.
 */
export type AppUserRows<Row> = readonly Row[] | null;

/** Ficha de «Usuarios de aplicación», solo lectura. */
export type AppUserAccount = AppUserIdentity & {
  readonly dates: AppUserDateRange;
  readonly userType: string | null;
  readonly userTypeName: string | null;
  readonly defaultRole: AppUserRoleRef | null;
  readonly society: AppUserSocietyRef | null;
  readonly defaultSociety: AppUserSocietyRef | null;
  readonly email: string | null;
  readonly comment: string | null;
  readonly authenticateByEmail: AppUserIndicator;
  readonly genericUser: AppUserIndicator;
  readonly roleTypeCode: string | null;
  readonly hrInsightsLevel: string | null;
  readonly aliases: AppUserRows<AppUserAlias>;
  readonly password: {
    readonly expires: AppUserIndicator;
    readonly expiryDate: string | null;
    readonly changedAt: string | null;
    readonly periodDays: string | null;
    readonly noticeDays: string | null;
    readonly canChange: AppUserIndicator;
    readonly verificationMethodCode: string | null;
  };
  readonly access: {
    /** Derivado como en Meta4: bloqueo del administrador o por intentos. */
    readonly blocked: AppUserIndicator;
    readonly blockedByAttempts: AppUserIndicator;
    /** La casilla real: una fila en `M4RSC_LOGON_TYPE_FORBIDDEN`. */
    readonly portalLoginForbidden: AppUserIndicator;
    readonly activated: AppUserIndicator;
    readonly debuggerEnabled: AppUserIndicator;
    readonly attempts: string | null;
    readonly webAttempts: string | null;
    readonly maxSessions: string | null;
    readonly inactivityReset: string | null;
    readonly webSsoTypeCode: string | null;
    readonly logonTypesForbiddenCode: string | null;
    /** Los tipos de conexión prohibidos que guarda la tabla de detalle. */
    readonly logonForbidden: AppUserRows<AppUserLogonForbidden>;
  };
  readonly connections: {
    readonly last: AppUserConnection;
    readonly current: AppUserConnection;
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
  readonly profileId: string | null;
  readonly categoryId: string | null;
  readonly categoryName: string | null;
  readonly dates: AppUserDateRange;
  readonly societies: readonly AppUserProfileAccess[];
  readonly isDefault: boolean;
};

/** Ficha de «Mantenimiento de usuarios», solo lectura. */
export type UserMaintenanceRecord = AppUserIdentity & {
  /** Derivado como en Meta4: bloqueo del administrador o por intentos. */
  readonly blocked: AppUserIndicator;
  readonly blockedByAttempts: AppUserIndicator;
  readonly dates: AppUserDateRange;
  readonly userType: string | null;
  readonly userTypeName: string | null;
  readonly society: AppUserSocietyRef | null;
  readonly defaultSociety: AppUserSocietyRef | null;
  readonly defaultRole: AppUserRoleRef | null;
  readonly comment: string | null;
  readonly maxSessions: string | null;
  readonly inactivityReset: string | null;
  readonly roleTypeCode: string | null;
  readonly profiles: readonly AppUserProfile[];
  readonly aliases: AppUserRows<AppUserAlias>;
  readonly logonForbidden: AppUserRows<AppUserLogonForbidden>;
  readonly pending: readonly string[];
};

export type AppUsersListResult = {
  readonly society: Meta4Society;
  readonly users: readonly AppUserIdentity[];
};

/** Un usuario que PeopleNet autoriza a suplantar a la cuenta conectada. */
export type ImpersonationTarget = {
  readonly appUserId: string;
  readonly displayName: string | null;
  readonly personId: string | null;
  readonly personName: string | null;
  /** Cierto cuando la persona asociada tiene ficha en la sociedad activa. */
  readonly inActiveSociety: boolean;
};

/**
 * Lo que PeopleNet guarda sobre la suplantación de la cuenta conectada: los
 * usuarios autorizados, sus usuarios de depuración y la identidad en curso con
 * su motivo.
 */
export type ImpersonationAuthorization = {
  readonly society: Meta4Society;
  readonly appUserId: string;
  readonly targets: readonly ImpersonationTarget[];
  readonly debugUsers: readonly string[];
  readonly current: readonly {
    readonly debugUser: string | null;
    readonly impersonatedUser: string | null;
    readonly reason: string | null;
  }[];
};

/**
 * Lo que recibe el cliente. Una lectura que falla llega como `available: false`
 * con su mensaje: nunca como excepción ni como ficha vacía que parezca real.
 */
export type AppUsersView<Data> =
  | { readonly available: true; readonly data: Data }
  | { readonly available: false; readonly message: string };

/** Una entrada de catálogo que el formulario ofrece en un desplegable. */
export type AppUserCatalogEntry = {
  readonly id: string;
  readonly name: string | null;
};

/** Catálogos de Meta4 que necesita el formulario de la cuenta. */
export type AppUserCatalogs = {
  readonly userTypes: readonly AppUserCatalogEntry[];
  readonly appRoles: readonly AppUserCatalogEntry[];
  readonly societies: readonly AppUserCatalogEntry[];
};

/** La ficha editable: la cuenta, sus catálogos y el modo de grabación. */
export type AppUserEditor = {
  readonly account: AppUserAccount;
  readonly catalogs: AppUserCatalogs;
  readonly mode: "ensayo" | "directo";
  /** Valor actual de cada columna editable, tal como lo envía el formulario. */
  readonly values: Readonly<Record<string, string>>;
};

export type AppUserEditorView = AppUsersView<AppUserEditor>;

/** Un cambio concreto de la ficha, antes y después. */
export type AppUserChange = {
  readonly column: string;
  readonly label: string;
  readonly from: string | null;
  readonly to: string | null;
};

export type AppUserWriteReport = {
  readonly changes: readonly AppUserChange[];
  /** Filas que afectó el `UPDATE`: tiene que ser exactamente una. */
  readonly affected: number;
  readonly committed: boolean;
  readonly statement: string;
};

/**
 * Resultado de ensayar o grabar. Un fallo de validación vuelve con el mensaje
 * de cada columna; la cuenta vuelve releída cuando la grabación se confirmó.
 */
export type AppUserWriteResult =
  | {
      readonly ok: true;
      readonly report: AppUserWriteReport;
      readonly account: AppUserAccount;
      readonly mode: "ensayo" | "directo";
    }
  | {
      readonly ok: false;
      readonly message: string;
      readonly errors?: readonly { readonly column: string; readonly message: string }[];
    };

/** Catálogo de dominios para los alias (`M4RSC_DOMAINS`). */
export type UserMaintenanceCatalogs = AppUserCatalogs & {
  readonly domains: readonly AppUserCatalogEntry[];
};

/** Un acceso por sociedad tal como lo edita el formulario. */
export type UserMaintenanceAccessValue = {
  readonly appRole: string;
  readonly society: string;
  readonly start: string;
  readonly end: string;
};

export type UserMaintenanceAliasValue = {
  readonly domain: string;
  readonly alias: string;
};

/** La ficha editable de «Mantenimiento de usuarios». */
export type UserMaintenanceEditor = {
  readonly record: UserMaintenanceRecord;
  readonly catalogs: UserMaintenanceCatalogs;
  readonly mode: "ensayo" | "directo";
  readonly values: Readonly<Record<string, string>>;
  readonly accesses: readonly UserMaintenanceAccessValue[];
  /** `null` cuando la lectura de alias falló: entonces no se pueden editar. */
  readonly aliases: readonly UserMaintenanceAliasValue[] | null;
};

export type UserMaintenanceEditorView = AppUsersView<UserMaintenanceEditor>;

/** Lo que hizo el ensayo o la grabación de la pantalla completa. */
export type UserMaintenanceReport = {
  readonly account: readonly AppUserChange[];
  readonly accesses: readonly {
    readonly kind: "insert" | "update" | "delete";
    readonly appRole: string;
    readonly society: string;
  }[];
  readonly aliases: readonly {
    readonly kind: "insert" | "update" | "delete";
    readonly domain: string;
  }[];
  readonly statements: readonly string[];
  readonly committed: boolean;
};

export type UserMaintenanceWriteResult =
  | {
      readonly ok: true;
      readonly report: UserMaintenanceReport;
      readonly editor: UserMaintenanceEditor;
    }
  | {
      readonly ok: false;
      readonly message: string;
      readonly errors?: readonly { readonly column: string; readonly message: string }[];
      readonly issues?: readonly string[];
    };

/** La ficha editable de «Impersonarse». */
export type ImpersonationEditor = {
  readonly authorization: ImpersonationAuthorization;
  /** Cuentas de la sociedad activa: lo único a lo que pueden apuntar las filas. */
  readonly accounts: readonly AppUserIdentity[];
  readonly mode: "ensayo" | "directo";
};

export type ImpersonationEditorView = AppUsersView<ImpersonationEditor>;

/** Lo que el formulario envía: usuarios autorizados, depuración e identidad. */
export type ImpersonationSubmissionInput = {
  readonly targets: readonly string[];
  readonly debugUser: string;
  readonly identities: readonly {
    readonly debugUser: string;
    readonly impersonatedUser: string;
    readonly reason: string | null;
  }[];
};

/** Lo que hizo el ensayo o la grabación de las tres tablas. */
export type ImpersonationWriteReport = {
  readonly targets: readonly ImpersonationTargetOperation[];
  readonly debugUser: readonly ImpersonationDebugOperation[];
  readonly identities: readonly ImpersonationIdentityOperation[];
  readonly statements: readonly string[];
  readonly committed: boolean;
};

export type ImpersonationWriteResult =
  | {
      readonly ok: true;
      readonly report: ImpersonationWriteReport;
      readonly editor: ImpersonationEditor;
    }
  | {
      readonly ok: false;
      readonly message: string;
      readonly issues?: readonly string[];
    };

export type AppUsersListView = AppUsersView<readonly AppUserIdentity[]>;
export type AppUserAccountView = AppUsersView<AppUserAccount>;
export type UserMaintenanceView = AppUsersView<UserMaintenanceRecord>;
export type ImpersonationAuthorizationView = AppUsersView<ImpersonationAuthorization>;
