"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteContent } from "@/content/fr/site";

const navItems = [
  { href: "/a-propos", label: "À propos" },
  { href: "/formations-ateliers", label: "Formations" },
  { href: "/methode-pedagogique", label: "Méthode" },
  { href: "/references-temoignages", label: "Références" },
  { href: "/galerie", label: "Galerie" }
];

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-warm/95 backdrop-blur-md">
      <div className="mx-auto flex h-[73px] max-w-7xl items-center justify-between gap-4 px-5">
        <Link href="/" className="focus-ring min-w-0" aria-label="Accueil" onClick={() => setIsOpen(false)}>
          <span className="block truncate font-serif text-xl font-semibold text-burgundy sm:text-2xl">
            {siteContent.brandName}
          </span>
          <span className="block text-[10px] font-semibold uppercase text-ink/70">
            Formation & prise de parole
          </span>
        </Link>
        <nav aria-label="Navigation principale" className="hidden items-center gap-5 text-sm font-medium lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`focus-ring py-2 transition hover:text-burgundy ${
                pathname === item.href ? "text-burgundy" : "text-ink/75"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="focus-ring hidden min-h-11 items-center gap-2 rounded-[4px] bg-burgundy px-4 text-sm font-semibold text-white transition hover:bg-ink sm:inline-flex"
          >
            Prendre contact
            <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
          <button
            type="button"
            className="focus-ring inline-flex size-11 items-center justify-center rounded-[4px] border border-ink/15 bg-warm lg:hidden"
            aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((current) => !current)}
          >
            {isOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
          </button>
        </div>
      </div>
      <div
        id="mobile-navigation"
        className={`${isOpen ? "grid" : "hidden"} border-t border-ink/10 bg-warm px-5 py-5 lg:hidden`}
      >
        <nav aria-label="Navigation mobile" className="mx-auto grid w-full max-w-7xl gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`focus-ring border-b border-ink/10 px-1 py-3 text-base font-semibold ${
                pathname === item.href ? "text-burgundy" : "text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="focus-ring mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-[4px] bg-burgundy px-4 font-semibold text-white"
          >
            Prendre contact
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
