import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getContent } from "@/lib/content-store";
import { ContentEditor } from "@/features/admin/content-editor";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Édition des contenus",
  robots: {
    index: false,
    follow: false
  }
};

export default async function AdminContentPage() {
  const content = await getContent();

  return (
    <section className="min-h-[70vh] bg-warm">
      <div className="mx-auto max-w-4xl px-5 py-10 sm:py-14">
        <Link href="/admin" className="focus-ring inline-flex items-center gap-2 text-sm font-semibold text-ink/65 hover:text-burgundy">
          <ArrowLeft aria-hidden="true" size={16} />
          Retour au tableau de bord
        </Link>
        <p className="mt-6 text-xs font-bold uppercase text-terracotta">Administration</p>
        <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
          Modifier les textes du site
        </h1>
        <p className="mt-4 max-w-2xl text-ink/65">
          Chaque section correspond à une page publique. Les modifications sont appliquées immédiatement à tout le
          site après l'enregistrement — pas besoin de reconstruire ou de relancer le site.
        </p>

        <div className="mt-10">
          <ContentEditor initialContent={content} />
        </div>
      </div>
    </section>
  );
}
