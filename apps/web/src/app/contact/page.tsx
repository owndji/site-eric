import type { Metadata } from "next";
import { CalendarDays, Mail, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { ContactForm } from "@/features/contact/contact-form";
import { getContent } from "@/lib/content-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contacter le formateur pour une demande d'atelier ou de prise de parole."
};

const pointIcons = [Mail, CalendarDays, ShieldCheck];

export default async function ContactPage() {
  const content = await getContent();
  const { contact } = content;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={contact.heroTitle}
        description={contact.heroDescription}
      />
      <section className="bg-warm">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[0.72fr_1.28fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-serif text-3xl font-semibold">{contact.asideTitle}</h2>
            <div className="mt-7 grid gap-6">
              {contact.points.map(({ title, text }, index) => {
                const Icon = pointIcons[index];
                return (
                  <div key={title} className="flex gap-4">
                    <Icon aria-hidden="true" className="mt-0.5 shrink-0 text-sage" size={22} />
                    <div>
                      <h3 className="font-semibold">{title}</h3>
                      <p className="mt-1 text-sm leading-6 text-ink/65">{text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
