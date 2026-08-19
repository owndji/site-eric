import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { siteContentSchema, type SiteContentData } from "@site-eric/validators";

// Chemin statiquement scope a un sous-dossier de process.cwd() (recommandation
// Next.js/Turbopack pour l'output file tracing). Le Dockerfile fixe le
// WORKDIR du conteneur a apps/web pour que process.cwd() y corresponde
// exactement comme en `next dev`.
const CONTENT_PATH = path.join(process.cwd(), "content-data", "site-content.json");

export async function getContent(): Promise<SiteContentData> {
  const raw = await readFile(CONTENT_PATH, "utf-8");
  return siteContentSchema.parse(JSON.parse(raw));
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Sur Windows, un renommage peut echouer temporairement (EPERM/EBUSY) si un
// autre processus (une requete concurrente qui lit le fichier, un antivirus,
// un service de synchronisation) le tient ouvert un court instant. POSIX
// (Linux, donc Docker/production) n'a pas cette contrainte : ce cas ne s'y
// declenche jamais, les tentatives supplementaires ne coutent rien.
async function renameWithRetry(from: string, to: string, attempts = 5) {
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      await rename(from, to);
      return;
    } catch (error) {
      const isRetryable =
        error instanceof Error && "code" in error && (error.code === "EPERM" || error.code === "EBUSY");
      if (!isRetryable || attempt === attempts) throw error;
      await sleep(50 * attempt);
    }
  }
}

export async function updateContent(input: unknown): Promise<SiteContentData> {
  const parsed = siteContentSchema.parse(input);
  const serialized = `${JSON.stringify(parsed, null, 2)}\n`;

  await mkdir(path.dirname(CONTENT_PATH), { recursive: true });

  const tempPath = `${CONTENT_PATH}.${randomUUID()}.tmp`;
  await writeFile(tempPath, serialized, "utf-8");
  await renameWithRetry(tempPath, CONTENT_PATH);

  return parsed;
}
