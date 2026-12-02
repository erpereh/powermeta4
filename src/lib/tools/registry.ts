import {
  BarChart3,
  BriefcaseBusiness,
  Building2,
  CalendarCog,
  CalendarRange,
  ChartNoAxesCombined,
  CircleAlert,
  FileChartColumn,
  FileBadge,
  FileOutput,
  FileSearch,
  FileSpreadsheet,
  History,
  Landmark,
  PanelsTopLeft,
  Play,
  ReceiptText,
  Scale,
  Search,
  TableProperties,
  UserRoundCog,
  UserRoundPlus,
  UserRoundX,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import type { ToolVisit } from "@/types/workspace";

export type ToolModuleId = "users" | "companies" | "payroll" | "reports" | "processes" | "views";

export type ToolIconName =
  | "users"
  | "user-plus"
  | "user-search"
  | "user-settings"
  | "user-job-change"
  | "user-deactivate"
  | "companies"
  | "company-search"
  | "company-create"
  | "company-edit"
  | "work-centers"
  | "payroll"
  | "payroll-search"
  | "payroll-incidents"
  | "payroll-regenerate"
  | "reports"
  | "report-create"
  | "report-search"
  | "report-export"
  | "report-schedule"
  | "report-quinquennial"
  | "report-payroll-results"
  | "report-projections"
  | "report-certificate"
  | "report-primavera"
  | "processes"
  | "process-run"
  | "process-status"
  | "process-errors"
  | "process-history"
  | "views"
  | "impersonation"
  | "registro-retributivo"
  | "cuadre-nomina"
  | "desglose-retributivo";

export type ToolDefinition = {
  id: string;
  moduleId: ToolModuleId;
  name: string;
  description: string;
  route: string;
  icon: ToolIconName;
  keywords: readonly string[];
  aiPrompt: string;
  implemented: boolean;
  permissions: readonly string[];
  debugOnly?: true;
};

export type ToolModuleDefinition = {
  id: ToolModuleId;
  name: string;
  description: string;
  route: string;
  icon: ToolIconName;
  tools: readonly ToolDefinition[];
  local?: true;
};

export type StandaloneToolDefinition = {
  id: string;
  name: string;
  shortName: string;
  description: string;
  route: string;
  icon: ToolIconName;
  implemented: boolean;
  keywords: readonly string[];
};

export type SidebarToolItem = {
  id: string;
  name: string;
  route: string;
  icon: ToolIconName;
};

export type RegistryTool = ToolDefinition | StandaloneToolDefinition;

export const TOOL_ICONS: Record<ToolIconName, LucideIcon> = {
  users: Users,
  "user-plus": UserRoundPlus,
  "user-search": Search,
  "user-settings": UserRoundCog,
  "user-job-change": BriefcaseBusiness,
  "user-deactivate": UserRoundX,
  companies: Building2,
  "company-search": Building2,
  "company-create": Building2,
  "company-edit": Building2,
  "work-centers": Landmark,
  payroll: ReceiptText,
  "payroll-search": FileSearch,
  "payroll-incidents": CircleAlert,
  "payroll-regenerate": CalendarCog,
  reports: ChartNoAxesCombined,
  "report-create": BarChart3,
  "report-search": FileSearch,
  "report-export": FileOutput,
  "report-schedule": CalendarCog,
  "report-quinquennial": CalendarRange,
  "report-payroll-results": FileSpreadsheet,
  "report-projections": FileChartColumn,
  "report-certificate": FileBadge,
  "report-primavera": Scale,
  processes: Workflow,
  "process-run": Play,
  "process-status": ChartNoAxesCombined,
  "process-errors": CircleAlert,
  "process-history": History,
  views: PanelsTopLeft,
  impersonation: UserRoundCog,
  "registro-retributivo": TableProperties,
  "cuadre-nomina": FileSpreadsheet,
  "desglose-retributivo": FileChartColumn,
};

const tool = (
  definition: Omit<ToolDefinition, "permissions"> & { permissions?: readonly string[] },
): ToolDefinition => ({
  ...definition,
  permissions: definition.permissions ?? [],
});

export const TOOL_MODULES = [
  {
    id: "users",
    name: "Usuarios",
    description: "Prepara operaciones de gestión de usuarios para sistemas ERP externos.",
    route: "/tools/users",
    icon: "users",
    tools: [
      tool({
        id: "users.create",
        moduleId: "users",
        name: "Alta de personas",
        description: "Da de alta una o varias personas en Meta4.",
        route: "/tools/users/new",
        icon: "user-plus",
        keywords: ["usuario", "crear", "alta", "persona"],
        aiPrompt: "Quiero crear un nuevo usuario",
        implemented: true,
      }),
      tool({
        id: "users.consult",
        moduleId: "users",
        name: "Listado de usuarios",
        description: "Consulta todos los usuarios disponibles en la sociedad actual.",
        route: "/tools/users/list",
        icon: "user-search",
        keywords: ["usuario", "usuarios", "listado", "consultar", "buscar", "empleado"],
        aiPrompt: "Quiero consultar los datos de un usuario",
        implemented: true,
      }),
      tool({
        id: "users.change-job",
        moduleId: "users",
        name: "Cambiar puesto o categoría",
        description:
          "Prepara el cambio de puesto, categoría y unidad organizativa del rol en PeopleNet.",
        route: "/tools/users/cambio-puesto",
        icon: "user-job-change",
        keywords: [
          "puesto",
          "categoría",
          "cambio",
          "rol",
          "unidad organizativa",
          "modificación",
          "promoción",
        ],
        aiPrompt: "Quiero cambiar el puesto o la categoría de una persona",
        implemented: true,
      }),
      tool({
        id: "users.modify",
        moduleId: "users",
        name: "Modificar un usuario",
        description: "Prepara la actualización de los datos de un usuario.",
        route: "/tools/users",
        icon: "user-settings",
        keywords: ["usuario", "modificar", "editar", "actualizar"],
        aiPrompt: "Quiero modificar los datos de un usuario",
        implemented: false,
      }),
      tool({
        id: "users.deactivate",
        moduleId: "users",
        name: "Dar de baja un usuario",
        description: "Prepara la baja de un usuario en el sistema externo.",
        route: "/tools/users",
        icon: "user-deactivate",
        keywords: ["usuario", "baja", "desactivar", "inactivo"],
        aiPrompt: "Quiero dar de baja un usuario",
        implemented: false,
      }),
    ],
  },
  {
    id: "companies",
    name: "Empresas",
    description: "Consulta y organiza la estructura de la empresa.",
    route: "/tools/companies",
    icon: "companies",
    tools: [
      tool({
        id: "companies.consult",
        moduleId: "companies",
        name: "Consultar una empresa",
        description: "Catálogo preparado para consultar empresas.",
        route: "/tools/companies",
        icon: "company-search",
        keywords: ["empresa", "consultar", "buscar"],
        aiPrompt: "Quiero consultar los datos de una empresa",
        implemented: false,
      }),
      tool({
        id: "companies.create",
        moduleId: "companies",
        name: "Crear una empresa",
        description: "Catálogo preparado para crear empresas.",
        route: "/tools/companies",
        icon: "company-create",
        keywords: ["empresa", "crear", "alta"],
        aiPrompt: "Quiero crear una empresa",
        implemented: false,
      }),
      tool({
        id: "companies.modify-data",
        moduleId: "companies",
        name: "Modificar datos de empresa",
        description: "Catálogo preparado para actualizar empresas.",
        route: "/tools/companies",
        icon: "company-edit",
        keywords: ["empresa", "modificar", "editar", "datos"],
        aiPrompt: "Quiero modificar los datos de una empresa",
        implemented: false,
      }),
      tool({
        id: "companies.work-centers",
        moduleId: "companies",
        name: "Consultar centros de trabajo",
        description: "Catálogo preparado para consultar centros de trabajo.",
        route: "/tools/companies",
        icon: "work-centers",
        keywords: ["empresa", "centro", "centros", "trabajo"],
        aiPrompt: "Quiero consultar los centros de trabajo de una empresa",
        implemented: false,
      }),
    ],
  },
  {
    id: "payroll",
    name: "Nóminas",
    description: "Prepara el espacio para operaciones de nómina.",
    route: "/tools/payroll",
    icon: "payroll",
    tools: [
      tool({
        id: "payroll.generate",
        moduleId: "payroll",
        name: "Generar nóminas",
        description: "Acceso preparado para generar nóminas.",
        route: "/tools/payroll",
        icon: "payroll",
        keywords: ["nómina", "nóminas", "generar", "periodo"],
        aiPrompt: "Quiero generar las nóminas de un periodo",
        implemented: false,
      }),
      tool({
        id: "payroll.consult",
        moduleId: "payroll",
        name: "Consultar una nómina",
        description: "Consulta el recibo de nómina de un empleado y periodo.",
        route: "/tools/payroll/receipt",
        icon: "payroll-search",
        keywords: ["nómina", "consultar", "buscar", "recibo", "paga"],
        aiPrompt: "Quiero consultar una nómina",
        implemented: true,
      }),
      tool({
        id: "payroll.review-incidents",
        moduleId: "payroll",
        name: "Revisar incidencias",
        description: "Acceso preparado para revisar incidencias de nómina.",
        route: "/tools/payroll",
        icon: "payroll-incidents",
        keywords: ["nómina", "incidencias", "revisar", "errores"],
        aiPrompt: "Quiero revisar las incidencias de nómina",
        implemented: false,
      }),
      tool({
        id: "payroll.regenerate-period",
        moduleId: "payroll",
        name: "Regenerar un periodo",
        description: "Acceso preparado para regenerar periodos.",
        route: "/tools/payroll",
        icon: "payroll-regenerate",
        keywords: ["nómina", "regenerar", "periodo"],
        aiPrompt: "Quiero regenerar las nóminas de un periodo",
        implemented: false,
      }),
    ],
  },
  {
    id: "reports",
    name: "Informes",
    description: "Prepara el espacio para consulta y exportación de informes.",
    route: "/tools/reports",
    icon: "reports",
    tools: [
      tool({
        id: "reports.quinquenal",
        moduleId: "reports",
        name: "Consultar quinquenal",
        description: "Retribución, jornada y variable de los últimos cinco años por empleado.",
        route: "/tools/reports/quinquenal",
        icon: "report-quinquennial",
        keywords: [
          "quinquenal",
          "informe",
          "retribución",
          "retribucion",
          "salarial",
          "variable",
          "jornada",
          "empleado",
        ],
        aiPrompt: "Quiero consultar el informe quinquenal",
        implemented: true,
      }),
      tool({
        id: "reports.payroll-results",
        moduleId: "reports",
        name: "Resultados de nómina",
        description: "Resultados guardados de los informes de nómina de PeopleNet, con su Excel.",
        route: "/tools/reports/resultados-nomina",
        icon: "report-payroll-results",
        keywords: [
          "resultados",
          "informe",
          "informes",
          "nómina",
          "nomina",
          "informe normal",
          "seguros sociales",
          "excel",
        ],
        aiPrompt: "Quiero ver los resultados de un informe de nómina",
        implemented: true,
      }),
      tool({
        id: "reports.projections",
        moduleId: "reports",
        name: "Consultar proyecciones",
        description: "Informe de compensación total propio o de cualquier persona por matrícula.",
        route: "/tools/reports/proyecciones",
        icon: "report-projections",
        keywords: [
          "proyección",
          "proyecciones",
          "compensación total",
          "compensacion total",
          "retribución flexible",
          "beneficios",
          "matrícula",
        ],
        aiPrompt: "Quiero consultar el informe de proyecciones",
        implemented: true,
      }),
      tool({
        id: "reports.certificate",
        moduleId: "reports",
        name: "Consultar certificado de retenciones",
        description:
          "Certificado de retenciones e ingresos a cuenta propio o de cualquier persona por matrícula.",
        route: "/tools/reports/certificado-retenciones",
        icon: "report-certificate",
        keywords: [
          "certificado",
          "certificado de retenciones",
          "certificado de haberes",
          "retenciones",
          "irpf",
          "ingresos a cuenta",
          "matrícula",
        ],
        aiPrompt: "Quiero consultar el certificado de retenciones",
        implemented: true,
      }),
      tool({
        id: "reports.primavera",
        moduleId: "reports",
        name: "Primavera",
        description: "Totales de Portugal cargados desde Primavera frente a sus conceptos R y D.",
        route: "/tools/reports/primavera",
        icon: "report-primavera",
        keywords: ["primavera", "portugal", "devengos", "retenidos", "líquido"],
        aiPrompt: "Quiero consultar el informe de Primavera",
        implemented: true,
      }),
      tool({
        id: "reports.create",
        moduleId: "reports",
        name: "Crear un informe",
        description: "Acceso preparado para crear informes.",
        route: "/tools/reports",
        icon: "report-create",
        keywords: ["informe", "informes", "crear"],
        aiPrompt: "Quiero crear un informe",
        implemented: false,
      }),
      tool({
        id: "reports.consult",
        moduleId: "reports",
        name: "Consultar informes",
        description: "Acceso preparado para consultar informes.",
        route: "/tools/reports",
        icon: "report-search",
        keywords: ["informe", "informes", "consultar", "buscar"],
        aiPrompt: "Quiero consultar los informes",
        implemented: false,
      }),
      tool({
        id: "reports.export-results",
        moduleId: "reports",
        name: "Exportar resultados",
        description: "Acceso preparado para exportar resultados.",
        route: "/tools/reports",
        icon: "report-export",
        keywords: ["informe", "exportar", "resultados"],
        aiPrompt: "Quiero exportar los resultados de un informe",
        implemented: false,
      }),
      tool({
        id: "reports.schedule",
        moduleId: "reports",
        name: "Programar un informe",
        description: "Acceso preparado para programar informes.",
        route: "/tools/reports",
        icon: "report-schedule",
        keywords: ["informe", "programar", "calendario"],
        aiPrompt: "Quiero programar un informe",
        implemented: false,
      }),
    ],
  },
  {
    id: "processes",
    name: "Procesos",
    description: "Prepara el espacio para ejecutar y revisar procesos.",
    route: "/tools/processes",
    icon: "processes",
    tools: [
      tool({
        id: "processes.execute",
        moduleId: "processes",
        name: "Ejecutar un proceso",
        description: "Acceso preparado para ejecutar procesos.",
        route: "/tools/processes",
        icon: "process-run",
        keywords: ["proceso", "procesos", "ejecutar", "lanzar"],
        aiPrompt: "Quiero ejecutar un proceso",
        implemented: false,
      }),
      tool({
        id: "processes.consult-status",
        moduleId: "processes",
        name: "Consultar estado",
        description: "Acceso preparado para consultar estados de procesos.",
        route: "/tools/processes",
        icon: "process-status",
        keywords: ["proceso", "estado", "consultar"],
        aiPrompt: "Quiero consultar el estado de un proceso",
        implemented: false,
      }),
      tool({
        id: "processes.review-errors",
        moduleId: "processes",
        name: "Revisar errores",
        description: "Acceso preparado para revisar errores de procesos.",
        route: "/tools/processes",
        icon: "process-errors",
        keywords: ["proceso", "errores", "revisar"],
        aiPrompt: "Quiero revisar los errores de un proceso",
        implemented: false,
      }),
      tool({
        id: "processes.recent",
        moduleId: "processes",
        name: "Ver procesos recientes",
        description: "Acceso preparado para consultar procesos recientes.",
        route: "/tools/processes",
        icon: "process-history",
        keywords: ["proceso", "recientes", "historial"],
        aiPrompt: "Quiero ver los procesos recientes",
        implemented: false,
      }),
    ],
  },
  {
    id: "views",
    name: "Vistas",
    description: "Vistas de powermeta4.",
    route: "/tools/views",
    icon: "views",
    local: true,
    tools: [
      tool({
        id: "views.impersonate",
        moduleId: "views",
        name: "Impersonarse",
        description:
          "Simula una persona de la sociedad activa sin cambiar tu sesión ni tus permisos.",
        route: "/tools/views/impersonarse",
        icon: "impersonation",
        keywords: ["impersonar", "impersonación", "suplantar", "suplantación"],
        aiPrompt: "Quiero abrir la vista Impersonarse",
        implemented: true,
      }),
      tool({
        id: "views.user-maintenance",
        moduleId: "views",
        name: "Mantenimiento de usuarios",
        description: "Consulta la cuenta, sus perfiles y sus accesos por sociedad en PeopleNet.",
        route: "/tools/views/mantenimiento-usuarios",
        icon: "user-settings",
        keywords: ["mantenimiento", "usuarios de aplicación", "perfiles", "accesos", "SSE", "SSM"],
        aiPrompt: "Quiero abrir Mantenimiento de usuarios",
        implemented: true,
      }),
      tool({
        id: "views.application-users",
        moduleId: "views",
        name: "Usuarios de aplicación",
        description:
          "Consulta la cuenta de aplicación, su alias y sus opciones de acceso en PeopleNet.",
        route: "/tools/views/usuarios-de-aplicacion",
        icon: "user-settings",
        keywords: ["cuentas", "alias", "dominio", "caducidad", "autenticación"],
        aiPrompt: "Quiero abrir Usuarios de aplicación",
        implemented: true,
      }),
      tool({
        id: "views.report-catalog",
        moduleId: "views",
        name: "Informes",
        description: "Consulta y edita el catálogo de informes de ejemplo.",
        route: "/tools/views/informes",
        icon: "reports",
        keywords: ["catálogo", "plantillas", "vigencia"],
        aiPrompt: "Quiero abrir la vista Informes",
        implemented: true,
        debugOnly: true,
      }),
      tool({
        id: "views.report-concepts",
        moduleId: "views",
        name: "Relación de informes/conceptos",
        description: "Edita y hereda las asociaciones de conceptos de ejemplo.",
        route: "/tools/views/relacion-informes-conceptos",
        icon: "report-search",
        keywords: ["conceptos", "asociación", "heredar", "grupos", "P/R"],
        aiPrompt: "Quiero abrir Relación de informes/conceptos",
        implemented: true,
        debugOnly: true,
      }),
    ],
  },
] as const satisfies readonly ToolModuleDefinition[];

export const STANDALONE_TOOLS = [
  {
    id: "cuadre-nomina",
    name: "Cuadre de nómina",
    shortName: "Cuadre de nómina",
    description: "Contrasta nóminas y fuentes externas en expedientes reanudables.",
    route: "/tools/cuadre-nomina",
    icon: "cuadre-nomina",
    implemented: true,
    keywords: ["cuadre", "nomina", "cierre", "contraste"],
  },
  {
    id: "registro-retributivo",
    name: "Registro Retributivo",
    shortName: "Reg. Retrib.",
    description: "Consulta y genera información para el registro retributivo.",
    route: "/tools/registro-retributivo",
    icon: "registro-retributivo",
    implemented: true,
    keywords: ["registro", "retributivo", "retrib", "salario", "igualdad", "brecha"],
  },
  {
    id: "desglose-retributivo",
    name: "Desglose Retributivo",
    shortName: "Desglose Retributivo",
    description: "Completa los cinco Excel agrupados de PeopleNet.",
    route: "/tools/desglose-retributivo",
    icon: "desglose-retributivo",
    implemented: true,
    keywords: ["excel", "iber", "desglose", "retributivo", "agrupaciones"],
  },
] as const satisfies readonly StandaloneToolDefinition[];

export const SIDEBAR_TOOL_ITEMS: readonly SidebarToolItem[] = STANDALONE_TOOLS.map((tool) => ({
  id: tool.id,
  name: tool.shortName,
  route: tool.route,
  icon: tool.icon,
}));

export const TOOL_REGISTRY = TOOL_MODULES.flatMap((module) => module.tools);
export const ERP_TOOL_MODULES = TOOL_MODULES.filter(
  (module: ToolModuleDefinition) => !module.local,
);

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase();

export const isStandaloneTool = (tool: RegistryTool): tool is StandaloneToolDefinition =>
  !("moduleId" in tool);

export const isToolRouteNavigable = (tool: RegistryTool) =>
  isStandaloneTool(tool) || tool.implemented;

export const getTool = (toolId: string) => TOOL_REGISTRY.find((tool) => tool.id === toolId);

export const getStandaloneTool = (toolId: string) =>
  STANDALONE_TOOLS.find((tool) => tool.id === toolId);

export const getToolModule = (moduleId: string) =>
  TOOL_MODULES.find((module) => module.id === moduleId);

export const getModuleTools = (moduleId: ToolModuleId) => getToolModule(moduleId)?.tools ?? [];

export const isToolVisible = (tool: ToolDefinition, debugSession: boolean) =>
  !tool.debugOnly || debugSession;

export const searchTools = (query: string, debugSession = false) => {
  const visibleTools = TOOL_REGISTRY.filter((tool) => isToolVisible(tool, debugSession));
  const normalizedQuery = normalize(query.trim());
  if (!normalizedQuery) {
    return { modules: TOOL_MODULES, tools: visibleTools };
  }

  const terms = normalizedQuery.split(/\s+/).filter(Boolean);
  const matches = (values: readonly string[]) => {
    const searchableText = normalize(values.join(" "));
    return terms.every((term) => searchableText.includes(term));
  };

  const tools = visibleTools.filter((tool) => {
    const module = getToolModule(tool.moduleId);
    const moduleName = module?.name ?? "";
    return matches([tool.name, tool.description, moduleName, ...tool.keywords]);
  });
  const modules = TOOL_MODULES.filter(
    (module) =>
      matches([module.name, module.description]) ||
      tools.some((tool) => tool.moduleId === module.id),
  );

  return { modules, tools };
};

export const isToolVisit = (value: ToolVisit): boolean => Boolean(getTool(value.toolId));
