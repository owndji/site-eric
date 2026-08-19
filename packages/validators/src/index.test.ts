import { describe, expect, it } from "vitest";
import { contactSchema } from "./index";

const validPayload = {
  name: "Marie Dupont",
  email: "marie.dupont@example.fr",
  subject: "Demande de renseignements",
  message: "Bonjour, je souhaite en savoir plus sur vos ateliers.",
  consent: true as const
};

describe("contactSchema", () => {
  it("accepte une demande valide", () => {
    const result = contactSchema.safeParse(validPayload);
    expect(result.success).toBe(true);
  });

  it("supprime les espaces superflus des champs texte", () => {
    const result = contactSchema.safeParse({
      ...validPayload,
      name: "  Marie Dupont  ",
      subject: "  Demande  "
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("Marie Dupont");
      expect(result.data.subject).toBe("Demande");
    }
  });

  it("rejette un nom trop court", () => {
    const result = contactSchema.safeParse({ ...validPayload, name: "M" });
    expect(result.success).toBe(false);
  });

  it("rejette une adresse e-mail invalide", () => {
    const result = contactSchema.safeParse({ ...validPayload, email: "pas-un-email" });
    expect(result.success).toBe(false);
  });

  it("rejette un message trop court", () => {
    const result = contactSchema.safeParse({ ...validPayload, message: "Court" });
    expect(result.success).toBe(false);
  });

  it("rejette un message trop long", () => {
    const result = contactSchema.safeParse({ ...validPayload, message: "a".repeat(4001) });
    expect(result.success).toBe(false);
  });

  it("rejette une demande sans consentement explicite", () => {
    const result = contactSchema.safeParse({ ...validPayload, consent: false });
    expect(result.success).toBe(false);
  });

  it("rejette une demande sans champ consent", () => {
    const { consent: _consent, ...withoutConsent } = validPayload;
    const result = contactSchema.safeParse(withoutConsent);
    expect(result.success).toBe(false);
  });

  it("accepte un champ honeypot vide", () => {
    const result = contactSchema.safeParse({ ...validPayload, company: "" });
    expect(result.success).toBe(true);
  });

  it("accepte un champ honeypot rempli (detecte plus haut dans le flux)", () => {
    const result = contactSchema.safeParse({ ...validPayload, company: "Un robot" });
    expect(result.success).toBe(true);
  });

  it("rejette des champs manquants", () => {
    const result = contactSchema.safeParse({});
    expect(result.success).toBe(false);
  });
});
