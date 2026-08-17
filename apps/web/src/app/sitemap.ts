import type { MetadataRoute } from "next";

const routes: Array<{ path: string; priority: number }> = [
  { path: "", priority: 1 },
  { path: "/a-propos", priority: 0.7 },
  { path: "/formations-ateliers", priority: 0.9 },
  { path: "/methode-pedagogique", priority: 0.8 },
  { path: "/references-temoignages", priority: 0.6 },
  { path: "/galerie", priority: 0.5 },
  { path: "/contact", priority: 0.8 },
  { path: "/mentions-legales", priority: 0.2 },
  { path: "/politique-confidentialite", priority: 0.2 }
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    changeFrequency: route.path === "" ? "monthly" : "yearly",
    priority: route.priority
  }));
}
