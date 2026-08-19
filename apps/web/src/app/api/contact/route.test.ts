import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const ENDPOINT = "http://localhost:3000/api/contact";

const validPayload = {
  name: "Marie Dupont",
  email: "marie.dupont@example.fr",
  subject: "Demande de renseignements",
  message: "Bonjour, je souhaite en savoir plus sur vos ateliers.",
  consent: true
};

function makeRequest(options: {
  body?: unknown;
  rawBody?: string;
  headers?: Record<string, string>;
}) {
  const rawBody = options.rawBody ?? JSON.stringify(options.body ?? validPayload);

  return new NextRequest(ENDPOINT, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "content-length": String(Buffer.byteLength(rawBody)),
      ...options.headers
    },
    body: rawBody
  });
}

describe("POST /api/contact", () => {
  beforeEach(() => {
    vi.spyOn(console, "info").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("accepte une demande valide en mode apercu (pas de fournisseur email configure)", async () => {
    const response = await POST(makeRequest({ headers: { "x-forwarded-for": "203.0.113.10" } }));
    expect(response.status).toBe(202);
    const data = await response.json();
    expect(data.message).toMatch(/aper.u/i);
  });

  it("rejette une demande avec des champs invalides", async () => {
    const response = await POST(
      makeRequest({
        body: { ...validPayload, email: "pas-un-email" },
        headers: { "x-forwarded-for": "203.0.113.11" }
      })
    );
    expect(response.status).toBe(400);
  });

  it("rejette un corps JSON malforme", async () => {
    const response = await POST(
      makeRequest({ rawBody: "{invalide", headers: { "x-forwarded-for": "203.0.113.12" } })
    );
    expect(response.status).toBe(400);
  });

  it("rejette une origine differente de celle de la requete", async () => {
    const response = await POST(
      makeRequest({
        headers: { origin: "https://site-malveillant.example", "x-forwarded-for": "203.0.113.13" }
      })
    );
    expect(response.status).toBe(403);
  });

  it("accepte la meme origine que la requete", async () => {
    const response = await POST(
      makeRequest({
        headers: { origin: "http://localhost:3000", "x-forwarded-for": "203.0.113.14" }
      })
    );
    expect(response.status).toBe(202);
  });

  it("accepte l'origine publique derriere un reverse proxy (X-Forwarded-Proto/Host)", async () => {
    // Cas reel derriere Docker + Cloudflare Tunnel : l'URL interne de la
    // requete (ENDPOINT, http://localhost:3000) differe de l'hote public vu
    // par le navigateur. Sans honorer X-Forwarded-*, cette demande legitime
    // serait rejetee a tort (bug reel corrige le 2026-08-19).
    const response = await POST(
      makeRequest({
        headers: {
          origin: "https://mon-tunnel.trycloudflare.com",
          "x-forwarded-proto": "https",
          "x-forwarded-host": "mon-tunnel.trycloudflare.com",
          "x-forwarded-for": "203.0.113.20"
        }
      })
    );
    expect(response.status).toBe(202);
  });

  it("rejette une origine differente de l'hote transmis par le reverse proxy", async () => {
    const response = await POST(
      makeRequest({
        headers: {
          origin: "https://site-malveillant.example",
          "x-forwarded-proto": "https",
          "x-forwarded-host": "mon-tunnel.trycloudflare.com",
          "x-forwarded-for": "203.0.113.21"
        }
      })
    );
    expect(response.status).toBe(403);
  });

  it("rejette un corps annonce comme trop volumineux", async () => {
    const response = await POST(
      makeRequest({
        headers: { "content-length": "99999", "x-forwarded-for": "203.0.113.15" }
      })
    );
    expect(response.status).toBe(413);
  });

  it("piege le honeypot et renvoie un faux succes sans tenter l'envoi", async () => {
    const response = await POST(
      makeRequest({
        body: { ...validPayload, company: "Un robot" },
        headers: { "x-forwarded-for": "203.0.113.16" }
      })
    );
    expect(response.status).toBe(202);
    const data = await response.json();
    expect(data.message).toMatch(/bien été reçue/i);
  });

  it("limite le nombre de demandes par minute et par client", async () => {
    const clientIp = "203.0.113.99";

    for (let attempt = 0; attempt < 5; attempt += 1) {
      const response = await POST(makeRequest({ headers: { "x-forwarded-for": clientIp } }));
      expect(response.status).toBe(202);
    }

    const sixthResponse = await POST(makeRequest({ headers: { "x-forwarded-for": clientIp } }));
    expect(sixthResponse.status).toBe(429);
    expect(sixthResponse.headers.get("Retry-After")).toBe("60");
  });
});
