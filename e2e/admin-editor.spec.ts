import { expect, test } from "@playwright/test";

// Les deux tests de ce fichier ecrivent l'integralite de
// content-data/site-content.json a chaque enregistrement (pas de fusion par
// champ cote serveur). Executes en parallele, ils s'ecraseraient l'un
// l'autre (le second sauvegarde ecrase le changement du premier avec sa
// propre copie, chargee avant ce changement). `describe.serial` garantit
// qu'ils s'executent l'un apres l'autre dans le meme worker.
test.describe.serial("Editeur admin (/admin/contenu)", () => {
  test.use({
    httpCredentials: {
      username: process.env.ADMIN_BASIC_USER ?? "",
      password: process.env.ADMIN_BASIC_PASSWORD ?? ""
    }
  });

  test("modifier un texte l'applique immediatement sur le site public", async ({ page }) => {
    test.skip(
      !process.env.ADMIN_BASIC_USER || !process.env.ADMIN_BASIC_PASSWORD,
      "ADMIN_BASIC_USER / ADMIN_BASIC_PASSWORD non configures pour ce run"
    );

    await page.goto("/admin/contenu");

    const field = page.locator("#home-heroEyebrow");
    const original = await field.inputValue();
    const testValue = `${original} [test-e2e]`;

    try {
      await field.fill(testValue);
      await page.getByRole("button", { name: "Enregistrer les modifications" }).click();
      await expect(page.getByRole("status")).toBeVisible({ timeout: 10_000 });

      await page.goto("/");
      await expect(page.getByText(testValue)).toBeVisible();
    } finally {
      await page.goto("/admin/contenu");
      await page.locator("#home-heroEyebrow").fill(original);
      await page.getByRole("button", { name: "Enregistrer les modifications" }).click();
      await expect(page.getByRole("status")).toBeVisible({ timeout: 10_000 });
    }
  });

  test("modifier une couleur l'applique immediatement sur le site public", async ({ page }) => {
    test.skip(
      !process.env.ADMIN_BASIC_USER || !process.env.ADMIN_BASIC_PASSWORD,
      "ADMIN_BASIC_USER / ADMIN_BASIC_PASSWORD non configures pour ce run"
    );

    await page.goto("/admin/contenu");

    const field = page.locator('input[type="text"][aria-label="Bordeaux (accent principal) (code hexadecimal)"]');
    const original = await field.inputValue();
    const testValue = "#0000FF";

    try {
      await field.fill(testValue);
      await page.getByRole("button", { name: "Enregistrer les modifications" }).click();
      await expect(page.getByRole("status")).toBeVisible({ timeout: 10_000 });

      await page.goto("/");
      const rootStyle = await page.locator("#theme-colors").innerHTML();
      expect(rootStyle).toContain("--color-burgundy: 0 0 255");
    } finally {
      await page.goto("/admin/contenu");
      await page
        .locator('input[type="text"][aria-label="Bordeaux (accent principal) (code hexadecimal)"]')
        .fill(original);
      await page.getByRole("button", { name: "Enregistrer les modifications" }).click();
      await expect(page.getByRole("status")).toBeVisible({ timeout: 10_000 });
    }
  });
});
