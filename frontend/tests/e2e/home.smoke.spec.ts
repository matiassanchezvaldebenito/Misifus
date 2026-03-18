import { expect, test } from "@playwright/test";

test("renders the foundation shell", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      name: /herramienta local-first para edición y recorte de imágenes/i,
    })
  ).toBeVisible();

  await expect(page.getByText(/stack boundaries/i)).toBeVisible();
});
