import { afterEach, describe, expect, it, vi } from "vitest";
import { sendContactEmail, type ContactEmail } from "./index";

const input: ContactEmail = {
  name: "Zoé & <équipe>",
  email: "zoe@example.test",
  subject: 'Demande "atelier"',
  message: "Bonjour <script>\nMerci"
};

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("sendContactEmail", () => {
  it("reste en aperçu hors production lorsqu'aucun fournisseur n'est configuré", async () => {
    vi.stubEnv("NODE_ENV", "test");
    vi.stubEnv("EMAIL_PROVIDER", "");
    const info = vi.spyOn(console, "info").mockImplementation(() => undefined);

    await expect(sendContactEmail(input)).resolves.toEqual({
      delivered: false,
      provider: "preview"
    });
    expect(info).toHaveBeenCalledWith(
      "Contact form validated in preview mode",
      expect.objectContaining({ messageLength: input.message.length })
    );
  });

  it("échoue explicitement en production sans fournisseur", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("EMAIL_PROVIDER", "");

    await expect(sendContactEmail(input)).rejects.toThrow("email_provider_not_configured");
  });

  it("refuse Brevo lorsque les adresses ne sont pas configurées", async () => {
    vi.stubEnv("EMAIL_PROVIDER", "brevo");
    vi.stubEnv("BREVO_API_KEY", "test-key");
    vi.stubEnv("EMAIL_FROM", "");
    vi.stubEnv("EMAIL_TO", "");

    await expect(sendContactEmail(input)).rejects.toThrow("email_addresses_not_configured");
  });

  it("refuse Brevo lorsque la clé manque", async () => {
    vi.stubEnv("EMAIL_PROVIDER", "brevo");
    vi.stubEnv("BREVO_API_KEY", "");
    vi.stubEnv("EMAIL_FROM", "site@example.test");
    vi.stubEnv("EMAIL_TO", "owner@example.test");

    await expect(sendContactEmail(input)).rejects.toThrow("brevo_key_not_configured");
  });

  it("construit et envoie une requête Brevo échappée", async () => {
    vi.stubEnv("EMAIL_PROVIDER", "BREVO");
    vi.stubEnv("BREVO_API_KEY", "test-key");
    vi.stubEnv("EMAIL_FROM", "site@example.test");
    vi.stubEnv("EMAIL_TO", "owner@example.test");
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 201 });
    vi.stubGlobal("fetch", fetchMock);

    await expect(sendContactEmail(input)).resolves.toEqual({ delivered: true, provider: "brevo" });
    const [, init] = fetchMock.mock.calls[0];
    const payload = JSON.parse(String(init?.body));
    expect(payload.htmlContent).toContain("&lt;script&gt;<br>Merci");
    expect(payload.htmlContent).toContain("Zoé &amp; &lt;équipe&gt;");
    expect(payload.replyTo.email).toBe(input.email);
  });

  it("remonte le statut d'échec de Brevo", async () => {
    vi.stubEnv("EMAIL_PROVIDER", "brevo");
    vi.stubEnv("BREVO_API_KEY", "test-key");
    vi.stubEnv("EMAIL_FROM", "site@example.test");
    vi.stubEnv("EMAIL_TO", "owner@example.test");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 429 }));

    await expect(sendContactEmail(input)).rejects.toThrow("brevo_delivery_failed_429");
  });

  it("refuse Resend lorsque la clé manque", async () => {
    vi.stubEnv("EMAIL_PROVIDER", "resend");
    vi.stubEnv("RESEND_API_KEY", "");
    vi.stubEnv("EMAIL_FROM", "site@example.test");
    vi.stubEnv("EMAIL_TO", "owner@example.test");

    await expect(sendContactEmail(input)).rejects.toThrow("resend_key_not_configured");
  });

  it("construit et envoie une requête Resend échappée", async () => {
    vi.stubEnv("EMAIL_PROVIDER", "Resend");
    vi.stubEnv("RESEND_API_KEY", "test-key");
    vi.stubEnv("EMAIL_FROM", "site@example.test");
    vi.stubEnv("EMAIL_TO", "owner@example.test");
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal("fetch", fetchMock);

    await expect(sendContactEmail(input)).resolves.toEqual({ delivered: true, provider: "resend" });
    const [, init] = fetchMock.mock.calls[0];
    const payload = JSON.parse(String(init?.body));
    expect(payload.html).toContain("Demande &quot;atelier&quot;");
    expect(payload.reply_to).toBe(input.email);
  });

  it("remonte le statut d'échec de Resend", async () => {
    vi.stubEnv("EMAIL_PROVIDER", "resend");
    vi.stubEnv("RESEND_API_KEY", "test-key");
    vi.stubEnv("EMAIL_FROM", "site@example.test");
    vi.stubEnv("EMAIL_TO", "owner@example.test");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 503 }));

    await expect(sendContactEmail(input)).rejects.toThrow("resend_delivery_failed_503");
  });
});
