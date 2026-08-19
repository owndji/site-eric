import type { SiteContentData } from "@site-eric/validators";

function hexToRgbTriplet(hex: string): string {
  const value = hex.replace("#", "");
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return `${r} ${g} ${b}`;
}

export function buildColorVariablesCss(colors: SiteContentData["colors"]): string {
  const declarations = Object.entries(colors)
    .map(([name, hex]) => `--color-${name}: ${hexToRgbTriplet(hex)};`)
    .join(" ");

  return `:root { ${declarations} }`;
}
