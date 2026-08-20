"use client";

import type { SiteContentData } from "@site-eric/validators";
import { AlertCircle, CheckCircle2, LoaderCircle } from "lucide-react";
import { ChangeEvent, ReactNode, useState } from "react";

type FieldPath = (string | number)[];
type SaveState = "idle" | "saving" | "success" | "error";

function getIn(obj: unknown, path: FieldPath): string {
  return path.reduce<unknown>((acc, key) => {
    if (acc && typeof acc === "object") return (acc as Record<string | number, unknown>)[key];
    return undefined;
  }, obj) as string;
}

function setIn(obj: SiteContentData, path: FieldPath, value: string): SiteContentData {
  const clone = structuredClone(obj) as unknown as Record<string, unknown>;
  let cursor: Record<string, unknown> = clone;
  for (let i = 0; i < path.length - 1; i += 1) {
    cursor = cursor[path[i]] as Record<string, unknown>;
  }
  cursor[path[path.length - 1]] = value;
  return clone as unknown as SiteContentData;
}

function Field({
  path,
  label,
  content,
  onChange,
  maxLength,
  multiline
}: {
  path: FieldPath;
  label: string;
  content: SiteContentData;
  onChange: (path: FieldPath, value: string) => void;
  maxLength?: number;
  multiline?: boolean;
}) {
  const value = getIn(content, path) ?? "";
  const inputId = path.join("-");

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    onChange(path, event.target.value);
  }

  return (
    <label className="grid gap-1.5" htmlFor={inputId}>
      <span className="text-xs font-semibold uppercase tracking-wide text-ink/65">{label}</span>
      {multiline ? (
        <textarea
          id={inputId}
          className="focus-ring min-h-24 w-full resize-y rounded-[3px] border border-ink/20 bg-warm px-3 py-2 text-sm leading-6 text-ink"
          value={value}
          maxLength={maxLength}
          onChange={handleChange}
        />
      ) : (
        <input
          id={inputId}
          type="text"
          className="focus-ring w-full rounded-[3px] border border-ink/20 bg-warm px-3 py-2 text-sm text-ink"
          value={value}
          maxLength={maxLength}
          onChange={handleChange}
        />
      )}
    </label>
  );
}

function ColorField({
  path,
  label,
  content,
  onChange
}: {
  path: FieldPath;
  label: string;
  content: SiteContentData;
  onChange: (path: FieldPath, value: string) => void;
}) {
  const value = getIn(content, path) || "#000000";
  const inputId = path.join("-");

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange(path, event.target.value);
  }

  return (
    <label className="grid gap-1.5" htmlFor={inputId}>
      <span className="text-xs font-semibold uppercase tracking-wide text-ink/65">{label}</span>
      <span className="flex items-center gap-3">
        <input
          id={inputId}
          type="color"
          className="focus-ring size-11 shrink-0 cursor-pointer rounded-[3px] border border-ink/20 bg-warm p-1"
          value={value}
          onChange={handleChange}
        />
        <input
          type="text"
          aria-label={`${label} (code hexadecimal)`}
          className="focus-ring w-28 rounded-[3px] border border-ink/20 bg-warm px-3 py-2 text-sm uppercase text-ink"
          value={value}
          maxLength={7}
          onChange={handleChange}
        />
      </span>
    </label>
  );
}

function Section({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <details open className="border border-ink/15 bg-ivory p-5 sm:p-6">
      <summary className="focus-ring cursor-pointer font-serif text-xl font-semibold text-burgundy">{title}</summary>
      {description ? <p className="mt-2 text-sm text-ink/65">{description}</p> : null}
      <div className="mt-5 grid gap-5">{children}</div>
    </details>
  );
}

export function ContentEditor({ initialContent }: { initialContent: SiteContentData }) {
  const [content, setContent] = useState(initialContent);
  const [status, setStatus] = useState<SaveState>("idle");
  const [feedback, setFeedback] = useState("");

  function handleChange(path: FieldPath, value: string) {
    setContent((prev) => setIn(prev, path, value));
  }

  async function handleSave() {
    setStatus("saving");
    setFeedback("");

    try {
      const response = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content)
      });

      const payload = (await response.json().catch(() => null)) as { message?: string } | null;

      if (response.ok) {
        setStatus("success");
        setFeedback(payload?.message ?? "Contenu enregistré.");
        return;
      }

      setStatus("error");
      setFeedback(payload?.message ?? "Impossible d'enregistrer le contenu.");
    } catch {
      setStatus("error");
      setFeedback("La connexion a échoué. Vérifiez votre accès internet puis réessayez.");
    }
  }

  return (
    <div className="grid gap-6">
      <div className="sticky top-[73px] z-10 -mx-5 flex flex-wrap items-center gap-4 border-b border-ink/15 bg-warm/95 px-5 py-4 backdrop-blur-md sm:mx-0 sm:border sm:px-6">
        <button
          type="button"
          onClick={handleSave}
          disabled={status === "saving"}
          className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-[4px] bg-burgundy px-5 font-semibold text-white transition hover:bg-ink disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "saving" ? <LoaderCircle aria-hidden="true" className="animate-spin" size={18} /> : null}
          {status === "saving" ? "Enregistrement..." : "Enregistrer les modifications"}
        </button>
        <p className="text-xs text-ink/65">
          Les modifications s'appliquent à tout le site dès l'enregistrement, sans redémarrage.
        </p>
        <div aria-live="polite" aria-atomic="true" className="w-full sm:w-auto">
          {feedback ? (
            <div
              role={status === "error" ? "alert" : "status"}
              className={`flex items-center gap-2 px-3 py-2 text-sm ${
                status === "success" ? "bg-mist text-ink" : "bg-burgundy/10 text-burgundy"
              }`}
            >
              {status === "success" ? (
                <CheckCircle2 aria-hidden="true" size={16} />
              ) : (
                <AlertCircle aria-hidden="true" size={16} />
              )}
              {feedback}
            </div>
          ) : null}
        </div>
      </div>

      <Section
        title="Couleurs"
        description="S'appliquent a tout le site des l'enregistrement. Les 4 premieres (ivoire, blanc chaud, encre, sauge) sont les fonds et textes principaux : les modifier fortement peut nuire a la lisibilite."
      >
        <div className="grid gap-5 sm:grid-cols-3">
          <ColorField path={["colors", "ivory"]} label="Ivoire (fond secondaire)" content={content} onChange={handleChange} />
          <ColorField path={["colors", "warm"]} label="Blanc chaud (fond principal)" content={content} onChange={handleChange} />
          <ColorField path={["colors", "ink"]} label="Encre (texte principal)" content={content} onChange={handleChange} />
          <ColorField path={["colors", "burgundy"]} label="Bordeaux (accent principal)" content={content} onChange={handleChange} />
          <ColorField path={["colors", "terracotta"]} label="Terracotta (accent secondaire)" content={content} onChange={handleChange} />
          <ColorField path={["colors", "copper"]} label="Cuivre" content={content} onChange={handleChange} />
          <ColorField path={["colors", "sage"]} label="Sauge" content={content} onChange={handleChange} />
          <ColorField path={["colors", "mist"]} label="Brume" content={content} onChange={handleChange} />
          <ColorField path={["colors", "gold"]} label="Or" content={content} onChange={handleChange} />
        </div>
      </Section>

      <Section title="Général (en-tête, pied de page)">
        <Field path={["global", "brandName"]} label="Nom de la marque" content={content} onChange={handleChange} maxLength={120} />
        <Field path={["global", "brandStatus"]} label="Statut du nom (ex : provisoire)" content={content} onChange={handleChange} maxLength={120} />
        <Field path={["global", "headerTagline"]} label="Sous-titre sous le nom (en-tête)" content={content} onChange={handleChange} maxLength={120} />
        <Field path={["global", "footerDescription"]} label="Description dans le pied de page" content={content} onChange={handleChange} maxLength={400} multiline />
        <Field path={["global", "footerBottomNote"]} label="Note en bas de page (ex : « Site en cours de finalisation »)" content={content} onChange={handleChange} maxLength={120} />
      </Section>

      <Section title="Contenus partagés" description="Utilisés sur plusieurs pages (accueil, formations, méthode, références).">
        <p className="text-sm font-semibold text-ink/80">Promesse et introduction (page d'accueil)</p>
        <Field path={["shared", "promise"]} label="Promesse (grand titre de l'accueil)" content={content} onChange={handleChange} maxLength={200} multiline />
        <Field path={["shared", "shortIntro"]} label="Introduction courte" content={content} onChange={handleChange} maxLength={400} multiline />

        <p className="mt-2 text-sm font-semibold text-ink/80">Bénéfices (bandeau sous le titre)</p>
        {content.shared.benefits.map((_, index) => (
          <Field key={index} path={["shared", "benefits", index]} label={`Bénéfice ${index + 1}`} content={content} onChange={handleChange} maxLength={80} />
        ))}

        <p className="mt-2 text-sm font-semibold text-ink/80">Offres (3 formations)</p>
        {content.shared.offers.map((_, index) => (
          <div key={index} className="grid gap-3 border-t border-ink/10 pt-4">
            <p className="text-xs font-bold uppercase text-terracotta">Offre {index + 1}</p>
            <Field path={["shared", "offers", index, "eyebrow"]} label="Catégorie" content={content} onChange={handleChange} maxLength={60} />
            <Field path={["shared", "offers", index, "title"]} label="Titre" content={content} onChange={handleChange} maxLength={120} />
            <Field path={["shared", "offers", index, "summary"]} label="Résumé" content={content} onChange={handleChange} maxLength={400} multiline />
            <Field path={["shared", "offers", index, "audience"]} label="Public visé" content={content} onChange={handleChange} maxLength={160} />
            <Field path={["shared", "offers", index, "format"]} label="Format" content={content} onChange={handleChange} maxLength={160} />
          </div>
        ))}

        <p className="mt-2 text-sm font-semibold text-ink/80">Étapes de la méthode (4 étapes)</p>
        {content.shared.methodSteps.map((_, index) => (
          <Field key={index} path={["shared", "methodSteps", index]} label={`Étape ${index + 1}`} content={content} onChange={handleChange} maxLength={120} />
        ))}

        <p className="mt-2 text-sm font-semibold text-ink/80">Principes pédagogiques (3 principes)</p>
        {content.shared.principles.map((_, index) => (
          <div key={index} className="grid gap-3 border-t border-ink/10 pt-4">
            <Field path={["shared", "principles", index, "title"]} label={`Principe ${index + 1} — titre`} content={content} onChange={handleChange} maxLength={120} />
            <Field path={["shared", "principles", index, "text"]} label={`Principe ${index + 1} — texte`} content={content} onChange={handleChange} maxLength={600} multiline />
          </div>
        ))}

        <p className="mt-2 text-sm font-semibold text-ink/80">Contextes d'accompagnement (4 contextes)</p>
        {content.shared.audienceContexts.map((_, index) => (
          <Field key={index} path={["shared", "audienceContexts", index]} label={`Contexte ${index + 1}`} content={content} onChange={handleChange} maxLength={80} />
        ))}

        <p className="mt-2 text-sm font-semibold text-ink/80">Questions fréquentes (3 questions)</p>
        {content.shared.faq.map((_, index) => (
          <div key={index} className="grid gap-3 border-t border-ink/10 pt-4">
            <Field path={["shared", "faq", index, "question"]} label={`Question ${index + 1}`} content={content} onChange={handleChange} maxLength={200} />
            <Field path={["shared", "faq", index, "answer"]} label={`Réponse ${index + 1}`} content={content} onChange={handleChange} maxLength={600} multiline />
          </div>
        ))}
      </Section>

      <Section title="Page d'accueil">
        <Field path={["home", "heroEyebrow"]} label="Ligne au-dessus du grand titre" content={content} onChange={handleChange} maxLength={120} />
        <Field path={["home", "offersSectionEyebrow"]} label="Section formations — catégorie" content={content} onChange={handleChange} maxLength={80} />
        <Field path={["home", "offersSectionTitle"]} label="Section formations — titre" content={content} onChange={handleChange} maxLength={160} />
        <Field path={["home", "offersSectionDescription"]} label="Section formations — description" content={content} onChange={handleChange} maxLength={400} multiline />
        <Field path={["home", "methodSectionEyebrow"]} label="Section méthode — catégorie" content={content} onChange={handleChange} maxLength={80} />
        <Field path={["home", "methodSectionTitle"]} label="Section méthode — titre" content={content} onChange={handleChange} maxLength={160} />
        <Field path={["home", "methodSectionText"]} label="Section méthode — texte" content={content} onChange={handleChange} maxLength={400} multiline />
        <Field path={["home", "aboutSectionEyebrow"]} label="Section à propos — catégorie" content={content} onChange={handleChange} maxLength={80} />
        <Field path={["home", "aboutSectionTitle"]} label="Section à propos — titre" content={content} onChange={handleChange} maxLength={160} />
        <Field path={["home", "aboutSectionText"]} label="Section à propos — texte" content={content} onChange={handleChange} maxLength={600} multiline />
        {content.home.aboutChecklist.map((_, index) => (
          <Field key={index} path={["home", "aboutChecklist", index]} label={`Liste à propos — item ${index + 1}`} content={content} onChange={handleChange} maxLength={60} />
        ))}
        <Field path={["home", "contextsSectionEyebrow"]} label="Section contextes — catégorie" content={content} onChange={handleChange} maxLength={80} />
        <Field path={["home", "contextsSectionTitle"]} label="Section contextes — titre" content={content} onChange={handleChange} maxLength={160} />
        <Field path={["home", "contextsSectionDescription"]} label="Section contextes — description" content={content} onChange={handleChange} maxLength={400} multiline />
        <Field path={["home", "ctaTitle"]} label="Bandeau final — titre" content={content} onChange={handleChange} maxLength={200} />
        <Field path={["home", "ctaText"]} label="Bandeau final — texte" content={content} onChange={handleChange} maxLength={400} multiline />
      </Section>

      <Section title="Page « À propos »">
        <Field path={["aPropos", "heroTitle"]} label="Titre principal" content={content} onChange={handleChange} maxLength={200} />
        <Field path={["aPropos", "heroDescription"]} label="Description sous le titre" content={content} onChange={handleChange} maxLength={400} multiline />
        <Field path={["aPropos", "parcoursEyebrow"]} label="Section parcours — catégorie" content={content} onChange={handleChange} maxLength={80} />
        <Field path={["aPropos", "parcoursTitle"]} label="Section parcours — titre" content={content} onChange={handleChange} maxLength={160} />
        <Field path={["aPropos", "parcoursParagraph1"]} label="Section parcours — paragraphe 1" content={content} onChange={handleChange} maxLength={600} multiline />
        <Field path={["aPropos", "parcoursParagraph2"]} label="Section parcours — paragraphe 2" content={content} onChange={handleChange} maxLength={600} multiline />
        <Field path={["aPropos", "parcoursNote"]} label="Note provisoire (encadré)" content={content} onChange={handleChange} maxLength={400} multiline />
        <Field path={["aPropos", "valeursEyebrow"]} label="Section valeurs — catégorie" content={content} onChange={handleChange} maxLength={80} />
        <Field path={["aPropos", "valeursTitle"]} label="Section valeurs — titre" content={content} onChange={handleChange} maxLength={200} />
        {content.aPropos.values.map((_, index) => (
          <div key={index} className="grid gap-3 border-t border-ink/10 pt-4">
            <Field path={["aPropos", "values", index, "title"]} label={`Valeur ${index + 1} — titre`} content={content} onChange={handleChange} maxLength={120} />
            <Field path={["aPropos", "values", index, "text"]} label={`Valeur ${index + 1} — texte`} content={content} onChange={handleChange} maxLength={600} multiline />
          </div>
        ))}
        <Field path={["aPropos", "ctaTitle"]} label="Bandeau final — titre" content={content} onChange={handleChange} maxLength={200} />
        <Field path={["aPropos", "ctaText"]} label="Bandeau final — texte" content={content} onChange={handleChange} maxLength={400} multiline />
      </Section>

      <Section title="Page « Formations et ateliers »">
        <Field path={["formationsAteliers", "heroTitle"]} label="Titre principal" content={content} onChange={handleChange} maxLength={200} />
        <Field path={["formationsAteliers", "heroDescription"]} label="Description sous le titre" content={content} onChange={handleChange} maxLength={400} multiline />
        <Field path={["formationsAteliers", "noteText"]} label="Note provisoire (encadré)" content={content} onChange={handleChange} maxLength={400} multiline />
        <Field path={["formationsAteliers", "surMesureEyebrow"]} label="Section sur mesure — catégorie" content={content} onChange={handleChange} maxLength={80} />
        <Field path={["formationsAteliers", "surMesureTitle"]} label="Section sur mesure — titre" content={content} onChange={handleChange} maxLength={160} />
        <Field path={["formationsAteliers", "surMesureText"]} label="Section sur mesure — texte" content={content} onChange={handleChange} maxLength={400} multiline />
        {content.formationsAteliers.checklist.map((_, index) => (
          <Field key={index} path={["formationsAteliers", "checklist", index]} label={`Liste sur mesure — item ${index + 1}`} content={content} onChange={handleChange} maxLength={80} />
        ))}
        <Field path={["formationsAteliers", "faqEyebrow"]} label="Section FAQ — catégorie" content={content} onChange={handleChange} maxLength={80} />
        <Field path={["formationsAteliers", "faqTitle"]} label="Section FAQ — titre" content={content} onChange={handleChange} maxLength={160} />
        <Field path={["formationsAteliers", "ctaTitle"]} label="Bandeau final — titre" content={content} onChange={handleChange} maxLength={200} />
        <Field path={["formationsAteliers", "ctaText"]} label="Bandeau final — texte" content={content} onChange={handleChange} maxLength={400} multiline />
        <Field path={["formationsAteliers", "ctaLabel"]} label="Bandeau final — libellé du bouton" content={content} onChange={handleChange} maxLength={80} />
      </Section>

      <Section title="Page « Méthode pédagogique »">
        <Field path={["methodePedagogique", "heroTitle"]} label="Titre principal" content={content} onChange={handleChange} maxLength={200} />
        <Field path={["methodePedagogique", "heroDescription"]} label="Description sous le titre" content={content} onChange={handleChange} maxLength={400} multiline />
        <Field path={["methodePedagogique", "derouleEyebrow"]} label="Section déroulé — catégorie" content={content} onChange={handleChange} maxLength={80} />
        <Field path={["methodePedagogique", "derouleTitle"]} label="Section déroulé — titre" content={content} onChange={handleChange} maxLength={160} />
        <Field path={["methodePedagogique", "derouleText"]} label="Section déroulé — texte" content={content} onChange={handleChange} maxLength={400} multiline />
        <Field path={["methodePedagogique", "autonomieTitle"]} label="Section finale — titre" content={content} onChange={handleChange} maxLength={200} multiline />
        <Field path={["methodePedagogique", "autonomieText"]} label="Section finale — texte" content={content} onChange={handleChange} maxLength={600} multiline />
        <Field path={["methodePedagogique", "ctaTitle"]} label="Bandeau final — titre" content={content} onChange={handleChange} maxLength={200} />
        <Field path={["methodePedagogique", "ctaText"]} label="Bandeau final — texte" content={content} onChange={handleChange} maxLength={400} multiline />
      </Section>

      <Section title="Page « Références et témoignages »" description="Chaque témoignage doit avoir l'autorisation de publication de son auteur.">
        <Field path={["referencesTemoignages", "heroTitle"]} label="Titre principal" content={content} onChange={handleChange} maxLength={200} />
        <Field path={["referencesTemoignages", "heroDescription"]} label="Description sous le titre" content={content} onChange={handleChange} maxLength={400} multiline />
        <Field path={["referencesTemoignages", "introText"]} label="Texte d'introduction" content={content} onChange={handleChange} maxLength={400} multiline />
        <p className="mt-2 text-sm font-semibold text-ink/80">Témoignages (8)</p>
        {content.referencesTemoignages.testimonials.map((_, index) => (
          <div key={index} className="grid gap-3 border-t border-ink/10 pt-4">
            <p className="text-xs font-bold uppercase text-terracotta">Témoignage {index + 1}</p>
            <Field path={["referencesTemoignages", "testimonials", index, "quote"]} label="Texte du témoignage" content={content} onChange={handleChange} maxLength={1200} multiline />
            <Field path={["referencesTemoignages", "testimonials", index, "author"]} label="Prénom / nom" content={content} onChange={handleChange} maxLength={120} />
            <Field path={["referencesTemoignages", "testimonials", index, "role"]} label="Fonction / contexte" content={content} onChange={handleChange} maxLength={160} />
          </div>
        ))}
        <Field path={["referencesTemoignages", "trustedByEyebrow"]} label="Section structures — catégorie" content={content} onChange={handleChange} maxLength={80} />
        <Field path={["referencesTemoignages", "trustedByTitle"]} label="Section structures — titre" content={content} onChange={handleChange} maxLength={160} />
        {content.referencesTemoignages.trustedBy.map((_, index) => (
          <Field key={index} path={["referencesTemoignages", "trustedBy", index]} label={`Structure ${index + 1}`} content={content} onChange={handleChange} maxLength={120} />
        ))}
        <Field path={["referencesTemoignages", "ctaTitle"]} label="Bandeau final — titre" content={content} onChange={handleChange} maxLength={200} />
        <Field path={["referencesTemoignages", "ctaText"]} label="Bandeau final — texte" content={content} onChange={handleChange} maxLength={400} multiline />
        <Field path={["referencesTemoignages", "ctaLabel"]} label="Bandeau final — libellé du bouton" content={content} onChange={handleChange} maxLength={80} />
      </Section>

      <Section title="Page « Galerie »">
        <Field path={["galerie", "heroTitle"]} label="Titre principal" content={content} onChange={handleChange} maxLength={200} />
        <Field path={["galerie", "heroDescription"]} label="Description sous le titre" content={content} onChange={handleChange} maxLength={400} multiline />
        <Field path={["galerie", "noteText"]} label="Note provisoire (encadré)" content={content} onChange={handleChange} maxLength={400} multiline />
        <Field path={["galerie", "figcaption"]} label="Légende de l'image" content={content} onChange={handleChange} maxLength={200} />
        {content.galerie.items.map((_, index) => (
          <div key={index} className="grid gap-3 border-t border-ink/10 pt-4">
            <Field path={["galerie", "items", index, "title"]} label={`Bloc ${index + 1} — titre`} content={content} onChange={handleChange} maxLength={120} />
            <Field path={["galerie", "items", index, "text"]} label={`Bloc ${index + 1} — texte`} content={content} onChange={handleChange} maxLength={600} multiline />
          </div>
        ))}
        <Field path={["galerie", "ctaEyebrow"]} label="Bandeau final — catégorie" content={content} onChange={handleChange} maxLength={80} />
        <Field path={["galerie", "ctaTitle"]} label="Bandeau final — titre" content={content} onChange={handleChange} maxLength={200} />
        <Field path={["galerie", "ctaText"]} label="Bandeau final — texte" content={content} onChange={handleChange} maxLength={400} multiline />
      </Section>

      <Section title="Page « Contact »">
        <Field path={["contact", "heroTitle"]} label="Titre principal" content={content} onChange={handleChange} maxLength={200} />
        <Field path={["contact", "heroDescription"]} label="Description sous le titre" content={content} onChange={handleChange} maxLength={400} multiline />
        <Field path={["contact", "asideTitle"]} label="Titre du bloc latéral" content={content} onChange={handleChange} maxLength={120} />
        {content.contact.points.map((_, index) => (
          <div key={index} className="grid gap-3 border-t border-ink/10 pt-4">
            <Field path={["contact", "points", index, "title"]} label={`Point ${index + 1} — titre`} content={content} onChange={handleChange} maxLength={120} />
            <Field path={["contact", "points", index, "text"]} label={`Point ${index + 1} — texte`} content={content} onChange={handleChange} maxLength={600} multiline />
          </div>
        ))}
        <p className="mt-2 text-sm font-semibold text-ink/80">Coordonnées directes</p>
        <Field path={["contact", "coordinatesTitle"]} label="Titre du bloc coordonnées" content={content} onChange={handleChange} maxLength={120} />
        <Field path={["contact", "email"]} label="E-mail public" content={content} onChange={handleChange} maxLength={200} />
        <Field path={["contact", "phone"]} label="Téléphone" content={content} onChange={handleChange} maxLength={40} />
        <Field path={["contact", "city"]} label="Ville" content={content} onChange={handleChange} maxLength={120} />
        <Field path={["contact", "zones"]} label="Zones d'intervention" content={content} onChange={handleChange} maxLength={200} />
        <Field path={["contact", "remoteNote"]} label="Note sur le travail à distance" content={content} onChange={handleChange} maxLength={200} />
        <Field path={["contact", "linkedin"]} label="Lien LinkedIn" content={content} onChange={handleChange} maxLength={300} />
      </Section>

      <Section title="Page « Mentions légales »" description="Les champs « à compléter » restent visibles tant qu'ils ne sont pas remplacés.">
        <Field path={["mentionsLegales", "heroTitle"]} label="Titre principal" content={content} onChange={handleChange} maxLength={120} />
        <Field path={["mentionsLegales", "heroDescription"]} label="Description sous le titre" content={content} onChange={handleChange} maxLength={400} multiline />
        <Field path={["mentionsLegales", "noteText"]} label="Note provisoire (encadré)" content={content} onChange={handleChange} maxLength={400} multiline />
        <Field path={["mentionsLegales", "editeurTitle"]} label="Titre — Éditeur du site" content={content} onChange={handleChange} maxLength={120} />
        {content.mentionsLegales.editeurFields.map((_, index) => (
          <Field key={index} path={["mentionsLegales", "editeurFields", index]} label={`Champ éditeur ${index + 1}`} content={content} onChange={handleChange} maxLength={160} />
        ))}
        <Field path={["mentionsLegales", "directionTitle"]} label="Titre — Direction de la publication" content={content} onChange={handleChange} maxLength={120} />
        <Field path={["mentionsLegales", "directionText"]} label="Texte — Direction de la publication" content={content} onChange={handleChange} maxLength={400} multiline />
        <Field path={["mentionsLegales", "hebergementTitle"]} label="Titre — Hébergement" content={content} onChange={handleChange} maxLength={120} />
        <Field path={["mentionsLegales", "hebergementText"]} label="Texte — Hébergement" content={content} onChange={handleChange} maxLength={400} multiline />
        <Field path={["mentionsLegales", "proprieteTitle"]} label="Titre — Propriété intellectuelle" content={content} onChange={handleChange} maxLength={120} />
        <Field path={["mentionsLegales", "proprieteText"]} label="Texte — Propriété intellectuelle" content={content} onChange={handleChange} maxLength={600} multiline />
        <Field path={["mentionsLegales", "creditsTitle"]} label="Titre — Crédits" content={content} onChange={handleChange} maxLength={120} />
        <Field path={["mentionsLegales", "creditsText"]} label="Texte — Crédits" content={content} onChange={handleChange} maxLength={400} multiline />
      </Section>

      <Section title="Page « Politique de confidentialité »" description="Les champs « à compléter » restent visibles tant qu'ils ne sont pas remplacés.">
        <Field path={["politiqueConfidentialite", "heroTitle"]} label="Titre principal" content={content} onChange={handleChange} maxLength={120} />
        <Field path={["politiqueConfidentialite", "heroDescription"]} label="Description sous le titre" content={content} onChange={handleChange} maxLength={400} multiline />
        <Field path={["politiqueConfidentialite", "noteText"]} label="Note provisoire (encadré)" content={content} onChange={handleChange} maxLength={400} multiline />
        <Field path={["politiqueConfidentialite", "responsableTitle"]} label="Titre — Responsable du traitement" content={content} onChange={handleChange} maxLength={120} />
        <Field path={["politiqueConfidentialite", "responsableText"]} label="Texte — Responsable du traitement" content={content} onChange={handleChange} maxLength={400} multiline />
        <Field path={["politiqueConfidentialite", "formulaireTitle"]} label="Titre — Formulaire de contact" content={content} onChange={handleChange} maxLength={120} />
        <Field path={["politiqueConfidentialite", "formulaireText"]} label="Texte — Formulaire de contact" content={content} onChange={handleChange} maxLength={600} multiline />
        <Field path={["politiqueConfidentialite", "baseLegaleTitle"]} label="Titre — Base légale et destinataires" content={content} onChange={handleChange} maxLength={120} />
        <Field path={["politiqueConfidentialite", "baseLegaleText"]} label="Texte — Base légale et destinataires" content={content} onChange={handleChange} maxLength={600} multiline />
        <Field path={["politiqueConfidentialite", "dureeTitle"]} label="Titre — Durée de conservation" content={content} onChange={handleChange} maxLength={120} />
        <Field path={["politiqueConfidentialite", "dureeText"]} label="Texte — Durée de conservation" content={content} onChange={handleChange} maxLength={400} multiline />
        <Field path={["politiqueConfidentialite", "droitsTitle"]} label="Titre — Vos droits" content={content} onChange={handleChange} maxLength={120} />
        <Field path={["politiqueConfidentialite", "droitsText"]} label="Texte — Vos droits" content={content} onChange={handleChange} maxLength={600} multiline />
        <Field path={["politiqueConfidentialite", "cookiesTitle"]} label="Titre — Cookies et mesure d'audience" content={content} onChange={handleChange} maxLength={120} />
        <Field path={["politiqueConfidentialite", "cookiesText"]} label="Texte — Cookies et mesure d'audience" content={content} onChange={handleChange} maxLength={600} multiline />
        <Field path={["politiqueConfidentialite", "securiteTitle"]} label="Titre — Sécurité" content={content} onChange={handleChange} maxLength={120} />
        <Field path={["politiqueConfidentialite", "securiteText"]} label="Texte — Sécurité" content={content} onChange={handleChange} maxLength={600} multiline />
      </Section>
    </div>
  );
}
