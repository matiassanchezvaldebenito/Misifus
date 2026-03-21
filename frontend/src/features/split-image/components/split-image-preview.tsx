import type { CSSProperties } from "react";
import type { LoadedImageAsset } from "../types/split-image";

type SplitImagePreviewProps = {
  sourceImage: LoadedImageAsset | null;
  rows: number;
  columns: number;
};

export function SplitImagePreview({ sourceImage, rows, columns }: SplitImagePreviewProps) {
  const overlayStyle: CSSProperties = {
    backgroundImage: `
      linear-gradient(to right, rgba(69, 94, 129, 0.35) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(69, 94, 129, 0.35) 1px, transparent 1px)
    `,
    backgroundSize: `${100 / Math.max(columns, 1)}% 100%, 100% ${100 / Math.max(rows, 1)}%`,
  };

  return (
    <section className="workspace-panel">
      <div className="panel-heading">
        <h2>3. Revisa la división</h2>
        <p>La superposición muestra cómo se partirá la imagen antes de generar las piezas.</p>
      </div>

      {sourceImage ? (
        <div className="split-preview-frame">
          <img
            src={sourceImage.objectUrl}
            alt={`Vista previa de ${sourceImage.fileName}`}
            className="split-preview-image"
          />
          <div className="split-preview-overlay" style={overlayStyle} aria-hidden="true" />
        </div>
      ) : (
        <div className="empty-state">
          <p>Carga una imagen para ver la grilla de división.</p>
        </div>
      )}
    </section>
  );
}
