import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const isPublicProduction = baseUrl.startsWith("https://");

  return {
    rules: isPublicProduction
      ? {
          userAgent: "*",
          allow: "/",
          disallow: ["/admin", "/api"]
        }
      : {
          userAgent: "*",
          disallow: "/"
        },
    sitemap: `${baseUrl}/sitemap.xml`
  };
}
