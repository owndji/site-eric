import type { Metadata } from "next";
import { Camera, Film, ImageIcon } from "lucide-react";
import Image from "next/image";
import { CtaBand } from "@/components/ui/cta-band";
import { PageHero } from "@/components/ui/page-hero";
import { TemporaryNote } from "@/components/ui/temporary-note";

export const metadata: Metadata = {
  title: "Galerie",
  description: "Photos et vidéos des ateliers de théâtre et prise de parole."
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Galerie"
        title="La voix, le geste et le collectif en images."
        description="Les futurs médias montreront les situations de travail, les exercices et l'atmosphère des accompagnements."
      />

      <section className="bg-warm">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
          <TemporaryNote>
            Le visuel ci-dessous est une image d'ambiance temporaire générée pour la maquette. Il sera remplacé par les photographies du formateur dès validation des droits de diffusion.
          </TemporaryNote>
          <figure className="mt-10">
            <div className="relative aspect-[16/9] min-h-[320px] overflow-hidden bg-ink">
              <Image
                src="/images/hero-atelier-temporaire.jpg"
                alt="Image d'ambiance temporaire représentant un atelier collectif"
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs text-ink/65">Visuel d'ambiance temporaire, généré pour la maquette.</figcaption>
          </figure>

          <div className="mt-12 grid gap-px bg-ink/15 md:grid-cols-3">
            {[
              [Camera, "Portraits et scènes de travail", "Photographies du formateur en situation."],
              [ImageIcon, "Ateliers collectifs", "Voix, mouvement, écoute et mises en situation."],
              [Film, "Extraits vidéo", "Présentation de la méthode ou moments d'atelier."]
            ].map(([Icon, title, text]) => (
              <article key={String(title)} className="min-h-60 bg-ivory p-6">
                <Icon aria-hidden="true" className="text-sage" size={27} strokeWidth={1.6} />
                <h2 className="mt-10 font-serif text-2xl font-semibold text-burgundy">{String(title)}</h2>
                <p className="mt-3 leading-7 text-ink/65">{String(text)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Votre projet"
        title="Imaginons un atelier adapté à votre groupe."
        text="Le formulaire permet de préciser le contexte, le nombre de participants et l'objectif recherché."
      />
    </>
  );
}
