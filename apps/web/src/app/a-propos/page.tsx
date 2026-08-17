import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { CtaBand } from "@/components/ui/cta-band";
import { PageHero } from "@/components/ui/page-hero";
import { TemporaryNote } from "@/components/ui/temporary-note";

export const metadata: Metadata = {
  title: "À propos",
  description: "Parcours et approche du formateur en théâtre et prise de parole."
};

const values = [
  ["Écoute", "Comprendre le besoin, le contexte et les freins avant de proposer un cadre de travail."],
  ["Exigence", "Chercher une progression concrète tout en respectant le rythme de chacun."],
  ["Expérience", "Apprendre par le corps, la voix, l'essai et la mise en situation."],
  ["Confiance", "Créer un espace où l'on peut expérimenter sans chercher la performance immédiate."]
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos"
        title="Une approche ancrée dans le théâtre et la transmission."
        description="La biographie définitive donnera un visage, une histoire et des repères précis à cette méthode d'accompagnement."
      />

      <section className="bg-warm">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="text-xs font-bold uppercase text-terracotta">Le parcours</p>
            <h2 className="text-balance mt-4 font-serif text-4xl font-semibold leading-tight">
              De la scène à l'accompagnement.
            </h2>
          </div>
          <div className="prose-readable grid gap-6 text-lg leading-8 text-ink/65">
            <p>
              Le site mettra ici en valeur les étapes qui relient la pratique théâtrale, l'expérience professionnelle et le goût de la transmission du formateur.
            </p>
            <p>
              Cette histoire permettra d'expliquer pourquoi le travail de la voix, du corps, du regard et de l'écoute peut transformer une prise de parole, bien au-delà d'une simple technique de présentation.
            </p>
            <TemporaryNote>
              La biographie, les dates, les formations et les expériences seront intégrées dès réception des réponses du client.
            </TemporaryNote>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-ivory">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
          <p className="text-xs font-bold uppercase text-terracotta">Valeurs de travail</p>
          <h2 className="text-balance mt-4 max-w-3xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">
            Un cadre pour essayer, comprendre et progresser.
          </h2>
          <div className="mt-12 grid border-y border-ink/15 md:grid-cols-2">
            {values.map(([title, text], index) => (
              <article
                key={title}
                className={`py-7 md:px-7 ${index % 2 === 0 ? "md:border-r" : ""} ${index < 2 ? "border-b" : ""} border-ink/15 md:first:pl-0`}
              >
                <div className="flex items-center gap-3">
                  <Check aria-hidden="true" className="text-sage" size={20} />
                  <h3 className="font-serif text-2xl font-semibold text-burgundy">{title}</h3>
                </div>
                <p className="mt-3 max-w-xl leading-7 text-ink/65">{text}</p>
              </article>
            ))}
          </div>
          <Link
            href="/methode-pedagogique"
            className="focus-ring mt-8 inline-flex items-center gap-2 font-semibold text-burgundy hover:text-ink"
          >
            Découvrir la méthode
            <ArrowUpRight aria-hidden="true" size={18} />
          </Link>
        </div>
      </section>

      <CtaBand
        title="Échangeons sur votre objectif."
        text="Une première conversation suffit pour clarifier le besoin et envisager un format d'accompagnement adapté."
      />
    </>
  );
}
