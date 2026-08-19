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

export async function updateContent(input: unknown): Promise<SiteContentData> {
  const parsed = siteContentSchema.parse(input);
  const serialized = `${JSON.stringify(parsed, null, 2)}\n`;

  await mkdir(path.dirname(CONTENT_PATH), { recursive: true });

  const tempPath = `${CONTENT_PATH}.${randomUUID()}.tmp`;
  await writeFile(tempPath, serialized, "utf-8");
  await rename(tempPath, CONTENT_PATH);

  return parsed;
}
