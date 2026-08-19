import { expect, test } from "@playwright/test";

test("l'espace /admin refuse l'acces sans identifiants Basic Auth", async ({ page }) => {
  const response = await page.goto("/admin");
  expect(response?.status()).toBe(401);
});
