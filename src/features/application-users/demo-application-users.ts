import {
  DEMO_USERS,
  isCalendarDate,
  validateDates,
  type DateRange,
  type DemoUserIdentity,
} from "@/features/user-maintenance/demo-users";

export const USER_TYPES = [
  { id: "DEMO-PERSONA", name: "Persona" },
  { id: "DEMO-COLABORACION", name: "Colaboración" },
];

export const DEFAULT_ROLES = [
  { id: "DEMO-SSE", name: "Empleado" },
  { id: "DEMO-SSM", name: "Responsable" },
  { id: "DEMO-RRHH", name: "Recursos humanos" },
  { id: "DEMO-ADMIN", name: "Administración" },
];

export const DOMAINS = [
  { id: "DEMO-INTERNO", name: "Directorio interno" },
  { id: "DEMO-EXTERNO", name: "Directorio de colaboración" },
];

export const EMPTY_ALIAS = { name: "", domainId: "" };

const EMPTY_EXPIRY = { date: "", periodDays: "", noticeDays: "" };

export type DemoApplicationUser = DemoUserIdentity & {
  email: string;
  dates: DateRange;
  userType: string;
  defaultRole: string;
  defaultSociety: string;
  authenticateByEmail: boolean;
  comment: string;
  alias: typeof EMPTY_ALIAS | null;
  passwordExpires: boolean;
  expiry: typeof EMPTY_EXPIRY;
  twoFactor: boolean;
  canChangePassword: boolean;
  blocked: boolean;
  webSso: boolean;
  preventPortalPassword: boolean;
  debuggerEnabled: boolean;
  attempts: string;
  activated: boolean;
};

export const DEMO_APPLICATION_USERS: readonly DemoApplicationUser[] = DEMO_USERS.map(
  (
    { personId, personName, userId, displayName, dates, defaultSociety, defaultProfile, blocked },
    index,
  ) => ({
    personId,
    personName,
    userId,
    displayName,
    dates,
    defaultSociety,
    email: `${userId.toLowerCase()}@example.test`,
    userType: "DEMO-PERSONA",
    defaultRole: `DEMO-${defaultProfile?.toUpperCase() ?? "SSE"}`,
    authenticateByEmail: false,
    comment: "",
    alias: index === 1 ? { name: "irobles", domainId: "DEMO-INTERNO" } : null,
    passwordExpires: index === 1,
    expiry: index === 1 ? { date: "2030-01-01", periodDays: "90", noticeDays: "15" } : EMPTY_EXPIRY,
    twoFactor: false,
    canChangePassword: true,
    blocked,
    webSso: false,
    preventPortalPassword: false,
    debuggerEnabled: false,
    attempts: "0",
    activated: index !== 3,
  }),
);

type ValidatedField =
  | keyof DateRange
  | "displayName"
  | "aliasName"
  | "domainId"
  | "expiryDate"
  | "periodDays"
  | "noticeDays"
  | "attempts";

export type ApplicationUserErrors = Partial<Record<ValidatedField, string>>;

function isWholeNumber(value: string): boolean {
  return /^\d+$/.test(value) && Number.isSafeInteger(Number(value));
}

export function validateApplicationUser(user: DemoApplicationUser): ApplicationUserErrors {
  const errors: ApplicationUserErrors = {};
  if (!user.displayName.trim())
    errors.displayName = "Introduce un nombre de usuario de aplicación.";

  const dateError = validateDates(user.dates, true);
  if (dateError) errors[isCalendarDate(user.dates.start) ? "end" : "start"] = dateError;

  if (user.alias) {
    if (!user.alias.name.trim()) errors.aliasName = "Introduce un alias.";
    if (!DOMAINS.some(({ id }) => id === user.alias?.domainId)) {
      errors.domainId = "Selecciona un dominio.";
    }
  }

  if (user.passwordExpires) {
    const { date, periodDays, noticeDays } = user.expiry;
    if (!isCalendarDate(date)) errors.expiryDate = "Introduce una fecha de expiración válida.";
    if (!isWholeNumber(periodDays) || Number(periodDays) === 0) {
      errors.periodDays = "Introduce un número entero mayor que cero.";
    }
    if (!isWholeNumber(noticeDays)) {
      errors.noticeDays = "Introduce un número entero igual o mayor que cero.";
    } else if (!errors.periodDays && Number(noticeDays) > Number(periodDays)) {
      errors.noticeDays = "Los días de aviso no pueden superar el periodo de vencimiento.";
    }
  }

  if (!isWholeNumber(user.attempts)) {
    errors.attempts = "Introduce un número entero igual o mayor que cero.";
  }
  return errors;
}

export function normalizeApplicationUser(user: DemoApplicationUser): DemoApplicationUser {
  return {
    ...user,
    displayName: user.displayName.trim(),
    alias: user.alias ? { ...user.alias, name: user.alias.name.trim() } : null,
    expiry: user.passwordExpires ? user.expiry : EMPTY_EXPIRY,
  };
}
