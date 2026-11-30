export const PORTAL_PROFILES = [
  { id: "SSE", label: "Solo empleado" },
  { id: "SSM", label: "Manager y empleado" },
] as const;

export const PROFESSIONAL_PROFILES = [
  { id: "rrhh", label: "Gestión de personal", category: "Profesional de RRHH" },
  { id: "nomina", label: "Consulta de nómina", category: "Profesional de RRHH" },
  { id: "admin", label: "Administración de usuarios", category: "Administrador" },
] as const;

export const DEMO_SOCIETIES = [
  { id: "DEMO-N", name: "Sociedad Norte" },
  { id: "DEMO-C", name: "Sociedad Centro" },
  { id: "DEMO-S", name: "Sociedad Sur" },
] as const;

export type DemoPortalProfile = (typeof PORTAL_PROFILES)[number];
export type DemoProfessionalProfile = (typeof PROFESSIONAL_PROFILES)[number];
export type DemoProfileId = DemoPortalProfile["id"] | DemoProfessionalProfile["id"];
export type DemoSocietyId = (typeof DEMO_SOCIETIES)[number]["id"];
export type DateRange = { readonly start: string; readonly end: string };
export type SocietyAccess = Readonly<Partial<Record<DemoSocietyId, DateRange>>>;

export type DemoAssignment = {
  readonly dates: DateRange;
  readonly comment: string;
  readonly societies: SocietyAccess;
};

export type DemoAssignments = Readonly<Partial<Record<DemoProfileId, DemoAssignment>>>;

export type DemoUser = {
  readonly personId: string;
  readonly personName: string;
  readonly userId: string;
  readonly displayName: string;
  readonly blocked: boolean;
  readonly dates: DateRange;
  readonly defaultSociety: DemoSocietyId | "";
  readonly defaultProfile: DemoProfileId | null;
  readonly profiles: DemoAssignments;
};

export type DemoUserIdentity = Pick<DemoUser, "personId" | "personName" | "userId" | "displayName">;

export const EXAMPLE_RANGE: DateRange = { start: "2024-01-01", end: "2030-12-31" };

export const EMPTY_ASSIGNMENT: DemoAssignment = {
  dates: EXAMPLE_RANGE,
  comment: "",
  societies: {},
};

export const DEMO_USERS: readonly DemoUser[] = [
  {
    personId: "DEMO-101",
    personName: "Álex Olmedo",
    userId: "DEMO.AOLMEDO",
    displayName: "Álex Olmedo",
    blocked: false,
    dates: { start: "2024-01-01", end: "" },
    defaultSociety: "DEMO-N",
    defaultProfile: "SSE",
    profiles: { SSE: { ...EMPTY_ASSIGNMENT, societies: { "DEMO-N": EXAMPLE_RANGE } } },
  },
  {
    personId: "DEMO-102",
    personName: "Inés Robles",
    userId: "DEMO.IROBLES",
    displayName: "Inés Robles",
    blocked: true,
    dates: { start: "2024-01-01", end: "" },
    defaultSociety: "DEMO-C",
    defaultProfile: "SSM",
    profiles: { SSM: { ...EMPTY_ASSIGNMENT, societies: { "DEMO-C": EXAMPLE_RANGE } } },
  },
  {
    personId: "DEMO-103",
    personName: "Lina Torres",
    userId: "DEMO.LTORRES",
    displayName: "Lina Torres",
    blocked: false,
    dates: { start: "2025-01-01", end: "" },
    defaultSociety: "DEMO-S",
    defaultProfile: "rrhh",
    profiles: { rrhh: { ...EMPTY_ASSIGNMENT, societies: { "DEMO-S": EXAMPLE_RANGE } } },
  },
  {
    personId: "DEMO-104",
    personName: "Mateo Prado",
    userId: "DEMO.MPRADO",
    displayName: "Mateo Prado",
    blocked: false,
    dates: { start: "2025-01-01", end: "" },
    defaultSociety: "DEMO-C",
    defaultProfile: "admin",
    profiles: {
      SSM: { ...EMPTY_ASSIGNMENT, societies: { "DEMO-C": EXAMPLE_RANGE } },
      admin: {
        ...EMPTY_ASSIGNMENT,
        societies: { "DEMO-C": EXAMPLE_RANGE, "DEMO-S": EXAMPLE_RANGE },
      },
    },
  },
];

function normalizeSearch(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{Mark}/gu, "")
    .toLocaleLowerCase("es");
}

export function matchesDemoUser(user: DemoUserIdentity, query: string): boolean {
  const fields = normalizeSearch(
    [user.personName, user.displayName, user.personId, user.userId].join(" "),
  );
  return normalizeSearch(query)
    .trim()
    .split(/\s+/)
    .every((term) => fields.includes(term));
}

function withProfiles(user: DemoUser, profiles: DemoAssignments): DemoUser {
  return {
    ...user,
    profiles,
    defaultProfile:
      user.defaultProfile && profiles[user.defaultProfile] ? user.defaultProfile : null,
  };
}

export function updatePortalProfile(
  user: DemoUser,
  id: DemoPortalProfile["id"],
  active: boolean,
): DemoUser {
  const profiles = { ...user.profiles };
  if (active) {
    profiles[id] ??= EMPTY_ASSIGNMENT;
  } else {
    delete profiles[id];
  }
  return withProfiles(user, profiles);
}

export function updateProfessionalProfiles(
  user: DemoUser,
  selected: ReadonlySet<DemoProfessionalProfile["id"]>,
): DemoUser {
  const profiles = { ...user.profiles };
  for (const { id } of PROFESSIONAL_PROFILES) {
    if (selected.has(id)) {
      profiles[id] ??= EMPTY_ASSIGNMENT;
    } else {
      delete profiles[id];
    }
  }
  return withProfiles(user, profiles);
}

export function updateAssignment(
  user: DemoUser,
  id: DemoProfileId,
  changes: Partial<DemoAssignment>,
): DemoUser {
  const assignment = user.profiles[id];
  if (!assignment) return user;
  return { ...user, profiles: { ...user.profiles, [id]: { ...assignment, ...changes } } };
}

export function isCalendarDate(day: string): boolean {
  if (!/^(?!0000)\d{4}-\d{2}-\d{2}$/.test(day)) return false;
  const date = new Date(`${day}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === day;
}

export function validateDates(dates: DateRange, optionalEnd = false): string | null {
  if (!isCalendarDate(dates.start)) return "Introduce una fecha de inicio válida.";
  if (optionalEnd && !dates.end) return null;
  if (!isCalendarDate(dates.end)) return "Introduce una fecha de fin válida.";
  return dates.end < dates.start ? "La fecha de fin debe ser igual o posterior al inicio." : null;
}

type UserIssue = { area: "account" | "profiles"; message: string };

export function validateDemoUser(user: DemoUser): UserIssue | null {
  if (!user.displayName.trim()) {
    return { area: "account", message: "Introduce el nombre de usuario de aplicación." };
  }
  const accountError = validateDates(user.dates, true);
  if (accountError) return { area: "account", message: `Vigencia del usuario. ${accountError}` };

  for (const { id } of PORTAL_PROFILES) {
    const assignment = user.profiles[id];
    if (!assignment) continue;
    const error = validateDates(assignment.dates);
    if (error) return { area: "profiles", message: `Perfil ${id}. ${error}` };
  }

  const employee = user.profiles.SSE?.dates;
  const manager = user.profiles.SSM?.dates;
  if (employee && manager && employee.start <= manager.end && manager.start <= employee.end) {
    return { area: "profiles", message: "Los periodos de SSE y SSM no pueden solaparse." };
  }
  return null;
}
