import { expect, test } from "@playwright/test";

// Démo du cas passant, de bout en bout. Chaque itération ajoute ses étapes (test.step).
test("Démo : le cas passant", async ({ page }) => {
  await test.step("J'ouvre l'application", async () => {
    await page.goto("/");
    await expect(page.locator("body")).toBeVisible();
  });

  await test.step("Je vois le Tableau de bord de Phénix, avec l'objectif de financement", async () => {
    await expect(page.getByRole("heading", { name: /dossiers déposés/i })).toBeVisible();
    await expect(page.getByText(/sécurisés sur/)).toBeVisible();
  });
});
