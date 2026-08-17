import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { TemporaryNote } from "@/components/ui/temporary-note";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Politique de confidentialité et informations RGPD."
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Données personnelles"
        title="Politique de confidentialité"
        description="Cette page explique quelles données sont collectées, pourquoi elles le sont et comment exercer ses droits."
      />
      <section className="bg-warm">
        <div className="prose-readable mx-auto grid max-w-4xl gap-10 px-5 py-16 sm:py-24">
          <TemporaryNote>
            Le responsable du traitement, la durée de conservation et les sous-traitants devront être confirmés avant la mise en production.
          </TemporaryNote>

          <section>
            <h2 className="font-serif text-3xl font-semibold text-burgundy">Responsable du traitement</h2>
            <p className="mt-4 leading-7 text-ink/65">Identité, coordonnées postales et adresse de contact RGPD : <strong>à compléter</strong>.</p>
          </section>

          <section>
            <h2 className="font-serif text-3xl font-semibold text-burgundy">Formulaire de contact</h2>
            <p className="mt-4 leading-7 text-ink/65">
              Le formulaire recueille le nom, l'adresse e-mail, l'objet et le contenu du message. Ces données servent uniquement à comprendre la demande et à y répondre. Les champs obligatoires sont signalés dans le formulaire.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl font-semibold text-burgundy">Base légale et destinataires</h2>
            <p className="mt-4 leading-7 text-ink/65">
              Le traitement repose sur le consentement donné lors de l'envoi. Les données sont destinées au formateur et aux prestataires techniques strictement nécessaires à l'acheminement du message. Le prestataire d'e-mail sera indiqué après sa sélection.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl font-semibold text-burgundy">Durée de conservation</h2>
            <p className="mt-4 leading-7 text-ink/65">La durée appliquée aux demandes de contact est <strong>à définir et à documenter</strong> avant la mise en ligne.</p>
          </section>

          <section>
            <h2 className="font-serif text-3xl font-semibold text-burgundy">Vos droits</h2>
            <p className="mt-4 leading-7 text-ink/65">
              Vous pouvez demander l'accès, la rectification ou l'effacement de vos données, la limitation du traitement, ou retirer votre consentement. L'adresse permettant d'exercer ces droits sera ajoutée après confirmation. Vous pouvez également saisir la CNIL.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl font-semibold text-burgundy">Cookies et mesure d'audience</h2>
            <p className="mt-4 leading-7 text-ink/65">
              Aucun outil de mesure d'audience n'est activé dans la version actuelle. Si un service nécessitant un consentement est ajouté, son fonctionnement et le choix de l'utilisateur seront documentés ici.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl font-semibold text-burgundy">Sécurité</h2>
            <p className="mt-4 leading-7 text-ink/65">
              Le site limite les données collectées et met en place des mesures de validation, de limitation des envois et de protection contre les soumissions automatisées. Les échanges seront chiffrés par HTTPS en production.
            </p>
          </section>
        </div>
      </section>
    </>
  );
}
