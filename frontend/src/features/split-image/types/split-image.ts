export type SplitGridConfig = {
  rows: number;
  columns: number;
};

export type SplitGuideLayout = {
  rowGuides: number[];
  columnGuides: number[];
};

export type LoadedImageAsset = {
  fileName: string;
  mimeType: string;
  width: number;
  height: number;
  objectUrl: string;
};

export type SplitPiecePreview = {
  id: string;
  row: number;
  column: number;
  width: number;
  height: number;
  x: number;
  y: number;
  previewUrl: string;
};
