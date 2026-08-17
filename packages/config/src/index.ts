export const siteConfig = {
  name: "Le Corps & la Parole",
  defaultLocale: "fr",
  enabledLocales: ["fr"],
  plannedLocales: ["en"]
} as const;

export type EnabledLocale = (typeof siteConfig.enabledLocales)[number];
