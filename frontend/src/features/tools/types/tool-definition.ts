import type { ToolIconName } from "../../../shared/ui/tool-icon";

export type ToolStatus = "active" | "coming-soon";

export type ToolDefinition = {
  id: string;
  title: string;
  description: string;
  summary: string;
  icon: ToolIconName;
  href: string;
  status: ToolStatus;
};

export type ToolWorkspaceConfig = {
  eyebrow: string;
  title: string;
  description: string;
  status: ToolStatus;
  statusLabel: string;
  highlights: string[];
};
