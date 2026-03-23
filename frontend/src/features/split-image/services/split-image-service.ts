import type {
  LoadedImageAsset,
  SplitGridConfig,
  SplitGuideLayout,
  SplitPiecePreview,
} from "../types/split-image";

type SplitRectangle = Omit<SplitPiecePreview, "id" | "previewUrl">;

export function validateSplitGridConfig(config: SplitGridConfig) {
  if (!Number.isInteger(config.rows) || config.rows < 1) {
    return "Las filas deben ser un entero positivo.";
  }

  if (!Number.isInteger(config.columns) || config.columns < 1) {
    return "Las columnas deben ser un entero positivo.";
  }

  return null;
}

export function createUniformGuideLayout(config: SplitGridConfig): SplitGuideLayout {
  return {
    rowGuides: Array.from({ length: Math.max(config.rows - 1, 0) }, (_, index) => (index + 1) / config.rows),
    columnGuides: Array.from(
      { length: Math.max(config.columns - 1, 0) },
      (_, index) => (index + 1) / config.columns
    ),
  };
}

export function validateSplitGuideLayout(config: SplitGridConfig, layout: SplitGuideLayout) {
  if (layout.rowGuides.length !== Math.max(config.rows - 1, 0)) {
    return "La grilla horizontal no coincide con la cantidad de filas.";
  }

  if (layout.columnGuides.length !== Math.max(config.columns - 1, 0)) {
    return "La grilla vertical no coincide con la cantidad de columnas.";
  }

  const hasInvalidGuide = (guide: number, index: number, guides: number[]) =>
    !Number.isFinite(guide) ||
    guide <= 0 ||
    guide >= 1 ||
    (index > 0 && guide <= guides[index - 1]);

  if (layout.rowGuides.some(hasInvalidGuide)) {
    return "Los límites horizontales deben mantenerse ordenados dentro de la imagen.";
  }

  if (layout.columnGuides.some(hasInvalidGuide)) {
    return "Los límites verticales deben mantenerse ordenados dentro de la imagen.";
  }

  return null;
}

export function computeSplitRectangles(
  dimensions: Pick<LoadedImageAsset, "width" | "height">,
  config: SplitGridConfig,
  layout: SplitGuideLayout = createUniformGuideLayout(config)
): SplitRectangle[] {
  const validationError = validateSplitGridConfig(config);

  if (validationError) {
    throw new Error(validationError);
  }

  const guideValidationError = validateSplitGuideLayout(config, layout);

  if (guideValidationError) {
    throw new Error(guideValidationError);
  }

  const yStops = [0, ...layout.rowGuides.map((guide) => Math.floor(guide * dimensions.height)), dimensions.height];
  const xStops = [0, ...layout.columnGuides.map((guide) => Math.floor(guide * dimensions.width)), dimensions.width];
  const rectangles: SplitRectangle[] = [];

  for (let row = 0; row < config.rows; row += 1) {
    const y = yStops[row];
    const nextY = yStops[row + 1];

    for (let column = 0; column < config.columns; column += 1) {
      const x = xStops[column];
      const nextX = xStops[column + 1];

      if (nextX <= x || nextY <= y) {
        throw new Error("Los límites de la grilla generan piezas vacías. Ajusta la división.");
      }

      rectangles.push({
        row,
        column,
        x,
        y,
        width: nextX - x,
        height: nextY - y,
      });
    }
  }

  return rectangles;
}

function loadImageElement(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();

    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("No se pudo cargar la imagen seleccionada."));
    image.src = src;
  });
}

export async function loadImageAsset(file: File): Promise<LoadedImageAsset> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Selecciona un archivo de imagen válido.");
  }

  const objectUrl = URL.createObjectURL(file);

  try {
    const image = await loadImageElement(objectUrl);

    return {
      fileName: file.name,
      mimeType: file.type,
      width: image.naturalWidth,
      height: image.naturalHeight,
      objectUrl,
    };
  } catch (error) {
    URL.revokeObjectURL(objectUrl);
    throw error;
  }
}

export async function renderSplitPiecePreviews(
  sourceImage: LoadedImageAsset,
  config: SplitGridConfig,
  layout: SplitGuideLayout = createUniformGuideLayout(config)
): Promise<SplitPiecePreview[]> {
  const rectangles = computeSplitRectangles(sourceImage, config, layout);
  const image = await loadImageElement(sourceImage.objectUrl);

  return Promise.all(
    rectangles.map(async (rectangle, index) => {
      const canvas = document.createElement("canvas");
      canvas.width = rectangle.width;
      canvas.height = rectangle.height;

      const context = canvas.getContext("2d");

      if (!context) {
        throw new Error("No se pudo inicializar el canvas para dividir la imagen.");
      }

      context.drawImage(
        image,
        rectangle.x,
        rectangle.y,
        rectangle.width,
        rectangle.height,
        0,
        0,
        rectangle.width,
        rectangle.height
      );

      return {
        id: `${rectangle.row}-${rectangle.column}-${index}`,
        ...rectangle,
        previewUrl: canvas.toDataURL(sourceImage.mimeType || "image/png"),
      };
    })
  );
}
