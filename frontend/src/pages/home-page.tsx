import { useEditorStore } from "../features/editor/store/editor-store";
import { useHealthQuery } from "../features/health/hooks/use-health-query";
import { SectionCard } from "../shared/ui/section-card";

export function HomePage() {
  const toolMode = useEditorStore((state) => state.toolMode);
  const setToolMode = useEditorStore((state) => state.setToolMode);
  const reset = useEditorStore((state) => state.reset);
  const healthQuery = useHealthQuery();

  return (
    <main className="shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Misifus v3 foundation</p>
          <h1>Herramienta local-first para edición y recorte de imágenes</h1>
          <p className="hero-text">
            Esta base separa UI, estado, contratos y procesamiento para que el producto pueda
            crecer sin volver a la pantalla monolítica de la versión anterior.
          </p>
        </div>
        <div className="hero-panel">
          <span className="panel-label">Editor state</span>
          <strong>{toolMode}</strong>
          <div className="button-row">
            <button type="button" onClick={() => setToolMode("guided")}>
              Guided
            </button>
            <button type="button" onClick={() => setToolMode("advanced")}>
              Advanced
            </button>
            <button type="button" className="ghost-button" onClick={reset}>
              Reset
            </button>
          </div>
        </div>
      </section>

      <section className="grid">
        <SectionCard
          title="Stack boundaries"
          body="TanStack Query maneja datos remotos; Zustand queda reservado al editor y a la UI local."
        />
        <SectionCard
          title="Deployment posture"
          body="La base queda lista para ejecutar nativa o vía Docker y evolucionar a una VPS con reverse proxy."
        />
        <SectionCard
          title="Security baseline"
          body="Validación temprana, secretos fuera del repo, imágenes mínimas y controles alineados con OWASP e ISO 27001."
        />
      </section>

      <section className="status-strip">
        <div>
          <span className="panel-label">Backend health</span>
          <p className="status-value">
            {healthQuery.isSuccess
              ? `${healthQuery.data.status} (${healthQuery.data.environment})`
              : "Backend not connected yet"}
          </p>
        </div>
        <div>
          <span className="panel-label">Current editor mode</span>
          <p className="status-value">{toolMode}</p>
        </div>
      </section>
    </main>
  );
}
