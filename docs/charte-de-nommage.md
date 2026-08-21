# Charte de nommage — site-eric

Cette charte documente les conventions de nommage réellement appliquées dans
le projet, avec des exemples pris tels quels dans le code (pas de cas
inventés). Elle sert de référence pour relire une PR ou évaluer une
contribution.

## 1. Fichiers

| Élément | Convention | Exemple conforme (réel) |
|---|---|---|
| Fichier TypeScript/TSX | `kebab-case.ts(x)` | `packages/db/src/postgres-content-repository.ts` |
| Fichier de test | `<nom-du-sujet>.test.ts(x)` | `packages/db/src/file-content-repository.test.ts` |
| Fichier de contrat de test partagé | `<sujet>.contract.ts` | `packages/db/src/content-repository.contract.ts` |
| Composant React | fichier en `kebab-case`, export en `PascalCase` | fichier `content-editor.tsx` → export `ContentEditor` |

**Vérifié sur l'ensemble du projet** (`apps/web/src`, `packages/*/src`) : aucun
fichier `.ts`/`.tsx` ne déroge à la convention `kebab-case` — y compris les
suffixes `.test.ts` et `.contract.ts`, qui suivent le même séparateur `-`
avant l'extension.

## 2. Identifiants TypeScript/JavaScript

| Élément | Convention | Exemple conforme (réel) |
|---|---|---|
| Variable, fonction | `camelCase` | `getRepository`, `updateContent` (`apps/web/src/lib/content-store.ts`) |
| Composant React, classe, type, interface | `PascalCase` | `FileContentRepository`, `ContentRepository` (`packages/db/src`) |
| Constante de module figée | `UPPER_SNAKE_CASE` | `CONTENT_PATH` (`apps/web/src/lib/content-store.ts`) |
| Booléen | préfixe `is`/`has`/`should` | à généraliser — pas encore systématique dans le code actuel (voir §4) |

### Exception documentée : clés imposées par un format externe

`apps/web/src/app/manifest.ts` définit des clés en `snake_case`
(`short_name`, `start_url`, `background_color`, `theme_color`). Ce n'est
**pas** une violation : ce sont des noms de champs imposés par la spécification
[Web App Manifest](https://developer.mozilla.org/docs/Web/Manifest), un format
externe au projet — la convention `camelCase` ne s'applique qu'aux
identifiants que le projet contrôle lui-même.

## 3. Base de données (packages/db/sql/schema.sql)

| Élément | Convention | Exemple conforme (réel) |
|---|---|---|
| Table, colonne | `snake_case` (convention SQL standard, distincte de TypeScript) | `site_content`, `changed_at`, `record_id` |
| Contrainte | `<table>_<colonne>_<type>` | `site_content_site_id_key` (index unique) |
| Trigger / fonction PL/pgSQL | verbe à l'infinitif ou nom d'action | `log_site_content_audit()` |

## 4. État réel mesuré (non retouché)

D'après `npm run quality:metrics` (voir `preuves/metriques-qualite-*.txt`) :

- Aucun fichier source ne déroge à la convention de nommage de fichiers.
- Aucune violation `no-duplicate-imports` ni `import/no-anonymous-default-export`
  détectée (ces règles sont des erreurs bloquantes en CI).
- 11 fonctions dépassent 60 lignes et 1 dépasse une complexité cyclomatique de
  10 (règles `max-lines-per-function` / `complexity`, actuellement en
  `warn` — signalées, non corrigées automatiquement pour éviter un refactor
  de grande ampleur non validé par le client sur du code déjà en production).
- Ratio de commentaires réel : voir `preuves/metriques-qualite-*.txt` (rapporté
  tel quel, y compris s'il sort de la cible 8–15% — le projet privilégie des
  identifiants explicites à des commentaires qui répéteraient le code, voir
  `AGENTS.md`/`AI-HANDOFF.md`).

## 5. Ce que cette charte ne couvre pas

Les noms de variables/fonctions ne sont pas vérifiés automatiquement (pas de
règle ESLint de type `id-match` activée) : la conformité `camelCase` ci-dessus
est observée par relecture, pas mesurée par un outil. À faire évoluer si le
projet grandit.
