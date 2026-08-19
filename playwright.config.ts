import { defineConfig, devices } from "@playwright/test";

// Identifiants Basic Auth utilises pour les tests E2E de /admin. Repris ici
// (plutot que lus depuis .env) pour rester coherents entre le serveur que
// Playwright demarre et les tests qui envoient ces identifiants, y compris en
// CI ou aucun .env n'existe.
process.env.ADMIN_BASIC_USER ??= "e2e-admin";
process.env.ADMIN_BASIC_PASSWORD ??= "e2e-password-not-used-in-prod";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "list",
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry"
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] }
    }
  ],
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: {
      NEXT_PUBLIC_SITE_URL: "http://localhost:3000",
      ADMIN_BASIC_USER: process.env.ADMIN_BASIC_USER,
      ADMIN_BASIC_PASSWORD: process.env.ADMIN_BASIC_PASSWORD
    }
  }
});
