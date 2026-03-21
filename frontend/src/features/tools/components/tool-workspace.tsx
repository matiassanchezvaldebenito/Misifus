import { Link } from "react-router-dom";
import type { PropsWithChildren, ReactNode } from "react";
import type { ToolWorkspaceConfig } from "../types/tool-definition";

type ToolWorkspaceProps = PropsWithChildren<{
  config: ToolWorkspaceConfig;
  aside?: ReactNode;
}>;

export function ToolWorkspace({ config, aside, children }: ToolWorkspaceProps) {
  return (
    <main className="shell tool-shell">
      <Link className="back-link" to="/">
        Volver al catálogo
      </Link>

      <section className="tool-hero">
        <div className="tool-hero-copy">
          <span className="eyebrow">{config.eyebrow}</span>
          <h1>{config.title}</h1>
          <p className="hero-text">{config.description}</p>
        </div>
        <div className="tool-hero-meta">
          <span className={`tool-status-badge tool-status-${config.status}`}>{config.statusLabel}</span>
          <ul className="tool-highlight-list">
            {config.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="workspace-layout">
        <div className="workspace-main">{children}</div>
        <aside className="workspace-side">{aside}</aside>
      </section>
    </main>
  );
}
