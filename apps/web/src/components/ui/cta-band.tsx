import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

type CtaBandProps = {
  eyebrow?: string;
  title: string;
  text: string;
  label?: string;
};

export function CtaBand({
  eyebrow = "Premier échange",
  title,
  text,
  label = "Prendre contact"
}: CtaBandProps) {
  return (
    <section className="bg-sage text-warm">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 md:grid-cols-[1fr_auto] md:items-end md:py-16">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase text-gold">{eyebrow}</p>
          <h2 className="text-balance mt-3 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
            {title}
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-warm/75">{text}</p>
        </div>
        <Link
          href="/contact"
          className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] bg-warm px-5 font-semibold text-ink transition hover:bg-gold"
        >
          {label}
          <ArrowUpRight aria-hidden="true" size={18} />
        </Link>
      </div>
    </section>
  );
}
