import type { Metadata } from "next";
import { ArrowDown, Ear, Move, Waves } from "lucide-react";
import { CtaBand } from "@/components/ui/cta-band";
import { PageHero } from "@/components/ui/page-hero";
import { getContent } from "@/lib/content-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Méthode pédagogique",
  description: "Une pédagogie par l'expérience pour travailler voix, corps, présence et confiance."
};

const principleIcons = [Move, Waves, Ear];

export default async function MethodPage() {
  const content = await getContent();
  const { shared, methodePedagogique } = content;

  return (
    <>
      <PageHero
        eyebrow="Méthode pédagogique"
        title={methodePedagogique.heroTitle}
        description={methodePedagogique.heroDescription}
      />

      <section className="bg-warm">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
          <div className="grid gap-px bg-ink/15 md:grid-cols-3">
            {shared.principles.map((principle, index) => {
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
            <p className="text-xs font-bold uppercase text-gold">{methodePedagogique.derouleEyebrow}</p>
            <h2 className="text-balance mt-4 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
              {methodePedagogique.derouleTitle}
            </h2>
            <p className="mt-5 max-w-md leading-7 text-warm/65">
              {methodePedagogique.derouleText}
            </p>
          </div>
          <ol className="border-t border-warm/15">
            {shared.methodSteps.map((step, index) => (
              <li key={step} className="grid grid-cols-[3rem_1fr_auto] items-center gap-4 border-b border-warm/15 py-6">
                <span className="font-serif text-2xl text-gold">0{index + 1}</span>
                <span className="text-lg font-semibold">{step}</span>
                {index < shared.methodSteps.length - 1 ? (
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
            {methodePedagogique.autonomieTitle}
          </h2>
          <p className="text-lg leading-8 text-ink/65">
            {methodePedagogique.autonomieText}
          </p>
        </div>
      </section>

      <CtaBand title={methodePedagogique.ctaTitle} text={methodePedagogique.ctaText} />
    </>
  );
}
