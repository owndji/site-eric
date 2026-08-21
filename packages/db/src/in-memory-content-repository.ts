import { siteContentSchema, type SiteContentData } from "@site-eric/validators";
import type { ContentChangeRecord, ContentRepository } from "./content-repository";

/**
 * Stocke le contenu en memoire (aucune ecriture disque). Utile pour les
 * tests unitaires rapides et pour prototyper sans dependre du systeme de
 * fichiers. Le contenu et son historique sont perdus a l'arret du processus.
 */
export class InMemoryContentRepository implements ContentRepository {
  private content: SiteContentData;
  private history: ContentChangeRecord[] = [];

  constructor(initialContent: SiteContentData) {
    this.content = siteContentSchema.parse(initialContent);
    this.history.push({ id: 1, action: "INSERT", changedAt: new Date() });
  }

  async get(): Promise<SiteContentData> {
    return structuredClone(this.content);
  }

  async save(content: SiteContentData): Promise<void> {
    this.content = siteContentSchema.parse(content);
    this.history.push({ id: this.history.length + 1, action: "UPDATE", changedAt: new Date() });
  }

  async list(): Promise<ContentChangeRecord[]> {
    return [...this.history].reverse();
  }
}
