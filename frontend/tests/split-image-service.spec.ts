import {
  computeSplitRectangles,
  createUniformGuideLayout,
  validateSplitGridConfig,
  validateSplitGuideLayout,
} from "../src/features/split-image/services/split-image-service";

describe("split image service", () => {
  it("validates positive integer grid values", () => {
    expect(validateSplitGridConfig({ rows: 0, columns: 2 })).toMatch(/filas/i);
    expect(validateSplitGridConfig({ rows: 2, columns: 0 })).toMatch(/columnas/i);
    expect(validateSplitGridConfig({ rows: 2, columns: 3 })).toBeNull();
  });

  it("builds uniform guides from the active grid", () => {
    expect(createUniformGuideLayout({ rows: 2, columns: 3 })).toEqual({
      rowGuides: [0.5],
      columnGuides: [1 / 3, 2 / 3],
    });
  });

  it("validates the guide layout shape and order", () => {
    expect(
      validateSplitGuideLayout(
        { rows: 2, columns: 3 },
        {
          rowGuides: [0.5],
          columnGuides: [0.75, 0.5],
        }
      )
    ).toMatch(/verticales/i);
  });

  it("computes rectangles in row-major order for uniform 2x2 grids", () => {
    expect(
      computeSplitRectangles(
        {
          width: 200,
          height: 100,
        },
        {
          rows: 2,
          columns: 2,
        }
      )
    ).toEqual([
      { row: 0, column: 0, x: 0, y: 0, width: 100, height: 50 },
      { row: 0, column: 1, x: 100, y: 0, width: 100, height: 50 },
      { row: 1, column: 0, x: 0, y: 50, width: 100, height: 50 },
      { row: 1, column: 1, x: 100, y: 50, width: 100, height: 50 },
    ]);
  });

  it("computes rectangles from custom moved guides", () => {
    expect(
      computeSplitRectangles(
        {
          width: 300,
          height: 200,
        },
        {
          rows: 2,
          columns: 3,
        },
        {
          rowGuides: [0.4],
          columnGuides: [0.2, 0.7],
        }
      )
    ).toEqual([
      { row: 0, column: 0, x: 0, y: 0, width: 60, height: 80 },
      { row: 0, column: 1, x: 60, y: 0, width: 150, height: 80 },
      { row: 0, column: 2, x: 210, y: 0, width: 90, height: 80 },
      { row: 1, column: 0, x: 0, y: 80, width: 60, height: 120 },
      { row: 1, column: 1, x: 60, y: 80, width: 150, height: 120 },
      { row: 1, column: 2, x: 210, y: 80, width: 90, height: 120 },
    ]);
  });
});
