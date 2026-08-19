import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content-store";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const { global } = await getContent();

  return {
    name: global.brandName,
    short_name: global.brandName,
    description: "Formation théâtre, communication orale et prise de parole en public.",
    start_url: "/",
    display: "standalone",
    background_color: "#FCFAF6",
    theme_color: "#711F35",
    lang: "fr"
  };
}
