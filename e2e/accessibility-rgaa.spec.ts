import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// Audit accessibilite etendu (RGAA/WCAG). Complete e2e/public-pages.spec.ts
// (qui exige deja zero violation wcag2a/wcag2aa sur les pages publiques) avec
// : les pages admin, une verification explicite serious/critical, la
// navigation clavier, le zoom 200%, et les criteres structurels (skip-link,
// lang, titres uniques, alt).

const adminCredentials = {
  username: process.env.ADMIN_BASIC_USER ?? "",
  password: process.env.ADMIN_BASIC_PASSWORD ?? ""
};
const hasAdminCredentials = Boolean(adminCredentials.username && adminCredentials.password);

const allPages = [
  "/",
  "/a-propos",
  "/formations-ateliers",
  "/methode-pedagogique",
  "/references-temoignages",
  "/galerie",
  "/contact",
  "/mentions-legales",
  "/politique-confidentialite"
];

const adminPages = ["/admin", "/admin/contenu"];

function formatViolations(violations: { id: string; impact?: string | null; help: string; nodes: { target: string[] }[] }[]) {
  return violations
    .map(
      (violation) =>
        `${violation.id} [${violation.impact ?? "?"}] (${violation.help}) sur ${violation.nodes
          .map((node) => node.target.join(" "))
          .join(", ")}`
    )
    .join("\n");
}

test.describe("Audit RGAA etendu - pages admin", () => {
  test.use({ httpCredentials: adminCredentials });

  for (const path of adminPages) {
    test(`${path} : aucune violation serious/critical`, async ({ page }) => {
      test.skip(!hasAdminCredentials, "ADMIN_BASIC_USER / ADMIN_BASIC_PASSWORD non configures pour ce run");

      const response = await page.goto(path);
      expect(response?.status()).toBe(200);

      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
      const seriousOrCritical = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");

      expect(seriousOrCritical, formatViolations(seriousOrCritical)).toEqual([]);
    });
  }
});

test("navigation au clavier (Tab uniquement) : ordre logique et focus visible sur l'accueil", async ({ page }) => {
  await page.goto("/");

  const visitedOrder: string[] = [];
  const maxTabs = 15;

  for (let i = 0; i < maxTabs; i += 1) {
    await page.keyboard.press("Tab");
    const focused = page.locator(":focus");
    const count = await focused.count();
    if (count === 0) continue;

    const box = await focused.boundingBox();
    expect(box, `l'element focus au tab #${i + 1} doit etre visible (boundingBox non nul)`).not.toBeNull();

    const outline = await focused.evaluate((el) => {
      const style = window.getComputedStyle(el);
      return { outlineStyle: style.outlineStyle, outlineWidth: style.outlineWidth, boxShadow: style.boxShadow };
    });
    const hasVisibleFocusIndicator =
      (outline.outlineStyle !== "none" && outline.outlineWidth !== "0px") || outline.boxShadow !== "none";
    expect(hasVisibleFocusIndicator, `l'element focus au tab #${i + 1} doit avoir un indicateur visuel de focus`).toBe(
      true
    );

    const label = await focused.evaluate(
      (el) => el.getAttribute("aria-label") || el.textContent?.trim().slice(0, 40) || el.tagName
    );
    visitedOrder.push(label ?? "");
  }

  // Le premier element accessible au clavier doit etre le lien d'evitement.
  expect(visitedOrder[0]).toContain("Aller au contenu");
  // La navigation doit avoir expose plusieurs elements distincts (pas de piege a focus).
  expect(new Set(visitedOrder).size).toBeGreaterThan(1);
});

test.describe("Zoom 200% (viewport 1280x1024 equivalent)", () => {
  // Playwright ne simule pas un zoom navigateur natif : on reproduit l'effet
  // de reflow d'un zoom 200% sur un ecran 1280x1024 en reduisant le viewport
  // de moitie (640x512), ce qui force le meme point de rupture responsive.
  test.use({ viewport: { width: 640, height: 512 } });

  for (const path of allPages) {
    test(`${path} : pas de defilement horizontal a 200%`, async ({ page }) => {
      await page.goto(path);

      const hasHorizontalScroll = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
      );
      expect(hasHorizontalScroll, "document.documentElement.scrollWidth ne doit pas depasser clientWidth").toBe(false);
    });
  }
});

test.describe("Criteres structurels RGAA", () => {
  for (const path of allPages) {
    test(`${path} : lang, titre unique, lien d'evitement, alt`, async ({ page }) => {
      await page.goto(path);

      const lang = await page.locator("html").getAttribute("lang");
      expect(lang).toBe("fr");

      await expect(page).toHaveTitle(/.+/);

      const skipLink = page.locator('a[href="#contenu-principal"]');
      await expect(skipLink).toHaveCount(1);
      await expect(skipLink).toHaveText(/aller au contenu/i);

      const target = page.locator("#contenu-principal");
      await expect(target).toHaveCount(1);

      const images = page.locator("img");
      const imageCount = await images.count();
      for (let i = 0; i < imageCount; i += 1) {
        const alt = await images.nth(i).getAttribute("alt");
        expect(alt, `l'image #${i} sur ${path} doit avoir un attribut alt (vide autorise si decorative)`).not.toBeNull();
      }
    });
  }

  test("les titres de page sont uniques entre toutes les pages publiques", async ({ page }) => {
    const titles = new Set<string>();
    for (const path of allPages) {
      await page.goto(path);
      const title = await page.title();
      expect(titles.has(title), `titre en doublon detecte pour ${path} : "${title}"`).toBe(false);
      titles.add(title);
    }
  });
});
