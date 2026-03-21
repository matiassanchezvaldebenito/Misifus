import { Navigate, useParams } from "react-router-dom";
import { SplitImagePage } from "../../split-image/pages/split-image-page";
import { getToolDefinition } from "../data/tool-definitions";
import { PlaceholderToolPage } from "./placeholder-tool-page";

export function ToolRoutePage() {
  const { toolId } = useParams();

  if (!toolId) {
    return <Navigate to="/" replace />;
  }

  const tool = getToolDefinition(toolId);

  if (!tool) {
    return <Navigate to="/" replace />;
  }

  if (tool.id === "split-image") {
    return <SplitImagePage />;
  }

  return <PlaceholderToolPage tool={tool} />;
}
