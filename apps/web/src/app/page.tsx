import { ArrowRight, ArrowUpRight, Check, Mic2, Move, Sparkles, Waves } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/ui/cta-band";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteContent } from "@/content/fr/site";

const benefitIcons = [Mic2, Waves, Sparkles, Move];

export default function HomePage() {
  return (
    <>
      <section className="relative flex min-h-[calc(100svh-94px)] items-center overflow-hidden bg-ink sm:min-h-[72svh]">
        <Image
          src="/images/hero-atelier-temporaire.jpg"
          alt="Exercice collectif de prise de parole dans un studio de répétition"
          fill
          priority
          loading="eager"
          sizes="100vw"
          className="object-cover object-[68%_center]"
        />
        <div className="absolute inset-0 bg-ink/65" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-10 text-warm sm:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase text-gold">
              Théâtre · communication orale · transmission
            </p>
            <h1 className="text-balance mt-5 font-serif text-[2.75rem] font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
              {siteContent.promise}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-warm/80 sm:text-xl sm:leading-8">
              {siteContent.shortIntro}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] bg-burgundy px-5 font-semibold text-white transition hover:bg-warm hover:text-ink"
              >
                Prendre contact
                <ArrowUpRight aria-hidden="true" size={18} />
              </Link>
              <Link
                href="/formations-ateliers"
                className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] border border-warm/45 bg-ink/20 px-5 font-semibold text-warm transition hover:bg-warm hover:text-ink"
              >
                Découvrir les formations
                <ArrowRight aria-hidden="true" size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-ink/10 bg-warm">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 py-8 md:grid-cols-4">
          {siteContent.benefits.map((benefit, index) => {
            const Icon = benefitIcons[index];
            return (
              <div
                key={benefit}
                className="flex min-h-28 flex-col justify-between gap-4 border-ink/10 px-4 py-3 odd:border-r md:border-r md:last:border-r-0"
              >
                <Icon aria-hidden="true" className="text-terracotta" size={23} strokeWidth={1.8} />
                <p className="max-w-[14rem] text-sm font-semibold leading-5 sm:text-base">{benefit}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-warm">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
          <SectionHeading
            eyebrow="Formations et ateliers"
            title="Une parole qui se travaille dans le concret."
            description="Trois formats provisoires structurent aujourd'hui l'offre. Leurs durées, publics et modalités seront précisés avec le formateur."
            action={
              <Link
                href="/formations-ateliers"
                className="focus-ring inline-flex items-center gap-2 font-semibold text-burgundy hover:text-ink"
              >
                Voir toutes les formations
                <ArrowRight aria-hidden="true" size={18} />
              </Link>
            }
          />
          <div className="mt-12 grid border-y border-ink/15 md:grid-cols-3">
            {siteContent.offers.map((offer, index) => (
              <article
                key={offer.title}
                className="border-b border-ink/15 px-1 py-8 md:border-b-0 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-bold uppercase text-terracotta">{offer.eyebrow}</p>
                  <span aria-hidden="true" className="font-serif text-xl text-ink/65">0{index + 1}</span>
                </div>
                <h3 className="text-balance mt-5 font-serif text-3xl font-semibold leading-tight text-burgundy">
                  {offer.title}
                </h3>
                <p className="mt-4 leading-7 text-ink/65">{offer.summary}</p>
                <p className="mt-6 text-sm font-semibold text-ink/75">{offer.format}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <p className="text-xs font-bold uppercase text-burgundy">Une pédagogie incarnée</p>
            <h2 className="text-balance mt-4 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
              Le théâtre comme laboratoire de la parole.
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-ink/65">
              La voix, le corps, l'écoute et l'intention deviennent des outils concrets pour progresser dans un cadre exigeant et accessible.
            </p>
            <Link
              href="/methode-pedagogique"
              className="focus-ring mt-7 inline-flex items-center gap-2 font-semibold text-burgundy hover:text-ink"
            >
              Comprendre la méthode
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
          <ol className="border-t border-ink/15">
            {siteContent.methodSteps.map((step, index) => (
              <li key={step} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-ink/15 py-6">
                <span className="font-serif text-2xl text-burgundy">0{index + 1}</span>
                <span className="self-center text-lg font-semibold">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-warm">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase text-terracotta">À propos</p>
            <h2 className="text-balance mt-4 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
              Une pratique à la rencontre de la scène et de la transmission.
            </h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-ink/65">
              Le parcours, les expériences et la personnalité du formateur donneront sa singularité à cette page. La structure est prête à accueillir une biographie courte, des repères professionnels et sa vision de l'accompagnement.
            </p>
            <ul className="mt-7 grid gap-3 text-sm font-semibold sm:grid-cols-2">
              {["Écoute", "Mise en pratique", "Retours personnalisés", "Progression concrète"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check aria-hidden="true" className="text-sage" size={18} />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/a-propos"
              className="focus-ring mt-8 inline-flex items-center gap-2 font-semibold text-burgundy hover:text-ink"
            >
              Découvrir le parcours
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-ivory">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:py-20">
          <SectionHeading
            eyebrow="Contextes d'accompagnement"
            title="Des besoins différents, un même travail de présence."
            description="Les références nominatives seront ajoutées après accord. La V1 présente uniquement des contextes génériques, sans inventer de témoignages."
          />
          <div className="mt-10 grid gap-px bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
            {siteContent.audienceContexts.map((context) => (
              <div key={context} className="min-h-32 bg-warm p-5">
                <p className="font-serif text-xl font-semibold leading-snug text-burgundy">{context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Votre prise de parole mérite un accompagnement sur mesure."
        text="Un premier échange permet de préciser le contexte, le public et le format le plus pertinent."
      />
    </>
  );
}
