import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  ...nextVitals,
  {
    rules: {
      "react/no-unescaped-entities": "off",
      complexity: ["warn", 10],
      "max-lines-per-function": [
        "warn",
        { max: 60, skipBlankLines: true, skipComments: true }
      ],
      "no-duplicate-imports": "error",
      "import/no-anonymous-default-export": "error"
    }
  },
  globalIgnores([".next/**", "next-env.d.ts"])
]);

export default eslintConfig;
