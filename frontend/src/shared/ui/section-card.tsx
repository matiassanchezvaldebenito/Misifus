type ToolIconName =
  | "split"
  | "resize"
  | "spark"
  | "crop"
  | "convert"
  | "background"
  | "compress"
  | "palette";

type SectionCardProps = {
  title: string;
  body: string;
  icon: ToolIconName;
};

function ToolIcon({ icon }: { icon: ToolIconName }) {
  switch (icon) {
    case "split":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="5" width="7" height="14" rx="2" />
          <rect x="13" y="5" width="7" height="14" rx="2" />
          <path d="M12 8v8" />
        </svg>
      );
    case "resize":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="5" y="5" width="14" height="14" rx="3" />
          <path d="M9 15 15 9" />
          <path d="M11 9h4v4" />
        </svg>
      );
    case "spark":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m12 4 1.6 4.4L18 10l-4.4 1.6L12 16l-1.6-4.4L6 10l4.4-1.6L12 4Z" />
          <path d="M18.5 4.5 19 6l1.5.5-1.5.5-.5 1.5-.5-1.5-1.5-.5 1.5-.5.5-1.5Z" />
        </svg>
      );
    case "crop":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 4v12a2 2 0 0 0 2 2h10" />
          <path d="M4 8h10a2 2 0 0 1 2 2v10" />
        </svg>
      );
    case "convert":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="6" width="7" height="12" rx="2" />
          <rect x="13" y="6" width="7" height="12" rx="2" />
          <path d="M10 9h4" />
          <path d="m12 7 2 2-2 2" />
          <path d="M14 15h-4" />
          <path d="m12 17-2-2 2-2" />
        </svg>
      );
    case "background":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 7.5A2.5 2.5 0 0 1 8.5 5h7A2.5 2.5 0 0 1 18 7.5v9A2.5 2.5 0 0 1 15.5 19h-7A2.5 2.5 0 0 1 6 16.5v-9Z" />
          <path d="M9 15c1.1-1.9 2.1-2.8 3-2.8 1 0 1.8.5 3 2.3" />
          <circle cx="10" cy="9.5" r="1.2" />
        </svg>
      );
    case "compress":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m9 4-3 3 3 3" />
          <path d="M6 7h6" />
          <path d="m15 20 3-3-3-3" />
          <path d="M18 17h-6" />
          <path d="M12 6v12" />
        </svg>
      );
    case "palette":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 5a7 7 0 1 0 0 14h1.1a1.9 1.9 0 0 0 0-3.8h-.7a1.4 1.4 0 0 1-1.4-1.4c0-.7.5-1.3 1.2-1.4H14a4.5 4.5 0 0 0 0-9h-2Z" />
          <circle cx="8.5" cy="10" r="1" />
          <circle cx="10.5" cy="8" r="1" />
          <circle cx="15" cy="9" r="1" />
        </svg>
      );
  }
}

export function SectionCard({ title, body, icon }: SectionCardProps) {
  return (
    <article className="tool-card">
      <div className="tool-icon">
        <ToolIcon icon={icon} />
      </div>
      <span className="panel-label">Herramienta</span>
      <h2>{title}</h2>
      <p>{body}</p>
    </article>
  );
}
