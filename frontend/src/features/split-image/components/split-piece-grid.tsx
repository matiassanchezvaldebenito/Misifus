import type { SplitPiecePreview } from "../types/split-image";

type SplitPieceGridProps = {
  pieces: SplitPiecePreview[];
};

export function SplitPieceGrid({ pieces }: SplitPieceGridProps) {
  return (
    <section className="workspace-panel">
      <div className="panel-heading">
        <h2>4. Piezas generadas</h2>
        <p>Revisa el orden de salida y el tamaño calculado de cada segmento.</p>
      </div>

      {pieces.length > 0 ? (
        <div className="piece-grid">
          {pieces.map((piece) => (
            <article key={piece.id} className="piece-card">
              <img
                src={piece.previewUrl}
                alt={`Pieza ${piece.row + 1}-${piece.column + 1}`}
                className="piece-image"
              />
              <div className="piece-meta">
                <h3>
                  Pieza {piece.row + 1}-{piece.column + 1}
                </h3>
                <p>
                  {piece.width} × {piece.height} px
                </p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>Genera la división para ver las piezas resultantes.</p>
        </div>
      )}
    </section>
  );
}
