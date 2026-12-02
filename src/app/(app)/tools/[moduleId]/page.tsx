import { notFound } from "next/navigation";

import { ModuleWorkspace } from "@/components/tools/module-workspace";
import { getToolModule } from "@/lib/tools/registry";

export default async function ToolModulePage({
  params,
}: {
  params: Promise<{ moduleId: string }>;
}) {
  const { moduleId } = await params;
  if (moduleId === "users" || moduleId === "payroll" || moduleId === "reports") {
    notFound();
  }

  const module = getToolModule(moduleId);
  if (!module) notFound();

  return <ModuleWorkspace module={module} />;
}
