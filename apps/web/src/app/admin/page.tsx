import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, CircleDashed, FileText, Images, Mail, PanelsTopLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Administration",
  robots: {
    index: false,
    follow: false
  }
};

const plannedModules = [
  {
    icon: FileText,
    title: "Pages",
    description: "Modifier les textes principaux et les informations pratiques.",
    href: "/admin/contenu",
    cta: "Modifier les textes"
  },
  { icon: PanelsTopLeft, title: "Formations", description: "Gérer les offres, publics, formats, durées et tarifs (déjà éditables dans « Pages »)." },
  { icon: Images, title: "Médias", description: "Ajouter les photos et vidéos autorisées dans la galerie." },
  { icon: Mail, title: "Demandes", description: "Suivre les messages et, plus tard, les réservations." }
];

export default function AdminPage() {
  const emailReady = Boolean(
    process.env.EMAIL_PROVIDER &&
    process.env.EMAIL_FROM &&
    process.env.EMAIL_TO &&
    (process.env.BREVO_API_KEY || process.env.RESEND_API_KEY)
  );
  const publicUrlReady = process.env.NEXT_PUBLIC_SITE_URL?.startsWith("https://") ?? false;

  return (
    <section className="min-h-[70vh] bg-warm">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:py-20">
        <p className="text-xs font-bold uppercase text-terracotta">Administration</p>
        <h1 className="text-balance mt-4 max-w-3xl font-serif text-5xl font-semibold leading-tight sm:text-6xl">
          Tableau de bord de préparation.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/65">
          L'accès est protégé. Les modules éditoriaux seront activés après validation des contenus que le client souhaite gérer lui-même.
        </p>

        <div className="mt-12 grid gap-px bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
          {plannedModules.map((module) => (
            <article key={module.title} className="min-h-56 bg-ivory p-6">
              <module.icon aria-hidden="true" className="text-sage" size={26} strokeWidth={1.7} />
              <h2 className="mt-9 font-serif text-2xl font-semibold text-burgundy">{module.title}</h2>
              <p className="mt-3 text-sm leading-6 text-ink/65">{module.description}</p>
              {module.href ? (
                <Link
                  href={module.href}
                  className="focus-ring mt-4 inline-flex items-center gap-2 text-sm font-semibold text-burgundy hover:text-ink"
                >
                  {module.cta}
                  <ArrowUpRight aria-hidden="true" size={16} />
                </Link>
              ) : null}
            </article>
          ))}
        </div>

        <section className="mt-12 border-y border-ink/15 py-8">
          <h2 className="font-serif text-3xl font-semibold">État de la configuration</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <StatusItem ready={emailReady} label="Envoi des e-mails" />
            <StatusItem ready={publicUrlReady} label="Adresse publique du site" />
            <StatusItem ready={false} label="Base de données éditoriale" />
            <StatusItem ready={false} label="Version anglaise" />
          </div>
        </section>
      </div>
    </section>
  );
}

function StatusItem({ ready, label }: { ready: boolean; label: string }) {
  return (
    <div className="flex items-center gap-3 bg-ivory px-4 py-3 text-sm font-semibold">
      {ready ? (
        <CheckCircle2 aria-hidden="true" className="text-sage" size={20} />
      ) : (
        <CircleDashed aria-hidden="true" className="text-terracotta" size={20} />
      )}
      <span>{label}</span>
      <span className="ml-auto text-xs font-normal text-ink/65">{ready ? "Prêt" : "À configurer"}</span>
    </div>
  );
}
