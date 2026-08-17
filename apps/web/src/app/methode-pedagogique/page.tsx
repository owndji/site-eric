import type { Metadata } from "next";
import { ArrowDown, Ear, Move, Waves } from "lucide-react";
import { CtaBand } from "@/components/ui/cta-band";
import { PageHero } from "@/components/ui/page-hero";
import { siteContent } from "@/content/fr/site";

export const metadata: Metadata = {
  title: "Méthode pédagogique",
  description: "Une pédagogie par l'expérience pour travailler voix, corps, présence et confiance."
};

const principleIcons = [Move, Waves, Ear];

export default function MethodPage() {
  return (
    <>
      <PageHero
        eyebrow="Méthode pédagogique"
        title="Une pédagogie par l'expérience."
        description="Comprendre, essayer, observer puis recommencer : la progression passe par des situations concrètes, accompagnées de retours précis."
      />

      <section className="bg-warm">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
          <div className="grid gap-px bg-ink/15 md:grid-cols-3">
            {siteContent.principles.map((principle, index) => {
              const Icon = principleIcons[index];
              return (
                <article key={principle.title} className="min-h-72 bg-ivory p-7">
                  <Icon aria-hidden="true" className="text-sage" size={28} strokeWidth={1.6} />
                  <h2 className="mt-10 font-serif text-3xl font-semibold text-burgundy">{principle.title}</h2>
                  <p className="mt-4 leading-7 text-ink/65">{principle.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-ink text-warm">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <p className="text-xs font-bold uppercase text-gold">Déroulé type</p>
            <h2 className="text-balance mt-4 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
              De l'objectif à l'autonomie.
            </h2>
            <p className="mt-5 max-w-md leading-7 text-warm/65">
              Le contenu exact dépendra de l'offre et du public. Ce parcours donne une base claire à personnaliser.
            </p>
          </div>
          <ol className="border-t border-warm/15">
            {siteContent.methodSteps.map((step, index) => (
              <li key={step} className="grid grid-cols-[3rem_1fr_auto] items-center gap-4 border-b border-warm/15 py-6">
                <span className="font-serif text-2xl text-gold">0{index + 1}</span>
                <span className="text-lg font-semibold">{step}</span>
                {index < siteContent.methodSteps.length - 1 ? (
                  <ArrowDown aria-hidden="true" className="text-warm/35" size={18} />
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:py-24 lg:grid-cols-2 lg:items-center">
          <h2 className="text-balance font-serif text-4xl font-semibold leading-tight sm:text-5xl">
            Le but n'est pas de jouer un rôle, mais de trouver une présence plus juste.
          </h2>
          <p className="text-lg leading-8 text-ink/65">
            Les outils de la scène servent à mieux observer ses habitudes, élargir ses possibilités et prendre appui sur ce qui fonctionne déjà. La méthode définitive sera enrichie avec les mots et les exercices propres au formateur.
          </p>
        </div>
      </section>

      <CtaBand
        title="Mettre la méthode au service de votre objectif."
        text="Chaque accompagnement commence par une compréhension précise du contexte et de la situation de prise de parole."
      />
    </>
  );
}
