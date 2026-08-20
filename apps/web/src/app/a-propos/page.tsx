import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/ui/cta-band";
import { PageHero } from "@/components/ui/page-hero";
import { TemporaryNote } from "@/components/ui/temporary-note";
import { getContent } from "@/lib/content-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "À propos",
  description: "Parcours et approche du formateur en théâtre et prise de parole."
};

export default async function AboutPage() {
  const content = await getContent();
  const { aPropos } = content;

  return (
    <>
      <PageHero
        eyebrow="À propos"
        title={aPropos.heroTitle}
        description={aPropos.heroDescription}
      />

      <section className="bg-warm">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[0.42fr_0.58fr] lg:items-start">
          <figure>
            <div className="relative aspect-[3/4] overflow-hidden bg-ink">
              <Image
                src="/images/eric-moscardo-portrait.jpg"
                alt="Portrait d'Eric Moscardo"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs text-ink/65">Photo : © Alexia Sanchis</figcaption>
          </figure>
          <div>
            <p className="text-xs font-bold uppercase text-terracotta">{aPropos.parcoursEyebrow}</p>
            <h2 className="text-balance mt-4 font-serif text-4xl font-semibold leading-tight">
              {aPropos.parcoursTitle}
            </h2>
            <div className="prose-readable mt-6 grid gap-6 text-lg leading-8 text-ink/65">
              <p>{aPropos.parcoursParagraph1}</p>
              <p>{aPropos.parcoursParagraph2}</p>
              <TemporaryNote>{aPropos.parcoursNote}</TemporaryNote>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-ivory">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
          <p className="text-xs font-bold uppercase text-terracotta">{aPropos.valeursEyebrow}</p>
          <h2 className="text-balance mt-4 max-w-3xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">
            {aPropos.valeursTitle}
          </h2>
          <div className="mt-12 grid border-y border-ink/15 md:grid-cols-2">
            {aPropos.values.map(({ title, text }, index) => (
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

      <CtaBand title={aPropos.ctaTitle} text={aPropos.ctaText} />
    </>
  );
}
