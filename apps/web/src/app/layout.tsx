import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { buildColorVariablesCss } from "@/lib/colors";
import { getContent } from "@/lib/content-store";
import "./globals.css";

export const dynamic = "force-dynamic";

function getSiteUrl() {
  try {
    return new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000");
  } catch {
    return new URL("http://localhost:3000");
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const { global } = await getContent();

  return {
    metadataBase: getSiteUrl(),
    title: {
      default: `${global.brandName} — Formation prise de parole et communication orale`,
      template: `%s | ${global.brandName}`
    },
    description:
      "Formation en prise de parole en public et communication orale par les outils du théâtre, en présentiel ou à distance, en France et à l'étranger.",
    applicationName: global.brandName,
    category: "education",
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: global.brandName,
      title: `${global.brandName} — Formation prise de parole et communication orale`,
      description:
        "Communication orale, présence et confiance par les outils du théâtre.",
      images: [
        {
          url: "/images/hero-atelier-temporaire.jpg",
          width: 1536,
          height: 1024,
          alt: "Atelier collectif de prise de parole"
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: `${global.brandName} — Formation prise de parole et communication orale`,
      description: "Communication orale, présence et confiance par les outils du théâtre.",
      images: ["/images/hero-atelier-temporaire.jpg"]
    },
    robots: {
      index: true,
      follow: true
    }
  };
}

export const viewport: Viewport = {
  themeColor: "#FCFAF6",
  colorScheme: "light"
};

export default async function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  const content = await getContent();
  const { global, colors } = content;

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: global.brandName,
    url: getSiteUrl().toString(),
    inLanguage: "fr-FR",
    description: "Formation théâtre, communication orale et prise de parole en public."
  };

  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <body className="antialiased">
        <style id="theme-colors" dangerouslySetInnerHTML={{ __html: buildColorVariablesCss(colors) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <a
          href="#contenu-principal"
          className="focus-ring fixed left-3 top-3 z-50 -translate-y-24 bg-warm px-4 py-3 font-semibold shadow-lg focus:translate-y-0"
        >
          Aller au contenu
        </a>
        <Header brandName={global.brandName} tagline={global.headerTagline} />
        <main id="contenu-principal">{children}</main>
        <Footer brandName={global.brandName} description={global.footerDescription} bottomNote={global.footerBottomNote} />
      </body>
    </html>
  );
}
