"use client";

import Link from "next/link";

import { HoverList, IconChip } from "@/components/system";
import { MODULE_TONES } from "@/lib/theme/icon-tones";
import { TOOL_ICONS, getTool, getToolModule, isToolVisible } from "@/lib/tools/registry";
import type { ToolVisit } from "@/types/workspace";

type ToolsRecentActivityProps = {
  recentTools: readonly ToolVisit[];
  debugSession: boolean;
};

export function ToolsRecentActivity({ recentTools, debugSession }: ToolsRecentActivityProps) {
  const visits = recentTools
    .flatMap((visit) => {
      const tool = getTool(visit.toolId);
      return tool && isToolVisible(tool, debugSession) ? [{ visit, tool }] : [];
    })
    .slice(0, 5);

  return (
    <section className="space-y-2" aria-labelledby="recent-tools-heading">
      <h2 id="recent-tools-heading" className="px-3 text-sm font-semibold text-foreground">
        Actividad reciente
      </h2>
      {visits.length === 0 ? (
        <p className="px-3 text-sm text-muted-foreground">Las acciones que uses aparecerán aquí.</p>
      ) : (
        <HoverList aria-labelledby="recent-tools-heading">
          {visits.map(({ visit, tool }) => {
            const Icon = TOOL_ICONS[tool.icon];
            const moduleName = getToolModule(tool.moduleId)?.name ?? tool.moduleId;
            return (
              <li key={`${tool.id}-${visit.visitedAt}`}>
                <Link
                  href={tool.route}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                >
                  <IconChip icon={Icon} tone={MODULE_TONES[tool.moduleId]} size="xs" />
                  <span className="min-w-0 flex-1 truncate text-foreground">{tool.name}</span>
                  <span className="shrink-0 text-xs text-muted-foreground">{moduleName}</span>
                </Link>
              </li>
            );
          })}
        </HoverList>
      )}
    </section>
  );
}
