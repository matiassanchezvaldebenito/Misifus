import type { LoadedImageAsset, SplitGridConfig, SplitPiecePreview } from "../types/split-image";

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

export function computeSplitRectangles(
  dimensions: Pick<LoadedImageAsset, "width" | "height">,
  config: SplitGridConfig
): SplitRectangle[] {
  const validationError = validateSplitGridConfig(config);

  if (validationError) {
    throw new Error(validationError);
  }

  const rectangles: SplitRectangle[] = [];

  for (let row = 0; row < config.rows; row += 1) {
    const y = Math.floor((row * dimensions.height) / config.rows);
    const nextY = Math.floor(((row + 1) * dimensions.height) / config.rows);

    for (let column = 0; column < config.columns; column += 1) {
      const x = Math.floor((column * dimensions.width) / config.columns);
      const nextX = Math.floor(((column + 1) * dimensions.width) / config.columns);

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
  config: SplitGridConfig
): Promise<SplitPiecePreview[]> {
  const rectangles = computeSplitRectangles(sourceImage, config);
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
