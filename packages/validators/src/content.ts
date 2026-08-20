import { z } from "zod";

const text = (max: number) => z.string().trim().min(1).max(max);

const hexColor = z
  .string()
  .trim()
  .regex(/^#[0-9a-fA-F]{6}$/, "Couleur hexadecimale invalide (ex: #711F35)");

const offerSchema = z.object({
  eyebrow: text(60),
  title: text(120),
  summary: text(400),
  audience: text(160),
  format: text(160)
});

const titleTextSchema = z.object({
  title: text(120),
  text: text(600)
});

const faqItemSchema = z.object({
  question: text(200),
  answer: text(600)
});

const testimonialSchema = z.object({
  quote: text(1200),
  author: text(120),
  role: text(160)
});

export const siteContentSchema = z.object({
  colors: z.object({
    ivory: hexColor,
    warm: hexColor,
    ink: hexColor,
    burgundy: hexColor,
    terracotta: hexColor,
    copper: hexColor,
    sage: hexColor,
    mist: hexColor,
    gold: hexColor
  }),
  global: z.object({
    brandName: text(120),
    brandStatus: text(120),
    headerTagline: text(120),
    footerDescription: text(400),
    footerBottomNote: text(120)
  }),
  shared: z.object({
    promise: text(200),
    shortIntro: text(400),
    benefits: z.array(text(80)).length(4),
    offers: z.array(offerSchema).length(3),
    methodSteps: z.array(text(120)).length(4),
    principles: z.array(titleTextSchema).length(3),
    audienceContexts: z.array(text(80)).length(4),
    faq: z.array(faqItemSchema).length(3)
  }),
  home: z.object({
    heroEyebrow: text(120),
    offersSectionEyebrow: text(80),
    offersSectionTitle: text(160),
    offersSectionDescription: text(400),
    methodSectionEyebrow: text(80),
    methodSectionTitle: text(160),
    methodSectionText: text(400),
    aboutSectionEyebrow: text(80),
    aboutSectionTitle: text(160),
    aboutSectionText: text(600),
    aboutChecklist: z.array(text(60)).length(4),
    contextsSectionEyebrow: text(80),
    contextsSectionTitle: text(160),
    contextsSectionDescription: text(400),
    ctaTitle: text(200),
    ctaText: text(400)
  }),
  aPropos: z.object({
    heroTitle: text(200),
    heroDescription: text(400),
    parcoursEyebrow: text(80),
    parcoursTitle: text(160),
    parcoursParagraph1: text(600),
    parcoursParagraph2: text(600),
    parcoursNote: text(400),
    valeursEyebrow: text(80),
    valeursTitle: text(200),
    values: z.array(titleTextSchema).length(4),
    ctaTitle: text(200),
    ctaText: text(400)
  }),
  formationsAteliers: z.object({
    heroTitle: text(200),
    heroDescription: text(400),
    noteText: text(400),
    surMesureEyebrow: text(80),
    surMesureTitle: text(160),
    surMesureText: text(400),
    checklist: z.array(text(80)).length(4),
    faqEyebrow: text(80),
    faqTitle: text(160),
    ctaTitle: text(200),
    ctaText: text(400),
    ctaLabel: text(80)
  }),
  methodePedagogique: z.object({
    heroTitle: text(200),
    heroDescription: text(400),
    derouleEyebrow: text(80),
    derouleTitle: text(160),
    derouleText: text(400),
    autonomieTitle: text(200),
    autonomieText: text(600),
    ctaTitle: text(200),
    ctaText: text(400)
  }),
  referencesTemoignages: z.object({
    heroTitle: text(200),
    heroDescription: text(400),
    introText: text(400),
    testimonials: z.array(testimonialSchema).length(8),
    trustedByEyebrow: text(80),
    trustedByTitle: text(160),
    trustedBy: z.array(text(120)).length(2),
    ctaTitle: text(200),
    ctaText: text(400),
    ctaLabel: text(80)
  }),
  galerie: z.object({
    heroTitle: text(200),
    heroDescription: text(400),
    noteText: text(400),
    figcaption: text(200),
    items: z.array(titleTextSchema).length(3),
    ctaEyebrow: text(80),
    ctaTitle: text(200),
    ctaText: text(400)
  }),
  contact: z.object({
    heroTitle: text(200),
    heroDescription: text(400),
    asideTitle: text(120),
    points: z.array(titleTextSchema).length(3),
    coordinatesTitle: text(120),
    email: z.string().trim().email().max(200),
    phone: text(40),
    city: text(120),
    zones: text(200),
    remoteNote: text(200),
    linkedin: z.string().trim().url().max(300)
  }),
  mentionsLegales: z.object({
    heroTitle: text(120),
    heroDescription: text(400),
    noteText: text(400),
    editeurTitle: text(120),
    editeurFields: z.array(text(160)).length(6),
    directionTitle: text(120),
    directionText: text(400),
    hebergementTitle: text(120),
    hebergementText: text(400),
    proprieteTitle: text(120),
    proprieteText: text(600),
    creditsTitle: text(120),
    creditsText: text(400)
  }),
  politiqueConfidentialite: z.object({
    heroTitle: text(120),
    heroDescription: text(400),
    noteText: text(400),
    responsableTitle: text(120),
    responsableText: text(400),
    formulaireTitle: text(120),
    formulaireText: text(600),
    baseLegaleTitle: text(120),
    baseLegaleText: text(600),
    dureeTitle: text(120),
    dureeText: text(400),
    droitsTitle: text(120),
    droitsText: text(600),
    cookiesTitle: text(120),
    cookiesText: text(600),
    securiteTitle: text(120),
    securiteText: text(600)
  })
});

export type SiteContentData = z.infer<typeof siteContentSchema>;
