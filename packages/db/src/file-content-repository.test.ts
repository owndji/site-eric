import { randomUUID } from "node:crypto";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import type { SiteContentData } from "@site-eric/validators";
import { describeContentRepositoryContract } from "./content-repository.contract";
import { FileContentRepository } from "./file-content-repository";
import { sampleContent } from "./test-fixtures";

const tempDirs: string[] = [];

async function createRepository(seed: SiteContentData) {
  const dir = await mkdtemp(path.join(tmpdir(), "site-eric-db-test-"));
  tempDirs.push(dir);
  const repository = new FileContentRepository(path.join(dir, "content.json"));
  await repository.save(seed);
  return repository;
}

afterEach(async () => {
  await Promise.all(tempDirs.splice(0).map((dir) => rm(dir, { recursive: true, force: true })));
});

describeContentRepositoryContract("FileContentRepository", createRepository);

describe("FileContentRepository (comportement specifique au fichier)", () => {
  it("cree les dossiers parents manquants au premier enregistrement", async () => {
    const dir = await mkdtemp(path.join(tmpdir(), "site-eric-db-test-"));
    tempDirs.push(dir);
    const filePath = path.join(dir, "sous-dossier", "imbrique", "content.json");
    const repository = new FileContentRepository(filePath);

    await repository.save(sampleContent());
    const content = await repository.get();

    expect(content.global.brandName).toBe("Nom de test");
  });

  it("n'ecrit jamais de fichier temporaire residuel apres un enregistrement reussi", async () => {
    const dir = await mkdtemp(path.join(tmpdir(), "site-eric-db-test-"));
    tempDirs.push(dir);
    const repository = new FileContentRepository(path.join(dir, "content.json"));

    await repository.save(sampleContent());
    const { readdir } = await import("node:fs/promises");
    const files = await readdir(dir);

    // content.json (donnees) + content.json.audit.jsonl (historique, voir
    // list()) sont attendus ; aucun fichier `*.tmp` residuel de l'ecriture
    // atomique ne doit rester.
    expect(files.sort()).toEqual(["content.json", "content.json.audit.jsonl"]);
    expect(files.some((file) => file.endsWith(".tmp"))).toBe(false);
  });

  it("rejette la lecture si le fichier n'existe pas encore", async () => {
    const dir = await mkdtemp(path.join(tmpdir(), "site-eric-db-test-"));
    tempDirs.push(dir);
    const repository = new FileContentRepository(path.join(dir, `${randomUUID()}.json`));

    await expect(repository.get()).rejects.toThrow();
  });
});
