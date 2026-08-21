import type { SiteContentData } from "@site-eric/validators";

export type ContentChangeAction = "INSERT" | "UPDATE" | "DELETE";

export type ContentChangeRecord = {
  id: number;
  action: ContentChangeAction;
  changedAt: Date;
};

/**
 * Abstraction d'acces au contenu du site, independante du mode de stockage.
 * Voir FileContentRepository (fichier JSON, utilisee en production tant que
 * PostgreSQL n'est pas active), InMemoryContentRepository (tests,
 * prototypage) et PostgresContentRepository (base relationnelle avec
 * historique des modifications via un declencheur d'audit).
 */
export interface ContentRepository {
  get(): Promise<SiteContentData>;
  save(content: SiteContentData): Promise<void>;
  /** Historique des modifications, du plus recent au plus ancien. */
  list(): Promise<ContentChangeRecord[]>;
}
