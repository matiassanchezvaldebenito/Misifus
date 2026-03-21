import { Link } from "react-router-dom";
import { ToolIcon } from "../../../shared/ui/tool-icon";
import type { ToolDefinition } from "../types/tool-definition";

type ToolCatalogCardProps = Pick<ToolDefinition, "title" | "description" | "icon" | "href" | "status">;

export function ToolCatalogCard({
  title,
  description,
  icon,
  href,
  status,
}: ToolCatalogCardProps) {
  const statusLabel = status === "active" ? "Disponible" : "Próximamente";

  return (
    <Link className="tool-card" to={href} aria-label={`Abrir ${title}`}>
      <div className="tool-card-header">
        <div className="tool-icon">
          <ToolIcon icon={icon} />
        </div>
        <span className={`tool-status-badge tool-status-${status}`}>{statusLabel}</span>
      </div>

      <span className="panel-label">Herramienta</span>
      <h2>{title}</h2>
      <p>{description}</p>
      <span className="tool-card-link">Abrir herramienta</span>
    </Link>
  );
}
