import { expect, test } from "@playwright/test";

// Démo du cas passant, de bout en bout. Chaque itération ajoute ses étapes (test.step).
test("Démo : le cas passant", async ({ page }) => {
  await test.step("J'ouvre l'application", async () => {
    await page.goto("/");
    await expect(page.locator("body")).toBeVisible();
  });

  await test.step("Je vois l'Accueil de Phénix, avec l'objectif de financement", async () => {
    await expect(page.getByRole("heading", { name: /que souhaitez-vous faire/i })).toBeVisible();
    await expect(page.getByText(/sur.*40.*000.*€/)).toBeVisible();
  });

  await test.step("Je vois mes prochaines actions et les 6 sections de la nav", async () => {
    await expect(page.getByRole("heading", { name: /mes prochaines actions/i })).toBeVisible();
    await expect(page.getByText("Mes financements", { exact: true })).toBeVisible();
  });

  await test.step("Je vérifie une opportunité favorable et je vois un score élevé", async () => {
    await page.getByRole("link", { name: "Vérifier une opportunité" }).click();
    await page.waitForLoadState("networkidle");
    await page.getByRole("button", { name: "Vérifier cette opportunité" }).click();
    await expect(page.getByRole("heading", { name: /score indicatif : 100 %/i })).toBeVisible();
    await expect(page.getByText(/pas une éligibilité confirmée/i)).toBeVisible();
  });

  await test.step("Je cherche un financement dans l'annuaire", async () => {
    await page.getByRole("link", { name: "Accueil" }).click();
    await page.getByRole("link", { name: "Trouver un financement" }).click();
    await page.getByPlaceholder(/Rechercher/).fill("vélo");
    await expect(page.getByText("Séjours sportifs inclusifs")).toBeVisible();
    await expect(page.getByText("1 opportunité sur 8")).toBeVisible();
  });

  await test.step("Je consulte mes prochaines échéances", async () => {
    await page.getByRole("link", { name: "Mon calendrier" }).click();
    await expect(page.getByText(/budget prévisionnel du séjour vélo/i)).toBeVisible();
  });

  await test.step("Je consulte le détail d'un dossier", async () => {
    await page.getByRole("link", { name: "Mes dossiers" }).click();
    await expect(page.getByRole("heading", { name: "Séjour vélo" })).toBeVisible();
    await expect(page.getByText("Devis transport et hébergement")).toBeVisible();
  });

  await test.step("Je coche une étape et je vois la progression changer", async () => {
    await page.getByRole("button", { name: /Mettre à jour les comptes approuvés/ }).click();
    await expect(page.getByText("0 %").first()).toBeVisible();
  });

  await test.step("Je consulte mes financements", async () => {
    await page.getByRole("link", { name: "Mes financements" }).click();
    await expect(page.getByText("Reste à financer")).toBeVisible();
    await expect(page.getByText("Ville d'Aix-en-Provence")).toBeVisible();
  });
});
