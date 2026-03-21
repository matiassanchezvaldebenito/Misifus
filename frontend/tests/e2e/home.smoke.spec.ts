import path from "node:path";
import { expect, test } from "@playwright/test";

test("renders the image tools home and split flow", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      name: /herramientas simples para editar imágenes/i,
    })
  ).toBeVisible();

  await page.getByRole("link", { name: /abrir dividir imagen/i }).click();

  await expect(
    page.getByRole("heading", {
      name: /dividir imagen/i,
    })
  ).toBeVisible();

  await page.getByLabel(/seleccionar imagen/i).setInputFiles(
    path.resolve("tests/e2e/fixtures/split-sample.svg")
  );

  await page.getByLabel(/filas/i).fill("2");
  await page.getByLabel(/columnas/i).fill("2");
  await page.getByRole("button", { name: /generar piezas/i }).click();

  await expect(page.getByRole("img", { name: /pieza 1-1/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /^pieza \d-\d$/i })).toHaveCount(4);
});
