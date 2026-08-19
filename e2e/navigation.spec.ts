import { expect, test } from "@playwright/test";

test.describe("Navigation", () => {
  test("le menu desktop permet d'atteindre les pages principales", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("navigation", { name: "Navigation principale" }).getByRole("link", { name: "À propos" }).click();
    await expect(page).toHaveURL(/\/a-propos$/);
  });

  test("le menu mobile s'ouvre, liste les liens et se ferme", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const toggle = page.locator('button[aria-controls="mobile-navigation"]');
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");

    const mobileNav = page.getByRole("navigation", { name: "Navigation mobile" });
    await expect(mobileNav.getByRole("link", { name: "Formations" })).toBeVisible();

    await mobileNav.getByRole("link", { name: "Formations" }).click();
    await expect(page).toHaveURL(/\/formations-ateliers$/);
  });
});
