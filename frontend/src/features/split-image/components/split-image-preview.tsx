import { useEffect, useRef, useState } from "react";
import type { LoadedImageAsset, SplitGuideLayout } from "../types/split-image";

type SplitImagePreviewProps = {
  sourceImage: LoadedImageAsset | null;
  rows: number;
  columns: number;
  guideLayout: SplitGuideLayout;
  onGuideChange: (axis: keyof SplitGuideLayout, index: number, value: number) => void;
  onResetGuides: () => void;
};

type ActiveGuide = {
  axis: keyof SplitGuideLayout;
  index: number;
};

const MIN_GUIDE_GAP_PX = 18;

export function SplitImagePreview({
  sourceImage,
  rows,
  columns,
  guideLayout,
  onGuideChange,
  onResetGuides,
}: SplitImagePreviewProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<ActiveGuide | null>(null);
  const layoutRef = useRef(guideLayout);
  const [activeGuide, setActiveGuide] = useState<string | null>(null);

  layoutRef.current = guideLayout;

  useEffect(() => {
    function handlePointerMove(event: PointerEvent) {
      const dragState = dragStateRef.current;
      const frame = frameRef.current;

      if (!dragState || !frame) {
        return;
      }

      const rect = frame.getBoundingClientRect();
      const guides = layoutRef.current[dragState.axis];
      const size = dragState.axis === "columnGuides" ? rect.width : rect.height;

      if (size <= 0) {
        return;
      }

      const rawValue =
        dragState.axis === "columnGuides"
          ? (event.clientX - rect.left) / rect.width
          : (event.clientY - rect.top) / rect.height;
      const minGap = Math.min(0.2, MIN_GUIDE_GAP_PX / size);
      const previousGuide = dragState.index === 0 ? 0 : guides[dragState.index - 1];
      const nextGuide = dragState.index === guides.length - 1 ? 1 : guides[dragState.index + 1];
      const clampedValue = Math.min(Math.max(rawValue, previousGuide + minGap), nextGuide - minGap);

      onGuideChange(dragState.axis, dragState.index, clampedValue);
    }

    function handlePointerUp() {
      dragStateRef.current = null;
      setActiveGuide(null);
    }

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [onGuideChange]);

  return (
    <section className="workspace-panel">
      <div className="panel-heading panel-heading-inline">
        <div>
          <h2>3. Revisa la división</h2>
          <p>Arrastra los límites para ajustar la grilla antes de generar las piezas.</p>
        </div>
        <button
          className="secondary-button"
          type="button"
          onClick={onResetGuides}
          disabled={!sourceImage}
        >
          Restablecer límites
        </button>
      </div>

      {sourceImage ? (
        <div ref={frameRef} className="split-preview-frame">
          <img
            src={sourceImage.objectUrl}
            alt={`Vista previa de ${sourceImage.fileName}`}
            className="split-preview-image"
          />
          <div className="split-preview-overlay">
            {guideLayout.columnGuides.map((guide, index) => (
              <button
                key={`column-${index}`}
                className={`split-guide split-guide-vertical ${activeGuide === `column-${index}` ? "is-active" : ""}`}
                type="button"
                style={{ left: `${guide * 100}%` }}
                aria-label={`Mover límite vertical ${index + 1} de ${Math.max(columns - 1, 1)}`}
                onPointerDown={(event) => {
                  event.preventDefault();
                  dragStateRef.current = {
                    axis: "columnGuides",
                    index,
                  };
                  setActiveGuide(`column-${index}`);
                }}
              />
            ))}
            {guideLayout.rowGuides.map((guide, index) => (
              <button
                key={`row-${index}`}
                className={`split-guide split-guide-horizontal ${activeGuide === `row-${index}` ? "is-active" : ""}`}
                type="button"
                style={{ top: `${guide * 100}%` }}
                aria-label={`Mover límite horizontal ${index + 1} de ${Math.max(rows - 1, 1)}`}
                onPointerDown={(event) => {
                  event.preventDefault();
                  dragStateRef.current = {
                    axis: "rowGuides",
                    index,
                  };
                  setActiveGuide(`row-${index}`);
                }}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="empty-state">
          <p>Carga una imagen para ver la grilla de división y mover sus límites.</p>
        </div>
      )}
    </section>
  );
}
