import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { TemporaryNote } from "@/components/ui/temporary-note";
import { getContent } from "@/lib/content-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site."
};

export default async function LegalNoticePage() {
  const content = await getContent();
  const { mentionsLegales } = content;

  return (
    <>
      <PageHero
        eyebrow="Informations légales"
        title={mentionsLegales.heroTitle}
        description={mentionsLegales.heroDescription}
      />
      <section className="bg-warm">
        <div className="prose-readable mx-auto grid max-w-4xl gap-10 px-5 py-16 sm:py-24">
          <TemporaryNote>{mentionsLegales.noteText}</TemporaryNote>

          <section>
            <h2 className="font-serif text-3xl font-semibold text-burgundy">{mentionsLegales.editeurTitle}</h2>
            <ul className="mt-5 grid gap-2 text-ink/65">
              {mentionsLegales.editeurFields.map((field) => <li key={field}>{field}</li>)}
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-3xl font-semibold text-burgundy">{mentionsLegales.directionTitle}</h2>
            <p className="mt-4 leading-7 text-ink/65">{mentionsLegales.directionText}</p>
          </section>

          <section>
            <h2 className="font-serif text-3xl font-semibold text-burgundy">{mentionsLegales.hebergementTitle}</h2>
            <p className="mt-4 leading-7 text-ink/65">{mentionsLegales.hebergementText}</p>
          </section>

          <section>
            <h2 className="font-serif text-3xl font-semibold text-burgundy">{mentionsLegales.proprieteTitle}</h2>
            <p className="mt-4 leading-7 text-ink/65">{mentionsLegales.proprieteText}</p>
          </section>

          <section>
            <h2 className="font-serif text-3xl font-semibold text-burgundy">{mentionsLegales.creditsTitle}</h2>
            <p className="mt-4 leading-7 text-ink/65">{mentionsLegales.creditsText}</p>
          </section>
        </div>
      </section>
    </>
  );
}
