import { describe, expect, it } from "vitest";
import type { SiteContentData } from "@site-eric/validators";
import type { ContentRepository } from "./content-repository";
import { sampleContent } from "./test-fixtures";

/**
 * Suite de tests partagee : toute implementation de ContentRepository doit
 * la satisfaire pour etre substituable aux autres (le mode de stockage
 * change, le comportement attendu reste identique).
 */
export function describeContentRepositoryContract(
  label: string,
  createRepository: (seed: SiteContentData) => ContentRepository | Promise<ContentRepository>
) {
  describe(`ContentRepository (${label})`, () => {
    it("get() renvoie le contenu initial", async () => {
      const repository = await createRepository(sampleContent());

      const content = await repository.get();

      expect(content.global.brandName).toBe("Nom de test");
    });

    it("save() puis get() renvoie le contenu mis a jour", async () => {
      const repository = await createRepository(sampleContent());
      const updated = sampleContent();
      updated.global.brandName = "Nouveau nom";

      await repository.save(updated);
      const content = await repository.get();

      expect(content.global.brandName).toBe("Nouveau nom");
    });

    it("save() rejette un contenu qui ne respecte pas le schema", async () => {
      const repository = await createRepository(sampleContent());
      const invalid = sampleContent();
      invalid.contact.email = "pas-un-email";

      await expect(repository.save(invalid)).rejects.toThrow();
    });

    it("get() ne renvoie pas de reference partagee entre deux appels", async () => {
      const repository = await createRepository(sampleContent());

      const first = await repository.get();
      first.global.brandName = "Modifie localement, ne doit pas persister";
      const second = await repository.get();

      expect(second.global.brandName).toBe("Nom de test");
    });

    it("list() renvoie l'historique du plus recent au plus ancien, avec l'INSERT initial", async () => {
      const repository = await createRepository(sampleContent());
      const updated = sampleContent();
      updated.global.brandName = "Nom mis a jour";
      await repository.save(updated);

      const history = await repository.list();

      expect(history.length).toBeGreaterThanOrEqual(2);
      expect(history[0].action).toBe("UPDATE");
      expect(history[history.length - 1].action).toBe("INSERT");
      expect(history[0].changedAt).toBeInstanceOf(Date);
    });
  });
}
