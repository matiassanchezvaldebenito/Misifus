import { expect, test } from "@playwright/test";

test("renders the image tools home", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      name: /herramientas simples para editar imágenes/i,
    })
  ).toBeVisible();

  await expect(
    page.getByRole("heading", {
      name: /dividir imagen/i,
    })
  ).toBeVisible();

  await expect(
    page.getByRole("heading", {
      name: /mejorar calidad/i,
    })
  ).toBeVisible();
});
