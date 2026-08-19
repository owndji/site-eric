import type { Config } from "tailwindcss";

// Chaque couleur est definie via une variable CSS "R G B" (voir layout.tsx,
// qui l'injecte a partir de content-data/site-content.json) pour rester
// modifiable a l'execution depuis /admin/contenu, sans reconstruire le site.
// La fonction conserve le support des modificateurs d'opacite Tailwind
// (ex: text-burgundy/65).
function cssVarColor(name: string) {
  return ({ opacityValue }: { opacityValue?: string }) =>
    opacityValue === undefined ? `rgb(var(${name}))` : `rgb(var(${name}) / ${opacityValue})`;
}

// Le type Config public de Tailwind ne couvre pas les couleurs sous forme de
// fonction (support natif de Tailwind pour les modificateurs d'opacite, mais
// absent de sa definition TypeScript) : on laisse `config` s'inferer
// naturellement puis on caste au moment de l'export.
const config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "../../packages/ui/src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ivory: cssVarColor("--color-ivory"),
        warm: cssVarColor("--color-warm"),
        ink: cssVarColor("--color-ink"),
        burgundy: cssVarColor("--color-burgundy"),
        terracotta: cssVarColor("--color-terracotta"),
        copper: cssVarColor("--color-copper"),
        sage: cssVarColor("--color-sage"),
        mist: cssVarColor("--color-mist"),
        gold: cssVarColor("--color-gold")
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"]
      }
    }
  },
  plugins: []
};

export default config as unknown as Config;
