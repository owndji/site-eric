import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: [
      "packages/**/*.test.ts",
      "apps/web/src/**/*.test.ts"
    ],
    exclude: ["**/node_modules/**", "**/.next/**"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json-summary", "html"],
      reportsDirectory: "coverage",
      include: [
        "packages/email/src/**/*.ts",
        "packages/validators/src/**/*.ts",
        "apps/web/src/app/api/contact/route.ts"
      ],
      thresholds: {
        statements: 75,
        branches: 60,
        functions: 75,
        lines: 75
      }
    }
  }
});
