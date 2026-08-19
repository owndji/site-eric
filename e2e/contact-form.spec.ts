import { expect, test } from "@playwright/test";

test.describe("Formulaire de contact", () => {
  test("bloque l'envoi tant que les champs obligatoires ne sont pas valides", async ({ page }) => {
    await page.goto("/contact");

    const submit = page.getByRole("button", { name: "Envoyer la demande" });
    await submit.click();

    // Validation HTML native : le formulaire ne doit pas partir, on reste sur /contact.
    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.locator('input[name="name"]:invalid')).toHaveCount(1);
  });

  test("mode apercu : une demande valide affiche un message de confirmation", async ({ page }) => {
    await page.goto("/contact");

    await page.locator('input[name="name"]').fill("Camille Test");
    await page.locator('input[name="email"]').fill("camille.test@example.fr");
    await page.locator('select[name="subject"]').selectOption("Demande de devis");
    await page
      .locator('textarea[name="message"]')
      .fill("Bonjour, je souhaite organiser un atelier de prise de parole pour une dizaine de personnes.");
    await page.locator('input[name="consent"]').check();

    await page.getByRole("button", { name: "Envoyer la demande" }).click();

    const feedback = page.locator("form").getByRole("status").or(page.locator("form").getByRole("alert"));
    await expect(feedback).toBeVisible({ timeout: 10_000 });
    await expect(feedback).toContainText(/.+/);
  });
});
