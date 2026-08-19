import { expect, test } from "@playwright/test";

test.use({
  httpCredentials: {
    username: process.env.ADMIN_BASIC_USER ?? "",
    password: process.env.ADMIN_BASIC_PASSWORD ?? ""
  }
});

test("modifier un texte depuis /admin/contenu l'applique immediatement sur le site public", async ({ page }) => {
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
