import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { TemporaryNote } from "@/components/ui/temporary-note";
import { getContent } from "@/lib/content-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Politique de confidentialité et informations RGPD."
};

export default async function PrivacyPage() {
  const content = await getContent();
  const { politiqueConfidentialite } = content;

  return (
    <>
      <PageHero
        eyebrow="Données personnelles"
        title={politiqueConfidentialite.heroTitle}
        description={politiqueConfidentialite.heroDescription}
      />
      <section className="bg-warm">
        <div className="prose-readable mx-auto grid max-w-4xl gap-10 px-5 py-16 sm:py-24">
          <TemporaryNote>{politiqueConfidentialite.noteText}</TemporaryNote>

          <section>
            <h2 className="font-serif text-3xl font-semibold text-burgundy">{politiqueConfidentialite.responsableTitle}</h2>
            <p className="mt-4 leading-7 text-ink/65">{politiqueConfidentialite.responsableText}</p>
          </section>

          <section>
            <h2 className="font-serif text-3xl font-semibold text-burgundy">{politiqueConfidentialite.formulaireTitle}</h2>
            <p className="mt-4 leading-7 text-ink/65">{politiqueConfidentialite.formulaireText}</p>
          </section>

          <section>
            <h2 className="font-serif text-3xl font-semibold text-burgundy">{politiqueConfidentialite.baseLegaleTitle}</h2>
            <p className="mt-4 leading-7 text-ink/65">{politiqueConfidentialite.baseLegaleText}</p>
          </section>

          <section>
            <h2 className="font-serif text-3xl font-semibold text-burgundy">{politiqueConfidentialite.dureeTitle}</h2>
            <p className="mt-4 leading-7 text-ink/65">{politiqueConfidentialite.dureeText}</p>
          </section>

          <section>
            <h2 className="font-serif text-3xl font-semibold text-burgundy">{politiqueConfidentialite.droitsTitle}</h2>
            <p className="mt-4 leading-7 text-ink/65">{politiqueConfidentialite.droitsText}</p>
          </section>

          <section>
            <h2 className="font-serif text-3xl font-semibold text-burgundy">{politiqueConfidentialite.cookiesTitle}</h2>
            <p className="mt-4 leading-7 text-ink/65">{politiqueConfidentialite.cookiesText}</p>
          </section>

          <section>
            <h2 className="font-serif text-3xl font-semibold text-burgundy">{politiqueConfidentialite.securiteTitle}</h2>
            <p className="mt-4 leading-7 text-ink/65">{politiqueConfidentialite.securiteText}</p>
          </section>
        </div>
      </section>
    </>
  );
}
