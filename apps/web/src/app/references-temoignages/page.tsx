import type { Metadata } from "next";
import { Building2, GraduationCap, Presentation, Quote, UserRound } from "lucide-react";
import { CtaBand } from "@/components/ui/cta-band";
import { PageHero } from "@/components/ui/page-hero";
import { getContent } from "@/lib/content-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Références et témoignages",
  description: "Témoignages de participants et recommandations professionnelles pour les ateliers et cours de théâtre d'Eric Moscardo."
};

const contextIcons = [Presentation, GraduationCap, UserRound, Building2];

export default async function TestimonialsPage() {
  const content = await getContent();
  const { shared, referencesTemoignages } = content;

  return (
    <>
      <PageHero
        eyebrow="Références et témoignages"
        title={referencesTemoignages.heroTitle}
        description={referencesTemoignages.heroDescription}
      />

      <section className="bg-warm">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
          <p className="max-w-2xl text-lg leading-8 text-ink/65">{referencesTemoignages.introText}</p>

          <div className="mt-10 columns-1 gap-6 sm:columns-2">
            {referencesTemoignages.testimonials.map((testimonial) => (
              <figure
                key={testimonial.author}
                className="mb-6 break-inside-avoid border border-ink/15 bg-ivory p-6"
              >
                <Quote aria-hidden="true" className="text-sage" size={22} strokeWidth={1.6} />
                <blockquote className="mt-4 leading-7 text-ink/80">
                  <p>{testimonial.quote}</p>
                </blockquote>
                <figcaption className="mt-4 text-sm">
                  <span className="font-semibold text-burgundy">{testimonial.author}</span>
                  <span className="text-ink/65"> — {testimonial.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-warm">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
          <p className="text-xs font-bold uppercase text-terracotta">{referencesTemoignages.trustedByEyebrow}</p>
          <h2 className="text-balance mt-4 max-w-3xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">
            {referencesTemoignages.trustedByTitle}
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {referencesTemoignages.trustedBy.map((name) => (
              <li
                key={name}
                className="border border-ink/15 bg-ivory px-6 py-5 font-serif text-xl font-semibold text-burgundy"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-mist">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
          <div className="grid gap-px bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
            {shared.audienceContexts.map((context, index) => {
              const Icon = contextIcons[index];
              return (
                <article key={context} className="min-h-56 bg-ivory p-6">
                  <Icon aria-hidden="true" className="text-sage" size={27} strokeWidth={1.6} />
                  <h2 className="mt-12 font-serif text-2xl font-semibold leading-snug text-burgundy">
                    {context}
                  </h2>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        title={referencesTemoignages.ctaTitle}
        text={referencesTemoignages.ctaText}
        label={referencesTemoignages.ctaLabel}
      />
    </>
  );
}
