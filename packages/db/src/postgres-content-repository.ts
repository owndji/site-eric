import type { Pool } from "pg";
import { siteContentSchema, type SiteContentData } from "@site-eric/validators";
import type { ContentChangeRecord, ContentRepository } from "./content-repository";
import { logDataAccessError } from "./db-error-logger";

const DEFAULT_SITE_SLUG = "site-eric";

/**
 * Persiste le contenu dans PostgreSQL (voir sql/schema.sql : tables sites /
 * site_content / content_audit). Le contenu est stocke en JSONB, valide par
 * le meme schema Zod que les autres implementations avant toute ecriture ou
 * lecture. list() exploite l'historique ecrit par le declencheur d'audit
 * SQL, pas un journal tenu par l'application.
 */
export class PostgresContentRepository implements ContentRepository {
  constructor(
    private readonly pool: Pool,
    private readonly siteSlug: string = DEFAULT_SITE_SLUG
  ) {}

  private async getSiteId(): Promise<number> {
    const result = await this.pool.query<{ id: number }>("SELECT id FROM sites WHERE slug = $1", [
      this.siteSlug
    ]);

    if (result.rows.length === 0) {
      throw new Error(`site_not_found:${this.siteSlug}`);
    }

    return result.rows[0].id;
  }

  async get(): Promise<SiteContentData> {
    try {
      const siteId = await this.getSiteId();
      const result = await this.pool.query<{ content: SiteContentData }>(
        "SELECT content FROM site_content WHERE site_id = $1",
        [siteId]
      );

      if (result.rows.length === 0) {
        throw new Error(`content_not_found:${this.siteSlug}`);
      }

      return siteContentSchema.parse(result.rows[0].content);
    } catch (error) {
      logDataAccessError("get", error);
      throw error;
    }
  }

  async save(content: SiteContentData): Promise<void> {
    const parsed = siteContentSchema.parse(content);

    try {
      const siteId = await this.getSiteId();
      await this.pool.query(
        `INSERT INTO site_content (site_id, content, updated_at)
         VALUES ($1, $2, now())
         ON CONFLICT (site_id)
         DO UPDATE SET content = EXCLUDED.content, updated_at = now()`,
        [siteId, parsed]
      );
    } catch (error) {
      logDataAccessError("save", error);
      throw error;
    }
  }

  async list(): Promise<ContentChangeRecord[]> {
    try {
      const siteId = await this.getSiteId();
      const result = await this.pool.query<{ id: number; action: string; changed_at: Date }>(
        `SELECT ca.id, ca.action, ca.changed_at
         FROM content_audit ca
         JOIN site_content sc ON sc.id = ca.record_id AND ca.table_name = 'site_content'
         WHERE sc.site_id = $1
         ORDER BY ca.changed_at DESC`,
        [siteId]
      );

      return result.rows.map((row) => ({
        id: row.id,
        action: row.action as ContentChangeRecord["action"],
        changedAt: row.changed_at
      }));
    } catch (error) {
      logDataAccessError("list", error);
      throw error;
    }
  }
}
