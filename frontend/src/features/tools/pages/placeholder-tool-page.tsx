import type { ToolDefinition } from "../types/tool-definition";
import { ToolWorkspace } from "../components/tool-workspace";

type PlaceholderToolPageProps = {
  tool: ToolDefinition;
};

export function PlaceholderToolPage({ tool }: PlaceholderToolPageProps) {
  return (
    <ToolWorkspace
      config={{
        eyebrow: "Herramienta",
        title: tool.title,
        description: tool.summary,
        status: tool.status,
        statusLabel: "Próximamente",
        highlights: [
          "Base compartida lista para futuras herramientas",
          "Catálogo navegable con rutas consistentes",
          "Espacio reservado para la siguiente iteración funcional",
        ],
      }}
      aside={
        <section className="side-panel">
          <h2>Estado</h2>
          <p>
            Esta herramienta ya usa la misma base reutilizable del catálogo y su vista propia,
            pero su flujo funcional queda para una siguiente iteración.
          </p>
        </section>
      }
    >
      <section className="workspace-panel">
        <h2>Próximamente</h2>
        <p>
          La superficie principal de <strong>{tool.title}</strong> se habilitará sobre este mismo
          contenedor compartido. La navegación, el layout y el estado visual ya están conectados.
        </p>
      </section>
    </ToolWorkspace>
  );
}
