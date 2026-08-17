import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "../../packages/ui/src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#F5F1E9",
        warm: "#FCFAF6",
        ink: "#201F1D",
        burgundy: "#711F35",
        terracotta: "#A94F38",
        copper: "#C8875B",
        sage: "#61766A",
        mist: "#DCE6E1",
        gold: "#C8A04D"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"]
      }
    }
  },
  plugins: []
};

export default config;
