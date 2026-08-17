import type { Metadata } from "next";
import { CalendarDays, Mail, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { ContactForm } from "@/features/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contacter le formateur pour une demande d'atelier ou de prise de parole."
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Parlons de votre prise de parole."
        description="Quelques lignes suffisent pour présenter votre besoin. Le formateur pourra ensuite vous proposer un premier échange."
      />
      <section className="bg-warm">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[0.72fr_1.28fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-serif text-3xl font-semibold">Avant d'envoyer</h2>
            <div className="mt-7 grid gap-6">
              <div className="flex gap-4">
                <Mail aria-hidden="true" className="mt-0.5 shrink-0 text-sage" size={22} />
                <div>
                  <h3 className="font-semibold">Une demande précise</h3>
                  <p className="mt-1 text-sm leading-6 text-ink/60">Public, contexte, objectif et période envisagée.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <CalendarDays aria-hidden="true" className="mt-0.5 shrink-0 text-sage" size={22} />
                <div>
                  <h3 className="font-semibold">Un premier échange</h3>
                  <p className="mt-1 text-sm leading-6 text-ink/60">Le système de rendez-vous sera ajouté après validation de l'agenda utilisé.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <ShieldCheck aria-hidden="true" className="mt-0.5 shrink-0 text-sage" size={22} />
                <div>
                  <h3 className="font-semibold">Données protégées</h3>
                  <p className="mt-1 text-sm leading-6 text-ink/60">Les informations servent uniquement à répondre à la demande.</p>
                </div>
              </div>
            </div>
          </aside>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
