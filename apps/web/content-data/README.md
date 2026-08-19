# Contenus du site

Les textes publics du site sont centralises dans `site-content.json`, valide
par le schema Zod `packages/validators/src/content.ts`
(`siteContentSchema`). Ce fichier est lu a chaque requete par les pages
publiques (`apps/web/src/lib/content-store.ts`) et modifiable depuis
`/admin/contenu`, sans reconstruire le site.

- Les offres, temoignages et informations legales ne doivent jamais etre
  inventes : seuls des textes provisoires explicitement neutres y figurent
  tant que le client n'a pas repondu (voir `AI-HANDOFF.md`).
- Multilingue prevu mais non implemente : quand les traductions anglaises
  seront fournies et validees, prevoir un fichier separe par langue (par
  exemple `site-content.en.json`) plutot que de melanger les langues dans un
  seul fichier, et adapter `content-store.ts` pour choisir le fichier selon la
  locale demandee.
- Quand la base de donnees editoriale de la V1.5 sera mise en place, ce
  schema Zod sert de contrat de donnees de reference pour la migration.
