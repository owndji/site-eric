import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { TemporaryNote } from "@/components/ui/temporary-note";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site."
};

const editorFields = [
  "Nom ou raison sociale",
  "Statut juridique",
  "Adresse professionnelle",
  "SIREN / SIRET",
  "RCS, capital social et TVA si applicables",
  "Adresse e-mail et téléphone professionnels"
];

export default function LegalNoticePage() {
  return (
    <>
      <PageHero
        eyebrow="Informations légales"
        title="Mentions légales"
        description="Les informations identifiant l'éditeur et l'hébergeur seront complétées avant l'ouverture publique du site."
      />
      <section className="bg-warm">
        <div className="prose-readable mx-auto grid max-w-4xl gap-10 px-5 py-16 sm:py-24">
          <TemporaryNote>
            Cette page est une trame de travail. Les champs signalés doivent être renseignés et validés avant la mise en ligne.
          </TemporaryNote>

          <section>
            <h2 className="font-serif text-3xl font-semibold text-burgundy">Éditeur du site</h2>
            <ul className="mt-5 grid gap-2 text-ink/65">
              {editorFields.map((field) => <li key={field}>{field} : <strong>à compléter</strong></li>)}
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-3xl font-semibold text-burgundy">Direction de la publication</h2>
            <p className="mt-4 leading-7 text-ink/65">Nom du responsable de la publication : <strong>à compléter</strong>.</p>
          </section>

          <section>
            <h2 className="font-serif text-3xl font-semibold text-burgundy">Hébergement</h2>
            <p className="mt-4 leading-7 text-ink/65">
              Nom de l'hébergeur, raison sociale, adresse et coordonnées : <strong>à compléter après le choix de l'hébergement</strong>.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl font-semibold text-burgundy">Propriété intellectuelle</h2>
            <p className="mt-4 leading-7 text-ink/65">
              Les textes, photographies, vidéos, éléments graphiques et autres contenus du site ne peuvent être reproduits ou réutilisés sans l'autorisation de leurs titulaires, sauf exception prévue par la loi.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl font-semibold text-burgundy">Crédits</h2>
            <p className="mt-4 leading-7 text-ink/65">Crédits photographiques, conception et réalisation : <strong>à compléter</strong>.</p>
          </section>
        </div>
      </section>
    </>
  );
}
