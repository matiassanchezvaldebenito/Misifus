import { create } from "zustand";
import {
  createUniformGuideLayout,
  loadImageAsset,
  renderSplitPiecePreviews,
  validateSplitGridConfig,
} from "../services/split-image-service";
import type {
  LoadedImageAsset,
  SplitGridConfig,
  SplitGuideLayout,
  SplitPiecePreview,
} from "../types/split-image";

type SplitImageStore = {
  sourceImage: LoadedImageAsset | null;
  rows: number;
  columns: number;
  guideLayout: SplitGuideLayout;
  piecePreviews: SplitPiecePreview[];
  errorMessage: string | null;
  isGenerating: boolean;
  setImageFile: (file: File) => Promise<void>;
  setGrid: (grid: Partial<SplitGridConfig>) => void;
  setGuidePosition: (axis: keyof SplitGuideLayout, index: number, value: number) => void;
  resetGuides: () => void;
  generatePieces: () => Promise<void>;
  reset: () => void;
};

const initialGrid = {
  rows: 2,
  columns: 2,
};
const initialGuideLayout = createUniformGuideLayout(initialGrid);

function revokeSourceImage(sourceImage: LoadedImageAsset | null) {
  if (sourceImage) {
    URL.revokeObjectURL(sourceImage.objectUrl);
  }
}

export const useSplitImageStore = create<SplitImageStore>((set, get) => ({
  sourceImage: null,
  rows: initialGrid.rows,
  columns: initialGrid.columns,
  guideLayout: initialGuideLayout,
  piecePreviews: [],
  errorMessage: null,
  isGenerating: false,
  setImageFile: async (file) => {
    try {
      const nextImage = await loadImageAsset(file);
      const previousImage = get().sourceImage;

      revokeSourceImage(previousImage);

      set({
        sourceImage: nextImage,
        piecePreviews: [],
        errorMessage: null,
      });
    } catch (error) {
      set({
        errorMessage:
          error instanceof Error ? error.message : "No se pudo procesar el archivo seleccionado.",
      });
    }
  },
  setGrid: (grid) =>
    set((state) => {
      const nextGrid = {
        rows: grid.rows ?? state.rows,
        columns: grid.columns ?? state.columns,
      };

      return {
        rows: nextGrid.rows,
        columns: nextGrid.columns,
        guideLayout: createUniformGuideLayout(nextGrid),
        piecePreviews: [],
        errorMessage: validateSplitGridConfig(nextGrid),
      };
    }),
  setGuidePosition: (axis, index, value) =>
    set((state) => {
      const nextGuides = [...state.guideLayout[axis]];
      nextGuides[index] = value;

      return {
        guideLayout: {
          ...state.guideLayout,
          [axis]: nextGuides,
        },
        piecePreviews: [],
        errorMessage: null,
      };
    }),
  resetGuides: () =>
    set((state) => ({
      guideLayout: createUniformGuideLayout({
        rows: state.rows,
        columns: state.columns,
      }),
      piecePreviews: [],
      errorMessage: null,
    })),
  generatePieces: async () => {
    const state = get();

    if (!state.sourceImage) {
      set({ errorMessage: "Carga una imagen para generar las piezas." });
      return;
    }

    const validationError = validateSplitGridConfig({
      rows: state.rows,
      columns: state.columns,
    });

    if (validationError) {
      set({ errorMessage: validationError });
      return;
    }

    set({ isGenerating: true, errorMessage: null });

    try {
      const piecePreviews = await renderSplitPiecePreviews(
        state.sourceImage,
        {
          rows: state.rows,
          columns: state.columns,
        },
        state.guideLayout
      );

      set({ piecePreviews, isGenerating: false });
    } catch (error) {
      set({
        isGenerating: false,
        errorMessage:
          error instanceof Error ? error.message : "No se pudieron generar las piezas.",
      });
    }
  },
  reset: () => {
    revokeSourceImage(get().sourceImage);

    set({
      sourceImage: null,
      rows: initialGrid.rows,
      columns: initialGrid.columns,
      guideLayout: initialGuideLayout,
      piecePreviews: [],
      errorMessage: null,
      isGenerating: false,
    });
  },
}));
