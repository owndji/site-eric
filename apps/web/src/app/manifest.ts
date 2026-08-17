import type { MetadataRoute } from "next";
import { siteContent } from "@/content/fr/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteContent.brandName,
    short_name: siteContent.brandName,
    description: "Formation théâtre, communication orale et prise de parole en public.",
    start_url: "/",
    display: "standalone",
    background_color: "#FCFAF6",
    theme_color: "#711F35",
    lang: "fr"
  };
}
