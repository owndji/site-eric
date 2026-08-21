import type { ContentRepository } from "./content-repository";
import { FileContentRepository } from "./file-content-repository";
import { PostgresContentRepository } from "./postgres-content-repository";
import { createPostgresPool } from "./postgres-pool";

export type ContentRepositoryConfig = {
  driver?: "file" | "postgres";
  filePath?: string;
  databaseUrl?: string;
};

/**
 * Point de composition unique : c'est le seul endroit du projet qui a le
 * droit d'instancier une implementation concrete de ContentRepository. Le
 * reste du code applicatif (routes API, pages) ne doit dependre que du type
 * ContentRepository, jamais de FileContentRepository/PostgresContentRepository
 * directement, pour rester substituable si le mode de stockage change.
 */
export function createContentRepository(config: ContentRepositoryConfig = {}): ContentRepository {
  const driver = config.driver ?? (process.env.CONTENT_STORE_DRIVER as ContentRepositoryConfig["driver"]) ?? "file";

  if (driver === "postgres") {
    const databaseUrl = config.databaseUrl ?? process.env.DATABASE_URL;
    if (!databaseUrl) {
      throw new Error("database_url_not_configured");
    }
    return new PostgresContentRepository(createPostgresPool(databaseUrl));
  }

  const filePath = config.filePath ?? process.env.CONTENT_DATA_PATH;
  if (!filePath) {
    throw new Error("content_data_path_not_configured");
  }
  return new FileContentRepository(filePath);
}
