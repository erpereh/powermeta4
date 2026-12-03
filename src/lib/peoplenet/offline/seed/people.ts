import "server-only";

import { PRIMAVERA_LEGAL_ENTITIES } from "@/lib/primavera/cuadre";

/**
 * Población ficticia del espejo local. Ni un dato real de PeopleNet: los
 * nombres, documentos, matrículas y centros son inventados y las cifras están
 * redondeadas a mano para que se note que son de pruebas.
 */

export const DEBUG_SOCIETY = "CYC";
export const DEBUG_SOCIETIES = ["CYC", "IBER"] as const;

/** Organización compartida de los datos estándar de persona. */
export const SHARED_ORGANIZATION = "0000";

/** Fecha «de hoy» de los datos sembrados, para que lo vigente siga vigente. */
export const SEED_TODAY = "2026-12-01";
export const SEED_YEAR = 2026;
export const OPEN_END_DATE = "4000-01-01";

export type DebugPerson = {
  readonly society: string;
  readonly employeeId: string;
  readonly selfKey: string;
  readonly appUser: string;
  readonly firstName: string;
  readonly lastName1: string;
  readonly lastName2: string;
  readonly documentId: string;
  readonly email: string;
  readonly managerId: string | null;
  readonly jobId: string;
  readonly positionId: string;
  readonly categoryId: string;
  readonly costCentre: string;
  readonly workUnit: string;
  readonly workLocation: string;
  readonly legalEntity: string;
  readonly birthDate: string;
  readonly hireDate: string;
  readonly gender: string;
  readonly annualSalary: number;
  readonly monthlyGross: number;
  readonly socialSecurityNumber: string;
  readonly iban: string;
  readonly phone: string;
};

const checkLetter = (number: number): string => "TRWAGMYFPDXBNJZSQVHLCKE"[number % 23] ?? "T";

const nif = (serial: number): string => `${String(serial).padStart(8, "0")}${checkLetter(serial)}`;

type PersonDraft = {
  readonly employeeId: string;
  readonly firstName: string;
  readonly lastName1: string;
  readonly lastName2: string;
  readonly managerId: string | null;
  readonly jobId: string;
  readonly categoryId: string;
  readonly costCentre: string;
  readonly workUnit: string;
  readonly annualSalary: number;
  readonly gender: string;
  readonly birthDate: string;
  readonly hireDate: string;
  readonly society?: string;
  readonly legalEntity?: string;
  readonly selfKey?: string;
  readonly appUser?: string;
};

const DRAFTS: readonly PersonDraft[] = [
  {
    employeeId: "90001",
    firstName: "Dolores",
    lastName1: "Quemada",
    lastName2: "Vigil",
    managerId: null,
    jobId: "J0100",
    categoryId: "C01",
    costCentre: "CC100",
    workUnit: "WU10",
    annualSalary: 96000,
    gender: "2",
    birthDate: "1974-03-11",
    hireDate: "2006-09-01",
    selfKey: "DEBUG",
    appUser: "DEBUG",
  },
  {
    employeeId: "90002",
    firstName: "Anselmo",
    lastName1: "Berrocal",
    lastName2: "Tejedor",
    managerId: "90001",
    jobId: "J0200",
    categoryId: "C02",
    costCentre: "CC110",
    workUnit: "WU11",
    annualSalary: 64000,
    gender: "1",
    birthDate: "1981-07-22",
    hireDate: "2011-02-14",
  },
  {
    employeeId: "90003",
    firstName: "Rosalina",
    lastName1: "Caldeiro",
    lastName2: "Mena",
    managerId: "90001",
    jobId: "J0200",
    categoryId: "C02",
    costCentre: "CC110",
    workUnit: "WU11",
    annualSalary: 61000,
    gender: "2",
    birthDate: "1986-11-05",
    hireDate: "2014-06-02",
  },
  {
    employeeId: "90004",
    firstName: "Teodoro",
    lastName1: "Pinilla",
    lastName2: "Rozas",
    managerId: "90001",
    jobId: "J0300",
    categoryId: "C03",
    costCentre: "CC120",
    workUnit: "WU12",
    annualSalary: 52000,
    gender: "1",
    birthDate: "1990-01-30",
    hireDate: "2018-09-17",
  },
  {
    employeeId: "90005",
    firstName: "Araceli",
    lastName1: "Vendrell",
    lastName2: "Soliva",
    managerId: "90001",
    jobId: "J0300",
    categoryId: "C03",
    costCentre: "CC120",
    workUnit: "WU12",
    annualSalary: 48000,
    gender: "2",
    birthDate: "1993-05-19",
    hireDate: "2020-03-02",
  },
  {
    employeeId: "90006",
    firstName: "Baltasar",
    lastName1: "Nogueiras",
    lastName2: "Ferrer",
    managerId: "90002",
    jobId: "J0400",
    categoryId: "C04",
    costCentre: "CC111",
    workUnit: "WU11",
    annualSalary: 41000,
    gender: "1",
    birthDate: "1995-09-08",
    hireDate: "2021-10-04",
  },
  {
    employeeId: "90007",
    firstName: "Melisa",
    lastName1: "Carracedo",
    lastName2: "Iglesias",
    managerId: "90002",
    jobId: "J0400",
    categoryId: "C04",
    costCentre: "CC111",
    workUnit: "WU11",
    annualSalary: 39500,
    gender: "2",
    birthDate: "1997-12-21",
    hireDate: "2022-04-18",
  },
  {
    employeeId: "90008",
    firstName: "Severino",
    lastName1: "Lamela",
    lastName2: "Pardiñas",
    managerId: "90002",
    jobId: "J0500",
    categoryId: "C05",
    costCentre: "CC112",
    workUnit: "WU11",
    annualSalary: 33000,
    gender: "1",
    birthDate: "1999-02-02",
    hireDate: "2023-01-09",
  },
  {
    employeeId: "90009",
    firstName: "Natividad",
    lastName1: "Esquivias",
    lastName2: "Boluda",
    managerId: "90004",
    jobId: "J0500",
    categoryId: "C05",
    costCentre: "CC121",
    workUnit: "WU12",
    annualSalary: 31500,
    gender: "2",
    birthDate: "2000-06-14",
    hireDate: "2024-02-05",
  },
  {
    employeeId: "90010",
    firstName: "Fulgencio",
    lastName1: "Alcoberro",
    lastName2: "Nieva",
    managerId: "90004",
    jobId: "J0600",
    categoryId: "C06",
    costCentre: "CC121",
    workUnit: "WU12",
    annualSalary: 28000,
    gender: "1",
    birthDate: "2001-10-27",
    hireDate: "2025-09-01",
  },
  {
    employeeId: "90011",
    firstName: "Herminia",
    lastName1: "Zubizarreta",
    lastName2: "Gálvez",
    managerId: "90003",
    jobId: "J0600",
    categoryId: "C06",
    costCentre: "CC113",
    workUnit: "WU11",
    annualSalary: 27000,
    gender: "2",
    birthDate: "2002-04-03",
    hireDate: "2026-01-07",
  },
  {
    employeeId: "90012",
    legalEntity: PRIMAVERA_LEGAL_ENTITIES.CYC,
    firstName: "Casimiro",
    lastName1: "Oyarzabal",
    lastName2: "Trillo",
    managerId: "90003",
    jobId: "J0600",
    categoryId: "C06",
    costCentre: "CC113",
    workUnit: "WU11",
    annualSalary: 26500,
    gender: "1",
    birthDate: "2003-08-16",
    hireDate: "2026-06-01",
  },
  {
    // La misma matrícula en dos sociedades: así el usuario DEBUG tiene dos
    // workspaces y se puede probar el cambio de sociedad.
    employeeId: "90001",
    society: "IBER",
    firstName: "Dolores",
    lastName1: "Quemada",
    lastName2: "Vigil",
    managerId: null,
    jobId: "J0100",
    categoryId: "C01",
    costCentre: "CC200",
    workUnit: "WU20",
    annualSalary: 96000,
    gender: "2",
    birthDate: "1974-03-11",
    hireDate: "2006-09-01",
    selfKey: "DEBUG",
    appUser: "DEBUG",
  },
  {
    employeeId: "95001",
    society: "IBER",
    firstName: "Amalia",
    lastName1: "Pedrosa",
    lastName2: "Camino",
    managerId: null,
    jobId: "J0100",
    categoryId: "C01",
    costCentre: "CC200",
    workUnit: "WU20",
    annualSalary: 72000,
    gender: "2",
    birthDate: "1979-05-25",
    hireDate: "2009-04-01",
  },
  {
    employeeId: "95002",
    society: "IBER",
    firstName: "Gumersindo",
    lastName1: "Valdivielso",
    lastName2: "Rienda",
    managerId: "95001",
    jobId: "J0300",
    categoryId: "C03",
    costCentre: "CC210",
    workUnit: "WU21",
    annualSalary: 45000,
    gender: "1",
    birthDate: "1992-02-09",
    hireDate: "2019-07-15",
  },
  {
    employeeId: "95003",
    society: "IBER",
    legalEntity: PRIMAVERA_LEGAL_ENTITIES.IBER,
    firstName: "Obdulia",
    lastName1: "Larrañaga",
    lastName2: "Sedano",
    managerId: "95001",
    jobId: "J0500",
    categoryId: "C05",
    costCentre: "CC210",
    workUnit: "WU21",
    annualSalary: 34000,
    gender: "2",
    birthDate: "1998-11-11",
    hireDate: "2023-09-11",
  },
];

const slug = (value: string): string =>
  value
    .normalize("NFD")
    .replaceAll(/[̀-ͯ]/g, "")
    .toLowerCase();

const build = (draft: PersonDraft, index: number): DebugPerson => {
  const society = draft.society ?? DEBUG_SOCIETY;
  const serial = 40_000_000 + index * 137;
  return {
    society,
    employeeId: draft.employeeId,
    selfKey: draft.selfKey ?? `${slug(draft.firstName)[0]}${slug(draft.lastName1)}`.slice(0, 12),
    appUser:
      draft.appUser ??
      `${slug(draft.firstName).slice(0, 1)}${slug(draft.lastName1)}`.slice(0, 12).toUpperCase(),
    firstName: draft.firstName,
    lastName1: draft.lastName1,
    lastName2: draft.lastName2,
    documentId: nif(serial),
    email: `${slug(draft.firstName)}.${slug(draft.lastName1)}@ejemplo.local`,
    managerId: draft.managerId,
    jobId: draft.jobId,
    positionId: `P${draft.jobId.slice(1)}`,
    categoryId: draft.categoryId,
    costCentre: draft.costCentre,
    workUnit: draft.workUnit,
    workLocation: society === "IBER" ? "WL20" : "WL10",
    legalEntity: draft.legalEntity ?? (society === "IBER" ? "CI" : "CH"),
    birthDate: draft.birthDate,
    hireDate: draft.hireDate,
    gender: draft.gender,
    annualSalary: draft.annualSalary,
    monthlyGross: Math.round((draft.annualSalary / 14) * 100) / 100,
    socialSecurityNumber: `28${String(10_000_000 + index * 311).padStart(8, "0")}${index % 10}`,
    iban: `ES${String(10 + index).padStart(2, "0")}2100${String(4000 + index).padStart(4, "0")}${String(
      index,
    ).padStart(2, "0")}${String(9_000_000_000 + index * 7).padStart(10, "0")}`.slice(0, 24),
    phone: `6${String(10_000_000 + index * 4321).padStart(8, "0")}`.slice(0, 9),
  };
};

export const DEBUG_PEOPLE: readonly DebugPerson[] = DRAFTS.map(build);

export const peopleOf = (society: string): readonly DebugPerson[] =>
  DEBUG_PEOPLE.filter((person) => person.society === society);

export const debugPerson = (employeeId: string): DebugPerson | undefined =>
  DEBUG_PEOPLE.find((person) => person.employeeId === employeeId);

/** Usuario de la sesión DEBUG: la primera ficha de CYC. */
export const DEBUG_MAIN_PERSON = DEBUG_PEOPLE[0];

/**
 * Periodos de nómina sembrados: el ejercicio de prueba y el anterior.
 */
export type DebugPeriod = {
  readonly ordinal: number;
  readonly year: number;
  readonly month: number;
  readonly start: string;
  readonly end: string;
  readonly payment: string;
  readonly label: string;
};

const monthEnd = (year: number, month: number): string => {
  const day = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
};

const buildPeriods = (): readonly DebugPeriod[] => {
  const periods: DebugPeriod[] = [];
  let ordinal = 100;
  for (const year of [SEED_YEAR - 1, SEED_YEAR]) {
    for (let month = 1; month <= 12; month += 1) {
      ordinal += 1;
      const monthKey = `${year}-${String(month).padStart(2, "0")}`;
      periods.push({
        ordinal,
        year,
        month,
        start: `${monthKey}-01`,
        end: monthEnd(year, month),
        payment: `${monthKey}-25`,
        label: `${String(month).padStart(2, "0")}/${year}`,
      });
    }
  }
  return periods;
};

export const DEBUG_PERIODS: readonly DebugPeriod[] = buildPeriods();

export const periodsOfYear = (year: number): readonly DebugPeriod[] =>
  DEBUG_PERIODS.filter((period) => period.year === year);
