import { useEffect } from "react";
import { ToolWorkspace } from "../../tools/components/tool-workspace";
import { SplitGridControls } from "../components/split-grid-controls";
import { SplitImagePreview } from "../components/split-image-preview";
import { SplitImageUpload } from "../components/split-image-upload";
import { SplitPieceGrid } from "../components/split-piece-grid";
import { useSplitImageStore } from "../store/split-image-store";

export function SplitImagePage() {
  const {
    sourceImage,
    rows,
    columns,
    guideLayout,
    piecePreviews,
    errorMessage,
    isGenerating,
    setImageFile,
    setGrid,
    setGuidePosition,
    resetGuides,
    generatePieces,
    reset,
  } = useSplitImageStore();

  useEffect(() => reset, [reset]);

  return (
    <ToolWorkspace
      config={{
        eyebrow: "Herramienta activa",
        title: "Dividir imagen",
        description:
          "Carga una imagen local, define una grilla uniforme, ajusta sus límites y revisa las piezas resultantes antes de continuar con otros flujos.",
        status: "active",
        statusLabel: "Disponible",
        highlights: [
          "Procesamiento local en navegador",
          "Grilla manual por filas y columnas",
          "Preview de piezas listas para revisar",
        ],
      }}
      aside={
        <>
          <section className="side-panel">
            <h2>Resumen</h2>
            <dl className="metric-list">
              <div>
                <dt>Archivo</dt>
                <dd>{sourceImage?.fileName ?? "Sin cargar"}</dd>
              </div>
              <div>
                <dt>Dimensiones</dt>
                <dd>{sourceImage ? `${sourceImage.width} × ${sourceImage.height} px` : "Pendiente"}</dd>
              </div>
              <div>
                <dt>Grilla</dt>
                <dd>
                  {rows} × {columns}
                </dd>
              </div>
              <div>
                <dt>Piezas</dt>
                <dd>{piecePreviews.length}</dd>
              </div>
            </dl>
          </section>

          <section className="side-panel">
            <h2>Estado</h2>
            <p>
              Este MVP funciona sin backend y mantiene toda la división dentro del navegador para
              validar la experiencia base reutilizable.
            </p>
          </section>
        </>
      }
    >
      <SplitImageUpload fileName={sourceImage?.fileName ?? null} onFileChange={setImageFile} />
      <SplitGridControls
        rows={rows}
        columns={columns}
        disabled={isGenerating}
        isGenerating={isGenerating}
        onGridChange={setGrid}
        onGenerate={generatePieces}
      />
      {errorMessage ? (
        <section className="workspace-panel error-panel" role="alert">
          <h2>Revisa la configuración</h2>
          <p>{errorMessage}</p>
        </section>
      ) : null}
      <SplitImagePreview
        sourceImage={sourceImage}
        rows={rows}
        columns={columns}
        guideLayout={guideLayout}
        onGuideChange={setGuidePosition}
        onResetGuides={resetGuides}
      />
      <SplitPieceGrid pieces={piecePreviews} />
    </ToolWorkspace>
  );
}
