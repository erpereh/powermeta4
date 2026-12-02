import { describe, expect, it } from "vitest";

import {
  ERP_TOOL_MODULES,
  SIDEBAR_TOOL_ITEMS,
  STANDALONE_TOOLS,
  TOOL_ICONS,
  TOOL_MODULES,
  TOOL_REGISTRY,
  isStandaloneTool,
  isToolRouteNavigable,
  searchTools,
} from "@/lib/tools/registry";

describe("tool registry", () => {
  it("orders the six modules, with Vistas after Procesos", () => {
    expect(TOOL_MODULES.map((module) => module.id)).toEqual([
      "users",
      "companies",
      "payroll",
      "reports",
      "processes",
      "views",
    ]);
    expect(TOOL_MODULES.map((module) => module.tools.length)).toEqual([5, 4, 4, 9, 4, 5]);
  });

  it("keeps action IDs, prompts and icons configured", () => {
    const ids = TOOL_REGISTRY.map((tool) => tool.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(TOOL_REGISTRY.every((tool) => tool.aiPrompt.length > 0 && TOOL_ICONS[tool.icon])).toBe(
      true,
    );
    expect(TOOL_REGISTRY.map((tool) => tool.aiPrompt)).toEqual([
      "Quiero crear un nuevo usuario",
      "Quiero consultar los datos de un usuario",
      "Quiero cambiar el puesto o la categoría de una persona",
      "Quiero modificar los datos de un usuario",
      "Quiero dar de baja un usuario",
      "Quiero consultar los datos de una empresa",
      "Quiero crear una empresa",
      "Quiero modificar los datos de una empresa",
      "Quiero consultar los centros de trabajo de una empresa",
      "Quiero generar las nóminas de un periodo",
      "Quiero consultar una nómina",
      "Quiero revisar las incidencias de nómina",
      "Quiero regenerar las nóminas de un periodo",
      "Quiero consultar el informe quinquenal",
      "Quiero ver los resultados de un informe de nómina",
      "Quiero consultar el informe de proyecciones",
      "Quiero consultar el certificado de retenciones",
      "Quiero consultar el informe de Primavera",
      "Quiero crear un informe",
      "Quiero consultar los informes",
      "Quiero exportar los resultados de un informe",
      "Quiero programar un informe",
      "Quiero ejecutar un proceso",
      "Quiero consultar el estado de un proceso",
      "Quiero revisar los errores de un proceso",
      "Quiero ver los procesos recientes",
      "Quiero abrir la vista Impersonarse",
      "Quiero abrir Mantenimiento de usuarios",
      "Quiero abrir Usuarios de aplicación",
      "Quiero abrir la vista Informes",
      "Quiero abrir Relación de informes/conceptos",
    ]);
  });

  it("keeps user actions as external ERP placeholders except the implemented ones", () => {
    const userTools = TOOL_REGISTRY.filter((tool) => tool.moduleId === "users");
    const consult = userTools.find((tool) => tool.id === "users.consult");

    expect(userTools).toHaveLength(5);
    expect(consult).toMatchObject({
      name: "Listado de usuarios",
      description: "Consulta todos los usuarios disponibles en la sociedad actual.",
      route: "/tools/users/list",
      icon: "user-search",
      implemented: true,
    });
    expect(consult?.keywords).toEqual(
      expect.arrayContaining(["usuario", "usuarios", "listado", "consultar", "buscar", "empleado"]),
    );
    const create = userTools.find((tool) => tool.id === "users.create");
    expect(create).toMatchObject({
      name: "Alta de personas",
      route: "/tools/users/new",
      implemented: true,
    });
    const changeJob = userTools.find((tool) => tool.id === "users.change-job");
    expect(changeJob).toMatchObject({
      name: "Cambiar puesto o categoría",
      route: "/tools/users/cambio-puesto",
      icon: "user-job-change",
      implemented: true,
    });
    const implemented = ["users.consult", "users.create", "users.change-job"];
    expect(
      userTools
        .filter((tool) => !implemented.includes(tool.id))
        .every((tool) => !tool.implemented && tool.route === "/tools/users"),
    ).toBe(true);
    expect(userTools.map((tool) => tool.aiPrompt)).toEqual([
      "Quiero crear un nuevo usuario",
      "Quiero consultar los datos de un usuario",
      "Quiero cambiar el puesto o la categoría de una persona",
      "Quiero modificar los datos de un usuario",
      "Quiero dar de baja un usuario",
    ]);
    expect(userTools.every((tool) => TOOL_ICONS[tool.icon])).toBe(true);
  });

  it("offers the quinquennial, payroll results, projections and certificate reports", () => {
    const reports = TOOL_REGISTRY.filter((tool) => tool.moduleId === "reports");
    const quinquenal = reports.find((tool) => tool.id === "reports.quinquenal");

    expect(quinquenal).toMatchObject({
      name: "Consultar quinquenal",
      route: "/tools/reports/quinquenal",
      icon: "report-quinquennial",
      implemented: true,
    });
    expect(quinquenal && isToolRouteNavigable(quinquenal)).toBe(true);
    expect(reports.filter((tool) => tool.implemented).map((tool) => tool.id)).toEqual([
      "reports.quinquenal",
      "reports.payroll-results",
      "reports.projections",
      "reports.certificate",
      "reports.primavera",
    ]);
    expect(reports.find((tool) => tool.id === "reports.primavera")).toMatchObject({
      name: "Primavera",
      route: "/tools/reports/primavera",
      icon: "report-primavera",
    });
    expect(searchTools("primavera").tools.map((tool) => tool.id)).toEqual(["reports.primavera"]);
    expect(reports.find((tool) => tool.id === "reports.certificate")).toMatchObject({
      route: "/tools/reports/certificado-retenciones",
      icon: "report-certificate",
    });
    expect(searchTools("certificado de retenciones").tools.map((tool) => tool.id)).toEqual([
      "reports.certificate",
    ]);
    expect(reports.find((tool) => tool.id === "reports.payroll-results")).toMatchObject({
      name: "Resultados de nómina",
      route: "/tools/reports/resultados-nomina",
      icon: "report-payroll-results",
    });
    expect(searchTools("quinquenal").tools.map((tool) => tool.id)).toEqual(["reports.quinquenal"]);
    expect(searchTools("proyecciones").tools.map((tool) => tool.id)).toEqual([
      "reports.projections",
    ]);
  });

  it("searches modules, actions, keywords and module names on tools", () => {
    expect(searchTools("nómina").tools.map((tool) => tool.moduleId)).toEqual([
      "payroll",
      "payroll",
      "payroll",
      "payroll",
      "reports",
    ]);
    expect(searchTools("usuarios").modules.map((module) => module.id)).toContain("users");
    expect(searchTools("centro de trabajo").tools[0]?.id).toBe("companies.work-centers");
    expect(searchTools("empresas").tools.some((tool) => tool.moduleId === "companies")).toBe(true);
  });

  it("registers standalone tools in the sidebar", () => {
    const registro = STANDALONE_TOOLS.find((tool) => tool.id === "registro-retributivo");

    expect(TOOL_MODULES.map((module) => module.name)).toEqual([
      "Usuarios",
      "Empresas",
      "Nóminas",
      "Informes",
      "Procesos",
      "Vistas",
    ]);
    expect(SIDEBAR_TOOL_ITEMS.map((item) => item.name)).toEqual([
      "Cuadre de nómina",
      "Reg. Retrib.",
      "Desglose Retributivo",
    ]);
    expect(STANDALONE_TOOLS.find((tool) => tool.id === "cuadre-nomina")).toMatchObject({
      route: "/tools/cuadre-nomina",
      implemented: true,
    });
    expect(searchTools("cuadre").tools).toEqual([]);
    expect(STANDALONE_TOOLS.find((tool) => tool.id === "desglose-retributivo")).toMatchObject({
      route: "/tools/desglose-retributivo",
      implemented: true,
    });
    expect(searchTools("desglose retributivo").tools).toEqual([]);
    expect(
      SIDEBAR_TOOL_ITEMS.every((item) => !TOOL_MODULES.some((module) => module.id === item.id)),
    ).toBe(true);
    expect(registro).toMatchObject({
      name: "Registro Retributivo",
      shortName: "Reg. Retrib.",
      route: "/tools/registro-retributivo",
      icon: "registro-retributivo",
      implemented: true,
    });
    expect(registro && TOOL_ICONS[registro.icon]).toBeTruthy();
    expect(registro && isStandaloneTool(registro)).toBe(true);
    expect(registro && isToolRouteNavigable(registro)).toBe(true);
    expect(TOOL_MODULES).toHaveLength(6);
    expect(TOOL_REGISTRY.every((tool) => tool.id !== "registro-retributivo")).toBe(true);
    expect(isToolRouteNavigable(TOOL_REGISTRY.find((tool) => tool.id === "users.create")!)).toBe(
      true,
    );
    expect(isToolRouteNavigable(TOOL_REGISTRY.find((tool) => tool.id === "users.consult")!)).toBe(
      true,
    );
  });

  it("finds the local impersonation view from Acciones and keeps ERP recommendations scoped", () => {
    const { tools } = searchTools("suplantación");
    expect(tools).toMatchObject([
      {
        id: "views.impersonate",
        route: "/tools/views/impersonarse",
        name: "Impersonarse",
        implemented: true,
      },
    ]);
    expect(ERP_TOOL_MODULES.map(({ id }) => id)).not.toContain("views");
  });

  it("finds the maintenance view and opens its private route from Acciones", () => {
    const { tools } = searchTools("mantenimiento de usuarios");
    expect(tools).toMatchObject([
      {
        id: "views.user-maintenance",
        moduleId: "views",
        route: "/tools/views/mantenimiento-usuarios",
        name: "Mantenimiento de usuarios",
        implemented: true,
      },
    ]);
    expect(tools.every(isToolRouteNavigable)).toBe(true);
  });

  it("does not include standalone tools in Acciones search", () => {
    expect(searchTools("registro").tools).toEqual([]);
    expect(searchTools("registro").modules).toEqual([]);
    expect(searchTools("retributivo").tools).toEqual([]);
    expect(searchTools("usuario").tools.some((tool) => tool.moduleId === "users")).toBe(true);
  });

  it("finds application users in Vistas immediately after maintenance", () => {
    const { tools } = searchTools("usuarios de aplicacion");
    const localViews = tools.filter(({ moduleId }) => moduleId === "views");
    expect(localViews.map(({ id }) => id)).toEqual([
      "views.user-maintenance",
      "views.application-users",
    ]);
    expect(localViews[1]).toMatchObject({
      name: "Usuarios de aplicación",
      route: "/tools/views/usuarios-de-aplicacion",
      implemented: true,
    });
    expect(localViews.every(isToolRouteNavigable)).toBe(true);
  });

  it("shows report views after the existing Vistas only in DEBUG", () => {
    expect(searchTools("vistas").tools.map(({ id }) => id)).toEqual([
      "views.impersonate",
      "views.user-maintenance",
      "views.application-users",
    ]);
    expect(searchTools("vistas", true).tools.slice(-2)).toMatchObject([
      { name: "Informes", route: "/tools/views/informes", debugOnly: true },
      {
        name: "Relación de informes/conceptos",
        route: "/tools/views/relacion-informes-conceptos",
        debugOnly: true,
      },
    ]);
    expect(searchTools("heredar conceptos").tools).toEqual([]);
    expect(searchTools("heredar conceptos", true).tools.map(({ id }) => id)).toEqual([
      "views.report-concepts",
    ]);
  });
});
