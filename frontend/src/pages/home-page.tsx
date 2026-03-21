import { ToolCatalogCard } from "../features/tools/components/tool-catalog-card";
import { toolDefinitions } from "../features/tools/data/tool-definitions";

export function HomePage() {
  return (
    <main className="shell">
      <section className="hero">
        <p className="eyebrow">Misifus v3</p>
        <h1>Herramientas simples para editar imágenes</h1>
        <p className="hero-text">
          Un catálogo claro para reunir utilidades locales de imagen como dividir, redimensionar,
          mejorar calidad, recortar y preparar archivos para distintos flujos.
        </p>
      </section>

      <section className="tools-grid" aria-label="Catálogo de herramientas">
        {toolDefinitions.map((tool) => (
          <ToolCatalogCard
            key={tool.id}
            title={tool.title}
            description={tool.description}
            icon={tool.icon}
            href={tool.href}
            status={tool.status}
          />
        ))}
      </section>
    </main>
  );
}
