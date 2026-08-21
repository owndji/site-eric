import type { SiteContentData } from "@site-eric/validators";

const repeat = <T>(value: T, count: number): T[] =>
  Array.from({ length: count }, () => structuredClone(value));

/**
 * Contenu minimal mais valide au regard de siteContentSchema, pour les tests
 * de packages/db uniquement (pas du vrai contenu editorial).
 */
export function sampleContent(): SiteContentData {
  return {
    colors: {
      ivory: "#F5F1E9",
      warm: "#FCFAF6",
      ink: "#201F1D",
      burgundy: "#711F35",
      terracotta: "#A94F38",
      copper: "#C8875B",
      sage: "#61766A",
      mist: "#DCE6E1",
      gold: "#C8A04D"
    },
    global: {
      brandName: "Nom de test",
      brandStatus: "Statut de test",
      headerTagline: "Sous-titre de test",
      footerDescription: "Description de test",
      footerBottomNote: "Note de test"
    },
    shared: {
      promise: "Promesse de test",
      shortIntro: "Introduction de test",
      benefits: repeat("Bénéfice de test", 4),
      offers: repeat(
        { eyebrow: "Catégorie", title: "Titre", summary: "Résumé", audience: "Public", format: "Format" },
        3
      ),
      methodSteps: repeat("Étape de test", 4),
      principles: repeat({ title: "Principe", text: "Texte du principe" }, 3),
      audienceContexts: repeat("Contexte de test", 4),
      faq: repeat({ question: "Question de test ?", answer: "Réponse de test." }, 3)
    },
    home: {
      heroEyebrow: "Accroche",
      offersSectionEyebrow: "Catégorie",
      offersSectionTitle: "Titre",
      offersSectionDescription: "Description",
      methodSectionEyebrow: "Catégorie",
      methodSectionTitle: "Titre",
      methodSectionText: "Texte",
      aboutSectionEyebrow: "Catégorie",
      aboutSectionTitle: "Titre",
      aboutSectionText: "Texte",
      aboutChecklist: repeat("Item de test", 4),
      contextsSectionEyebrow: "Catégorie",
      contextsSectionTitle: "Titre",
      contextsSectionDescription: "Description",
      ctaTitle: "Titre CTA",
      ctaText: "Texte CTA"
    },
    aPropos: {
      heroTitle: "Titre",
      heroDescription: "Description",
      parcoursEyebrow: "Catégorie",
      parcoursTitle: "Titre",
      parcoursParagraph1: "Paragraphe 1",
      parcoursParagraph2: "Paragraphe 2",
      parcoursNote: "Note",
      valeursEyebrow: "Catégorie",
      valeursTitle: "Titre",
      values: repeat({ title: "Valeur", text: "Texte de la valeur" }, 4),
      ctaTitle: "Titre CTA",
      ctaText: "Texte CTA"
    },
    formationsAteliers: {
      heroTitle: "Titre",
      heroDescription: "Description",
      noteText: "Note",
      surMesureEyebrow: "Catégorie",
      surMesureTitle: "Titre",
      surMesureText: "Texte",
      checklist: repeat("Item de test", 4),
      faqEyebrow: "Catégorie",
      faqTitle: "Titre",
      ctaTitle: "Titre CTA",
      ctaText: "Texte CTA",
      ctaLabel: "Bouton"
    },
    methodePedagogique: {
      heroTitle: "Titre",
      heroDescription: "Description",
      derouleEyebrow: "Catégorie",
      derouleTitle: "Titre",
      derouleText: "Texte",
      autonomieTitle: "Titre",
      autonomieText: "Texte",
      ctaTitle: "Titre CTA",
      ctaText: "Texte CTA"
    },
    referencesTemoignages: {
      heroTitle: "Titre",
      heroDescription: "Description",
      introText: "Introduction",
      testimonials: repeat({ quote: "Témoignage de test.", author: "Auteur", role: "Rôle" }, 8),
      trustedByEyebrow: "Catégorie",
      trustedByTitle: "Titre",
      trustedBy: repeat("Structure de test", 2),
      ctaTitle: "Titre CTA",
      ctaText: "Texte CTA",
      ctaLabel: "Bouton"
    },
    galerie: {
      heroTitle: "Titre",
      heroDescription: "Description",
      noteText: "Note",
      figcaption: "Légende",
      items: repeat({ title: "Bloc", text: "Texte du bloc" }, 3),
      ctaEyebrow: "Catégorie",
      ctaTitle: "Titre CTA",
      ctaText: "Texte CTA"
    },
    contact: {
      heroTitle: "Titre",
      heroDescription: "Description",
      asideTitle: "Titre latéral",
      points: repeat({ title: "Point", text: "Texte du point" }, 3),
      coordinatesTitle: "Coordonnées",
      email: "contact@example.test",
      phone: "01 23 45 67 89",
      city: "Ville de test",
      zones: "Zone de test",
      remoteNote: "Note à distance",
      linkedin: "https://www.linkedin.com/in/example"
    },
    mentionsLegales: {
      heroTitle: "Titre",
      heroDescription: "Description",
      noteText: "Note",
      editeurTitle: "Titre",
      editeurFields: repeat("Champ de test", 6),
      directionTitle: "Titre",
      directionText: "Texte",
      hebergementTitle: "Titre",
      hebergementText: "Texte",
      proprieteTitle: "Titre",
      proprieteText: "Texte",
      creditsTitle: "Titre",
      creditsText: "Texte"
    },
    politiqueConfidentialite: {
      heroTitle: "Titre",
      heroDescription: "Description",
      noteText: "Note",
      responsableTitle: "Titre",
      responsableText: "Texte",
      formulaireTitle: "Titre",
      formulaireText: "Texte",
      baseLegaleTitle: "Titre",
      baseLegaleText: "Texte",
      dureeTitle: "Titre",
      dureeText: "Texte",
      droitsTitle: "Titre",
      droitsText: "Texte",
      cookiesTitle: "Titre",
      cookiesText: "Texte",
      securiteTitle: "Titre",
      securiteText: "Texte"
    }
  };
}
