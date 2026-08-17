import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { siteContent } from "@/content/fr/site";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-ink text-warm">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-serif text-3xl font-semibold">
            {siteContent.brandName}
          </p>
          <p className="mt-4 max-w-md text-sm leading-6 text-warm/65">
            Formation théâtrale, communication orale et prise de parole en public.
            Le nom et les informations professionnelles seront confirmés avant publication.
          </p>
          <Link
            href="/contact"
            className="focus-ring mt-6 inline-flex items-center gap-2 font-semibold text-warm transition hover:text-gold"
          >
            Parlons de votre besoin
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase text-warm/45">
            Navigation
          </p>
          <div className="mt-4 grid gap-3 text-sm text-warm/75">
            <Link className="hover:text-white" href="/a-propos">À propos</Link>
            <Link href="/formations-ateliers">Formations</Link>
            <Link href="/methode-pedagogique">Méthode</Link>
            <Link href="/references-temoignages">Références</Link>
            <Link href="/galerie">Galerie</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase text-warm/45">
            Informations
          </p>
          <div className="mt-4 grid gap-3 text-sm text-warm/75">
            <Link href="/mentions-legales">Mentions légales</Link>
            <Link href="/politique-confidentialite">
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-warm/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-warm/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteContent.brandName}</p>
          <p>Site en cours de finalisation</p>
        </div>
      </div>
    </footer>
  );
}
