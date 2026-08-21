import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Pool } from "pg";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { SiteContentData } from "@site-eric/validators";
import { describeContentRepositoryContract } from "./content-repository.contract";
import { PostgresContentRepository } from "./postgres-content-repository";
import { sampleContent } from "./test-fixtures";

// Tests d'integration reels contre PostgreSQL. Necessitent DATABASE_URL
// (voir README.md, section base de donnees) : ignores localement si absent,
// toujours executes en CI (service postgres, .github/workflows/ci.yml).
const databaseUrl = process.env.DATABASE_URL;

describe.skipIf(!databaseUrl)("PostgresContentRepository (integration reelle)", () => {
  const pool = new Pool({ connectionString: databaseUrl });
  const createdSlugs: string[] = [];

  beforeAll(async () => {
    const schemaPath = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "sql", "schema.sql");
    const schema = await readFile(schemaPath, "utf-8");
    await pool.query(schema);
  });

  afterAll(async () => {
    if (createdSlugs.length > 0) {
      await pool.query("DELETE FROM sites WHERE slug = ANY($1)", [createdSlugs]);
    }
    await pool.end();
  });

  async function createRepository(seed: SiteContentData) {
    const slug = `test-${randomUUID()}`;
    createdSlugs.push(slug);
    await pool.query("INSERT INTO sites (slug, brand_name) VALUES ($1, $2)", [slug, seed.global.brandName]);
    const repository = new PostgresContentRepository(pool, slug);
    await repository.save(seed);
    return repository;
  }

  describeContentRepositoryContract("PostgresContentRepository", createRepository);

  it("rejette une insertion qui viole la contrainte CHECK sur le contenu", async () => {
    const slug = `test-${randomUUID()}`;
    createdSlugs.push(slug);
    const siteResult = await pool.query<{ id: number }>(
      "INSERT INTO sites (slug, brand_name) VALUES ($1, $2) RETURNING id",
      [slug, "Test contrainte CHECK"]
    );
    const siteId = siteResult.rows[0].id;

    await expect(
      pool.query("INSERT INTO site_content (site_id, content) VALUES ($1, $2)", [
        siteId,
        JSON.stringify({ incomplet: true })
      ])
    ).rejects.toThrow(/check/i);
  });

  it("rejette une cle etrangere orpheline (site_id inexistant)", async () => {
    await expect(
      pool.query("INSERT INTO site_content (site_id, content) VALUES ($1, $2)", [
        999999999,
        JSON.stringify(sampleContent())
      ])
    ).rejects.toThrow(/foreign key|violates/i);
  });

  it("le declencheur d'audit ecrit une ligne a chaque insertion et mise a jour", async () => {
    const slug = `test-${randomUUID()}`;
    createdSlugs.push(slug);
    await pool.query("INSERT INTO sites (slug, brand_name) VALUES ($1, $2)", [slug, "Test audit"]);
    const repository = new PostgresContentRepository(pool, slug);

    await repository.save(sampleContent());
    const afterInsert = await repository.list();
    expect(afterInsert).toHaveLength(1);
    expect(afterInsert[0].action).toBe("INSERT");

    const updated = sampleContent();
    updated.global.brandName = "Nom modifie";
    await repository.save(updated);

    const afterUpdate = await repository.list();
    expect(afterUpdate).toHaveLength(2);
    expect(afterUpdate[0].action).toBe("UPDATE");
    expect(afterUpdate[1].action).toBe("INSERT");
  });
});
