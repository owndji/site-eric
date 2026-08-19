import type { Metadata } from "next";
import { Building2, GraduationCap, Presentation, UserRound } from "lucide-react";
import { CtaBand } from "@/components/ui/cta-band";
import { PageHero } from "@/components/ui/page-hero";
import { TemporaryNote } from "@/components/ui/temporary-note";
import { getContent } from "@/lib/content-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Références et témoignages",
  description: "Témoignages et contextes d'accompagnement en prise de parole."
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
          <TemporaryNote>{referencesTemoignages.noteText}</TemporaryNote>
          <div className="mt-12 grid gap-px bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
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

      <section className="border-y border-ink/10 bg-mist">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:py-24 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase text-burgundy">{referencesTemoignages.prochainementEyebrow}</p>
            <h2 className="text-balance mt-4 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
              {referencesTemoignages.prochainementTitle}
            </h2>
          </div>
          <p className="text-lg leading-8 text-ink/65">
            {referencesTemoignages.prochainementText}
          </p>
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
