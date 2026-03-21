import type { SplitGridConfig } from "../types/split-image";

type SplitGridControlsProps = {
  rows: number;
  columns: number;
  disabled: boolean;
  isGenerating: boolean;
  onGridChange: (grid: Partial<SplitGridConfig>) => void;
  onGenerate: () => Promise<void>;
};

export function SplitGridControls({
  rows,
  columns,
  disabled,
  isGenerating,
  onGridChange,
  onGenerate,
}: SplitGridControlsProps) {
  return (
    <section className="workspace-panel">
      <div className="panel-heading">
        <h2>2. Define la grilla</h2>
        <p>Usa filas y columnas uniformes para generar cortes rápidos y previsibles.</p>
      </div>

      <div className="grid-controls">
        <label className="field-group">
          <span>Filas</span>
          <input
            type="number"
            min={1}
            step={1}
            value={rows}
            onChange={(event) => onGridChange({ rows: Number(event.target.value) })}
          />
        </label>

        <label className="field-group">
          <span>Columnas</span>
          <input
            type="number"
            min={1}
            step={1}
            value={columns}
            onChange={(event) => onGridChange({ columns: Number(event.target.value) })}
          />
        </label>
      </div>

      <button className="primary-button" type="button" onClick={() => void onGenerate()} disabled={disabled}>
        {isGenerating ? "Generando piezas..." : "Generar piezas"}
      </button>
    </section>
  );
}
