"use client";

import { type CommandItem } from "@/components/system";
import {
  isToolVisible,
  TOOL_ICONS,
  TOOL_MODULES,
  TOOL_REGISTRY,
  type ToolDefinition,
} from "@/lib/tools/registry";

export function createToolsCommandItems({
  onSelectTool,
  onUnavailable,
  debugSession = false,
}: {
  onSelectTool: (tool: ToolDefinition) => void;
  onUnavailable: () => void;
  debugSession?: boolean;
}): CommandItem[] {
  return TOOL_REGISTRY.filter((tool) => isToolVisible(tool, debugSession)).map((tool) => {
    const module = TOOL_MODULES.find((entry) => entry.id === tool.moduleId);
    return {
      id: tool.id,
      label: tool.name,
      group: module?.name ?? "Acciones",
      keywords: [...tool.keywords, tool.description, module?.name ?? ""],
      icon: TOOL_ICONS[tool.icon],
      badge: tool.implemented ? undefined : (
        <span data-development-only className="text-xs text-muted-foreground">
          Próximamente
        </span>
      ),
      onSelect: () => {
        if (!tool.implemented) {
          onUnavailable();
          return;
        }
        onSelectTool(tool);
      },
    };
  });
}
