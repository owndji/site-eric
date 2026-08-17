import { sendContactEmail } from "@site-eric/email";
import { contactSchema } from "@site-eric/validators";
import { NextRequest, NextResponse } from "next/server";

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;
const MAX_BODY_SIZE = 16_384;
const attempts = new Map<string, { count: number; resetAt: number }>();

function json(message: string, status = 200, extraHeaders?: HeadersInit) {
  return NextResponse.json(
    { message },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
        ...extraHeaders
      }
    }
  );
}

function getClientKey(request: NextRequest) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "local"
  );
}

function isRateLimited(key: string) {
  const now = Date.now();

  if (attempts.size > 1_000) {
    for (const [attemptKey, value] of attempts) {
      if (value.resetAt < now) attempts.delete(attemptKey);
    }
  }

  const current = attempts.get(key);

  if (!current || current.resetAt < now) {
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  current.count += 1;
  attempts.set(key, current);

  return current.count > MAX_REQUESTS;
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");

  if (origin && origin !== request.nextUrl.origin) {
    return json("Origine de la demande non autorisée.", 403);
  }

  const declaredSize = Number(request.headers.get("content-length") ?? 0);
  if (declaredSize > MAX_BODY_SIZE) {
    return json("La demande est trop volumineuse.", 413);
  }

  const clientKey = getClientKey(request);
  if (isRateLimited(clientKey)) {
    return json("Trop de demandes. Réessayez dans une minute.", 429, { "Retry-After": "60" });
  }

  const rawBody = await request.text().catch(() => "");
  if (!rawBody || rawBody.length > MAX_BODY_SIZE) {
    return json("La demande est vide ou trop volumineuse.", 400);
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return json("Le format de la demande est invalide.", 400);
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return json("Certains champs sont invalides ou manquants.", 400);
  }

  if (parsed.data.company) {
    return json("Votre demande a bien été reçue.", 202);
  }

  try {
    const result = await sendContactEmail({
      name: parsed.data.name,
      email: parsed.data.email,
      subject: parsed.data.subject,
      message: parsed.data.message
    });

    return json(
      result.delivered
        ? "Votre demande a bien été envoyée."
        : "Votre demande a été validée en mode aperçu. L'envoi réel sera activé avant la mise en ligne.",
      result.delivered ? 200 : 202
    );
  } catch (error) {
    console.error("Contact delivery failed", {
      reason: error instanceof Error ? error.message : "unknown"
    });
    return json("L'envoi est momentanément indisponible. Réessayez plus tard.", 503);
  }
}
