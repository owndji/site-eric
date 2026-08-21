import path from "node:path";
import { createContentRepository, type ContentRepository } from "@site-eric/db";
import { siteContentSchema, type SiteContentData } from "@site-eric/validators";

// Chemin statiquement scope a un sous-dossier de process.cwd() (recommandation
// Next.js/Turbopack pour l'output file tracing). Le Dockerfile fixe le
// WORKDIR du conteneur a apps/web pour que process.cwd() y corresponde
// exactement comme en `next dev`.
const CONTENT_PATH = path.join(process.cwd(), "content-data", "site-content.json");

// Point de composition local : seule createContentRepository() choisit
// l'implementation concrete (fichier ou PostgreSQL, selon
// CONTENT_STORE_DRIVER/DATABASE_URL). Le reste de ce module, comme le reste
// de l'application, ne manipule que le type ContentRepository.
let repository: ContentRepository | undefined;

function getRepository(): ContentRepository {
  repository ??= createContentRepository({ filePath: CONTENT_PATH });
  return repository;
}

export async function getContent(): Promise<SiteContentData> {
  return getRepository().get();
}

export async function updateContent(input: unknown): Promise<SiteContentData> {
  // ContentRepository.save() attend un SiteContentData deja valide ; ici
  // l'entree vient d'une route API (corps JSON non typé), donc on la fait
  // passer par la validation Zod avant de deleguer au depot.
  const parsed = siteContentSchema.parse(input);
  await getRepository().save(parsed);
  return parsed;
}
