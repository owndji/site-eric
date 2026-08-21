import { randomUUID } from "node:crypto";
import { appendFile, mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { siteContentSchema, type SiteContentData } from "@site-eric/validators";
import type { ContentChangeRecord, ContentRepository } from "./content-repository";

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

type AuditLine = { id: number; action: ContentChangeRecord["action"]; changedAt: string };

/**
 * Persiste le contenu dans un fichier JSON sur disque, avec ecriture atomique
 * (fichier temporaire puis renommage) pour qu'une lecture concurrente ne
 * voie jamais un fichier a moitie ecrit. Implementation utilisee en
 * production tant que PostgreSQL n'est pas active (voir
 * apps/web/src/lib/content-store.ts). L'historique (list()) est tenu dans un
 * fichier journal `<chemin>.audit.jsonl` en complement du fichier de
 * contenu, pour respecter le meme contrat que les autres implementations.
 */
export class FileContentRepository implements ContentRepository {
  private readonly auditPath: string;

  constructor(private readonly filePath: string) {
    this.auditPath = `${filePath}.audit.jsonl`;
  }

  async get(): Promise<SiteContentData> {
    const raw = await readFile(this.filePath, "utf-8");
    return siteContentSchema.parse(JSON.parse(raw));
  }

  async save(content: SiteContentData): Promise<void> {
    const parsed = siteContentSchema.parse(content);
    const serialized = `${JSON.stringify(parsed, null, 2)}\n`;

    await mkdir(path.dirname(this.filePath), { recursive: true });

    const tempPath = `${this.filePath}.${randomUUID()}.tmp`;
    await writeFile(tempPath, serialized, "utf-8");
    await renameWithRetry(tempPath, this.filePath);

    await this.appendAuditLine();
  }

  async list(): Promise<ContentChangeRecord[]> {
    const lines = await this.readAuditLines();
    return lines
      .map((line) => ({ id: line.id, action: line.action, changedAt: new Date(line.changedAt) }))
      .reverse();
  }

  private async readAuditLines(): Promise<AuditLine[]> {
    try {
      const raw = await readFile(this.auditPath, "utf-8");
      return raw
        .split("\n")
        .filter((line) => line.trim().length > 0)
        .map((line) => JSON.parse(line) as AuditLine);
    } catch (error) {
      if (error instanceof Error && "code" in error && error.code === "ENOENT") {
        return [];
      }
      throw error;
    }
  }

  private async appendAuditLine(): Promise<void> {
    const existing = await this.readAuditLines();
    const entry: AuditLine = {
      id: existing.length + 1,
      action: existing.length === 0 ? "INSERT" : "UPDATE",
      changedAt: new Date().toISOString()
    };
    await appendFile(this.auditPath, `${JSON.stringify(entry)}\n`, "utf-8");
  }
}
