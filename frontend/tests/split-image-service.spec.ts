import {
  computeSplitRectangles,
  validateSplitGridConfig,
} from "../src/features/split-image/services/split-image-service";

describe("split image service", () => {
  it("validates positive integer grid values", () => {
    expect(validateSplitGridConfig({ rows: 0, columns: 2 })).toMatch(/filas/i);
    expect(validateSplitGridConfig({ rows: 2, columns: 0 })).toMatch(/columnas/i);
    expect(validateSplitGridConfig({ rows: 2, columns: 3 })).toBeNull();
  });

  it("computes rectangles in row-major order for 2x2 grids", () => {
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

  it("computes rectangles for 3x1 grids", () => {
    expect(
      computeSplitRectangles(
        {
          width: 90,
          height: 150,
        },
        {
          rows: 3,
          columns: 1,
        }
      )
    ).toEqual([
      { row: 0, column: 0, x: 0, y: 0, width: 90, height: 50 },
      { row: 1, column: 0, x: 0, y: 50, width: 90, height: 50 },
      { row: 2, column: 0, x: 0, y: 100, width: 90, height: 50 },
    ]);
  });
});
