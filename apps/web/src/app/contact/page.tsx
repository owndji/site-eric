import type { Metadata } from "next";
import { CalendarDays, Globe2, Linkedin, Mail, Phone, ShieldCheck } from "lucide-react";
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

            <div className="mt-8 grid gap-4 border-t border-ink/10 pt-7">
              <h3 className="font-semibold">{contact.coordinatesTitle}</h3>
              <div className="grid gap-3 text-sm">
                <a
                  href={`mailto:${contact.email}`}
                  className="focus-ring flex items-center gap-3 text-ink/75 hover:text-burgundy"
                >
                  <Mail aria-hidden="true" className="shrink-0 text-sage" size={18} />
                  {contact.email}
                </a>
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                  className="focus-ring flex items-center gap-3 text-ink/75 hover:text-burgundy"
                >
                  <Phone aria-hidden="true" className="shrink-0 text-sage" size={18} />
                  {contact.phone}
                </a>
                <div className="flex items-center gap-3 text-ink/75">
                  <Globe2 aria-hidden="true" className="shrink-0 text-sage" size={18} />
                  {contact.city} — {contact.zones}
                </div>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring flex items-center gap-3 text-ink/75 hover:text-burgundy"
                >
                  <Linkedin aria-hidden="true" className="shrink-0 text-sage" size={18} />
                  LinkedIn
                </a>
              </div>
              <p className="text-xs text-ink/65">{contact.remoteNote}</p>
            </div>
          </aside>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
