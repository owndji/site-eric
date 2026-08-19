import type { Metadata } from "next";
import { ArrowUpRight, Check, Clock3, Users } from "lucide-react";
import Link from "next/link";
import { CtaBand } from "@/components/ui/cta-band";
import { PageHero } from "@/components/ui/page-hero";
import { TemporaryNote } from "@/components/ui/temporary-note";
import { siteContent } from "@/content/fr/site";

export const metadata: Metadata = {
  title: "Formations et ateliers",
  description: "Formations en communication orale, prise de parole en public et présence scénique."
};

export default function WorkshopsPage() {
  return (
    <>
      <PageHero
        eyebrow="Formations et ateliers"
        title="Des formats pour gagner en aisance, clarté et impact."
        description="Des accompagnements pratiques pour mieux préparer, habiter et transmettre sa parole, en individuel ou en collectif."
      />

      <section className="bg-warm">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
          <TemporaryNote>
            Les intitulés ci-dessous structurent la maquette. Programmes, durées, tarifs et publics seront ajustés à partir des informations du client.
          </TemporaryNote>

          <div className="mt-12 grid gap-px bg-ink/15 lg:grid-cols-3">
            {siteContent.offers.map((offer, index) => (
              <article key={offer.title} className="flex min-h-[29rem] flex-col bg-ivory p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-bold uppercase text-terracotta">{offer.eyebrow}</p>
                  <span aria-hidden="true" className="font-serif text-xl text-ink/65">0{index + 1}</span>
                </div>
                <h2 className="text-balance mt-7 font-serif text-3xl font-semibold leading-tight text-burgundy">
                  {offer.title}
                </h2>
                <p className="mt-5 leading-7 text-ink/65">{offer.summary}</p>
                <div className="mt-8 grid gap-4 border-t border-ink/10 pt-6 text-sm">
                  <div className="flex gap-3">
                    <Users aria-hidden="true" className="shrink-0 text-sage" size={19} />
                    <dl>
                      <dt className="font-semibold">Public envisagé</dt>
                      <dd className="mt-1 text-ink/65">{offer.audience}</dd>
                    </dl>
                  </div>
                  <div className="flex gap-3">
                    <Clock3 aria-hidden="true" className="shrink-0 text-sage" size={19} />
                    <dl>
                      <dt className="font-semibold">Format envisagé</dt>
                      <dd className="mt-1 text-ink/65">{offer.format}</dd>
                    </dl>
                  </div>
                </div>
                <Link
                  href={`/contact?objet=${encodeURIComponent(offer.title)}`}
                  className="focus-ring mt-auto inline-flex items-center gap-2 pt-8 font-semibold text-burgundy hover:text-ink"
                >
                  Demander des informations
                  <ArrowUpRight aria-hidden="true" size={18} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-mist">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-bold uppercase text-burgundy">Format sur mesure</p>
            <h2 className="text-balance mt-4 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
              Construire un atelier autour d'un besoin réel.
            </h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-ink/65">
              Public, objectif, durée, contexte professionnel et contraintes du groupe sont clarifiés avant de proposer un déroulé adapté.
            </p>
            <ul className="mt-7 grid gap-3 text-sm font-semibold sm:grid-cols-2">
              {["Diagnostic en amont", "Objectifs partagés", "Exercices contextualisés", "Bilan et pistes de progression"].map((item) => (
                <li key={item} className="flex gap-2">
                  <Check aria-hidden="true" className="shrink-0 text-sage" size={18} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-warm">
        <div className="mx-auto max-w-5xl px-5 py-16 sm:py-24">
          <p className="text-xs font-bold uppercase text-terracotta">Questions fréquentes</p>
          <h2 className="text-balance mt-4 font-serif text-4xl font-semibold sm:text-5xl">
            Avant de commencer.
          </h2>
          <div className="mt-10 border-t border-ink/15">
            {siteContent.faq.map((item) => (
              <details key={item.question} className="group border-b border-ink/15 py-5">
                <summary className="focus-ring flex cursor-pointer list-none items-center justify-between gap-5 font-semibold">
                  {item.question}
                  <span className="text-2xl font-light text-burgundy group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="max-w-3xl pt-4 leading-7 text-ink/65">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Trouvons le format adapté à votre contexte."
        text="Décrivez votre public, votre objectif et vos contraintes. Le premier échange permettra d'orienter la proposition."
        label="Décrire mon besoin"
      />
    </>
  );
}
