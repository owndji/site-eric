import type { Metadata } from "next";
import { Camera, Film, ImageIcon } from "lucide-react";
import Image from "next/image";
import { CtaBand } from "@/components/ui/cta-band";
import { PageHero } from "@/components/ui/page-hero";
import { TemporaryNote } from "@/components/ui/temporary-note";
import { getContent } from "@/lib/content-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Galerie",
  description: "Photos et vidéos des ateliers de théâtre et prise de parole."
};

const itemIcons = [Camera, ImageIcon, Film];

export default async function GalleryPage() {
  const content = await getContent();
  const { galerie } = content;

  return (
    <>
      <PageHero
        eyebrow="Galerie"
        title={galerie.heroTitle}
        description={galerie.heroDescription}
      />

      <section className="bg-warm">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
          <TemporaryNote>{galerie.noteText}</TemporaryNote>
          <figure className="mt-10">
            <div className="relative aspect-[16/9] min-h-[320px] overflow-hidden bg-ink">
              <Image
                src="/images/hero-atelier-temporaire.jpg"
                alt="Image d'ambiance temporaire représentant un atelier collectif"
                fill
                priority
                loading="eager"
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs text-ink/65">{galerie.figcaption}</figcaption>
          </figure>

          <div className="mt-12 grid gap-px bg-ink/15 md:grid-cols-3">
            {galerie.items.map(({ title, text }, index) => {
              const Icon = itemIcons[index];
              return (
                <article key={title} className="min-h-60 bg-ivory p-6">
                  <Icon aria-hidden="true" className="text-sage" size={27} strokeWidth={1.6} />
                  <h2 className="mt-10 font-serif text-2xl font-semibold text-burgundy">{title}</h2>
                  <p className="mt-3 leading-7 text-ink/65">{text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand eyebrow={galerie.ctaEyebrow} title={galerie.ctaTitle} text={galerie.ctaText} />
    </>
  );
}
