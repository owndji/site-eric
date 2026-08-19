import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const publicPages = [
  { path: "/", title: /./ },
  { path: "/a-propos", title: /./ },
  { path: "/formations-ateliers", title: /./ },
  { path: "/methode-pedagogique", title: /./ },
  { path: "/references-temoignages", title: /./ },
  { path: "/galerie", title: /./ },
  { path: "/contact", title: /./ },
  { path: "/mentions-legales", title: /./ },
  { path: "/politique-confidentialite", title: /./ }
];

for (const { path } of publicPages) {
  test(`${path} se charge et respecte les criteres d'accessibilite de base`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/.+/);
    await expect(page.locator("main").first()).toBeVisible();

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    expect(accessibilityScanResults.violations, formatViolations(accessibilityScanResults.violations)).toEqual([]);
  });
}

test("le sitemap et le robots.txt repondent", async ({ page }) => {
  const sitemap = await page.request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);

  const robots = await page.request.get("/robots.txt");
  expect(robots.status()).toBe(200);
});

function formatViolations(violations: { id: string; help: string; nodes: { target: string[] }[] }[]) {
  return violations
    .map((violation) => `${violation.id} (${violation.help}) sur ${violation.nodes.map((node) => node.target.join(" ")).join(", ")}`)
    .join("\n");
}
