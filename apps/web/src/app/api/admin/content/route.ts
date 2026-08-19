import { updateContent } from "@/lib/content-store";
import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";

const MAX_BODY_SIZE = 200_000;

function json(payload: Record<string, unknown>, status = 200) {
  return NextResponse.json(payload, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest) {
  const declaredSize = Number(request.headers.get("content-length") ?? 0);
  if (declaredSize > MAX_BODY_SIZE) {
    return json({ message: "Le contenu envoyé est trop volumineux." }, 413);
  }

  const rawBody = await request.text().catch(() => "");
  if (!rawBody || rawBody.length > MAX_BODY_SIZE) {
    return json({ message: "Le contenu envoyé est vide ou trop volumineux." }, 400);
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return json({ message: "Le format envoyé est invalide." }, 400);
  }

  try {
    await updateContent(body);
    return json({ message: "Contenu enregistré." });
  } catch (error) {
    if (error instanceof ZodError) {
      return json(
        {
          message: "Certains champs sont invalides.",
          issues: error.issues.map((issue) => ({ path: issue.path.join("."), message: issue.message }))
        },
        400
      );
    }

    console.error("Content update failed", {
      reason: error instanceof Error ? error.message : "unknown"
    });
    return json({ message: "Impossible d'enregistrer le contenu pour le moment." }, 500);
  }
}
