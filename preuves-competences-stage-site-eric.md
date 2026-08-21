# Preuves de compétences — projet site-eric

Document préparé pour aider le tuteur à remplir la fiche d'évaluation
« Concepteur développeur d'applications numériques — Niveau 6 ».

**Important** : ceci est un document de préparation, pas la fiche officielle.
Chaque ligne "oui/non" reste une attestation du tuteur, sur la base de ce qu'il
a réellement observé. Ce document rassemble des preuves concrètes tirées du
projet `site-eric` pour faciliter et accélérer cette évaluation — le tuteur
garde la responsabilité de confirmer, nuancer ou retirer chaque élément.

Repère chronologique : travail réalisé sur plusieurs sessions entre le
2026-08-19 et le 2026-08-21, historique complet dans `git log` et dans
`AI-HANDOFF.md` / `bmad-07-delivery-doc-site-eric.txt`.

---

## Bloc 1 — Concevoir des applications numériques en intégrant les recommandations de sécurité

**Formaliser les procédures des services utilisateurs pour recenser les résultats attendus.**
`AI-HANDOFF.md` documente systématiquement les besoins confirmés vs
provisoires (sections 4-6), avec une source de vérité claire en cas de
contradiction (section 8).

**Prendre en compte les impératifs utilisateurs en respectant les contraintes des recommandations qualité de la norme en vigueur pour l'architecture des logiciels.**
Architecture monorepo modulaire (npm workspaces, `apps/` + `packages/`),
conventions Next.js App Router respectées, TypeScript strict.

**Concevoir l'architecture d'une solution fiable... / Concevoir des services d'accès aux données indépendants du mode de stockage en garantissant la sécurité des données...**
`apps/web/src/lib/content-store.ts` : couche d'accès aux données découplée du
stockage (fichier JSON aujourd'hui, migrable vers une base sans changer les
appelants), écriture atomique (fichier temporaire + renommage) pour éviter
toute corruption en cas d'interruption.

**Envisager toutes les possibilités, même les plus improbables, pour livrer un logiciel déverminé.**
21 tests unitaires (Vitest) + 17 tests end-to-end (Playwright) couvrant les
cas limites : JSON malformé, corps de requête trop volumineux, origine
falsifiée, honeypot anti-bot, rate limiting, échec d'écriture concurrente sur
Windows (bug réel trouvé et corrigé avec un mécanisme de nouvelle tentative).

**Estimer la charge de traitement et la puissance de calcul nécessaire proportionnellement au nombre d'utilisateurs simultanés.**
Rate limiting implémenté (5 requêtes/minute/client) ; limite connue du
stockage en mémoire documentée explicitement pour anticiper un passage
multi-instance (solution notée : Redis/Upstash).

**Respecter une norme de présentation des écrans... accessibilité à différents niveaux de handicap.**
Audit d'accessibilité automatisé (axe-core, critères WCAG 2 A/AA) intégré à
la CI, exécuté sur les 9 pages publiques. A trouvé et corrigé de vrais
défauts : contrastes de texte insuffisants (plusieurs composants), structure
HTML `<dl>` invalide. Navigation clavier vérifiée (indicateurs de focus).

**Identifier les risques et leur niveau de criticité pour permettre leur prévention.**
Limites et risques documentés explicitement à chaque livraison
(`bmad-07-delivery-doc-site-eric.txt`) : vulnérabilité CVE évitée en amont
sur une dépendance (`sharp`), faille de contrôle d'origine trouvée et
corrigée avant mise en production (voir plus bas).

**Orienter son style de programmation... code lisible, maintenable, robuste, fiable, efficace par une approche méthodologique objets.**
TypeScript strict, validation par schémas Zod typés, composants réutilisables
(`Field`, `ColorField` dans l'éditeur admin), séparation claire des
responsabilités par fichier/module.

**Garantir un accès sécurisé aux données en évitant toute corruption... par l'usage de contraintes d'intégrité et de déclencheurs.**
Validation Zod stricte avant toute écriture (`updateContent`), route
d'écriture protégée par authentification, écriture atomique déjà citée.

---

## Bloc 2 — Piloter un projet DevOps de développement d'application numérique

**Formaliser les procédures des services utilisateurs en contrôlant le respect du management des processus de l'entreprise.**
Ordre de priorité et consignes de reprise formalisés (`AI-HANDOFF.md`
sections 13-16), respectés à chaque session.

**Réaliser une réingénierie d'un processus de l'entreprise... amélioration des résultats et/ou des conditions de travail.**
Remplacement du contenu figé dans le code (fichier `.ts` statique) par un
système de contenu éditable en direct depuis un panneau d'administration
(JSON + formulaire), sans reconstruction ni redémarrage — gain opérationnel
direct pour le client final.

**Formaliser la circulation des documents générés en identifiant les acteurs concernés et leur rôle...**
Documentation en cascade avec ordre de priorité explicite en cas de
contradiction : réponses client > `AI-HANDOFF.md` > code/tests > doc de
livraison > documents BMAD initiaux (`AI-HANDOFF.md` section 8). Traçabilité
des réponses client conservée telle quelle (`reponses-client-2026-08-20.txt`).

**Modéliser une base de données adaptée aux attentes en formalisant les règles de gestion...**
Schéma de données complet et typé (`packages/validators/src/content.ts`) :
règles de longueur, formats (e-mail, couleur hexadécimale), structures
imbriquées (témoignages, offres, valeurs), conçu pour servir de contrat de
migration vers une vraie base de données (documenté dans
`apps/web/content-data/README.md`).

**S'insérer dans l'urbanisation présente et future du système d'informations en concevant des éléments logiciels réutilisables et structurés en couches.**
Architecture en couches explicite : schéma de validation → couche d'accès
aux données → route API → interface d'administration, chaque couche
remplaçable indépendamment (ex. : passage futur du fichier JSON à une base
de données sans toucher aux pages qui consomment le contenu).

**Choisir le degré de réutilisation à utiliser selon le cas de figure...**
Réutilisation du composant `Field` générique pour ~150 champs de formulaire
plutôt que de dupliquer le code ; réutilisation du mécanisme d'authentification
existant plutôt que d'en construire un nouveau pour la route d'administration
du contenu.

**Utiliser l'expérience vécue pour anticiper l'avenir en vue d'estimer des délais de réalisation...**
Périmètre V1 / V1.5 / V2 explicitement délimité et documenté
(`AI-HANDOFF.md` section 5), avec justification de ce qui est reporté et
pourquoi.

**Coordonner un projet de développement en utilisant les outils et méthodologies de gestion de projet Agile...**
Documents BMAD (brief, PRD, spec UX, architecture, backlog, QA/sécurité,
livraison), CI/CD automatisée, livraisons itératives courtes avec validation
systématique à chaque étape.

**Clôturer une mission de développement en faisant valider le livrable par les parties concernées...**
Confirmation explicite demandée avant chaque commit ; validation complète
(lint, typecheck, tests, build, E2E) obligatoire avant toute livraison,
documentée dans chaque entrée du journal de livraison.

**Adapter son discours à l'auditoire...**
Communication systématiquement en français, sans jargon inutile, adaptée au
niveau technique du client (explicitement noté : "développeur en
apprentissage" dans `AI-HANDOFF.md`).

**Réaliser la procédure d'intégrabilité d'un logiciel ou d'un correctif dans l'environnement de tests selon les bonnes pratiques ITIL...**
Pipeline CI GitHub Actions (`.github/workflows/ci.yml`) : lint, typecheck,
tests unitaires avec couverture, build, installation des navigateurs
Playwright, tests E2E — exécuté automatiquement sur chaque push et pull
request vers `main`, vérifié vert avant toute fusion.

**Interagir efficacement dans un environnement de travail collaboratif...**
Échanges itératifs avec le client (questionnaire, relance sur les
informations manquantes, clarifications par questions ciblées plutôt que par
hypothèses non vérifiées).

**User d'une communication professionnelle tant en français qu'en anglais...**
Code et messages de commit rédigés en anglais (convention professionnelle
standard), documentation et échanges client en français.

---

## Bloc 3 — Développer des applications numériques

**Utiliser les ressources à sa disposition ou faire appel si besoin à un expert externe...**
Consultation systématique de la documentation officielle Next.js embarquée
dans le projet avant toute implémentation (version récente avec changements
significatifs par rapport aux versions antérieures).

**Décomposer un problème complexe en sous-problèmes...**
Exemple concret : bug de blocage du formulaire de contact derrière un proxy
(tunnel Cloudflare). Démarche : reproduction du bug en conditions réelles →
instrumentation temporaire (log de diagnostic) pour isoler la cause exacte
(mauvaise source d'origine réseau utilisée) → correctif ciblé → tests de
non-régression ajoutés → vérification en conditions réelles après correction.

**Traduire une solution algorithmique dans un langage de codage informatique avec l'utilitaire approprié.**
TypeScript / Next.js (React Server Components), Zod pour la validation,
Tailwind CSS pour le style.

**Modifier un algorithme sans générer de dysfonctionnements...**
Suite de validation complète (lint/typecheck/tests/build/E2E) systématiquement
repassée après chaque modification, avant toute livraison.

**Remédier aux erreurs de codage ou de logique en comprenant ou interprétant les messages d'erreur du compilateur ou du système d'exploitation...**
Plusieurs bugs réels diagnostiqués et corrigés à partir des messages
d'erreur : échec d'écriture de fichier intermittent sous Windows (code
`EPERM`), avertissement du compilateur Turbopack sur le traçage de fichiers,
erreur de configuration empêchant la lecture des variables d'environnement
en développement local.

**Intégrer des éléments logiciels hétérogènes... pour produire des exécutables livrables.**
Assemblage cohérent de briques hétérogènes : conteneur Docker, serveur
Next.js en mode autonome, tunnel réseau (Cloudflare), tests navigateur
automatisés (Playwright), traitement d'image (`sharp`), extraction de
données depuis un fichier PDF fourni par le client (`pypdf`).

**Préparer des jeux d'essai en envisageant toutes les possibilités dans le but de livrer un logiciel déverminé.**
21 tests unitaires + 17 tests end-to-end, couvrant les cas nominaux et les
cas limites (déjà détaillés ci-dessus).

**Estimer son taux de disponibilité réel et rendre compte de son travail en renseignant l'outil de suivi...**
Journal de livraison horodaté et détaillé à chaque session
(`bmad-07-delivery-doc-site-eric.txt`, 24 entrées numérotées), historique
Git complet avec messages de commit explicites.

---

## Bloc 4 — Réaliser une interface d'échange de données informatisées

**Procéder à une analyse organique d'un logiciel existant...**
Lecture systématique du code existant avant toute modification, respect de
l'architecture et des conventions déjà en place plutôt que réécriture non
justifiée.

**Faire des analogies et des différenciations entre les données à échanger entre logiciels...**
Conception du schéma de données (`content.ts`) formalisant précisément la
structure échangée entre le formulaire d'administration (navigateur) et le
serveur (fichier de contenu).

**Produire des données indisponibles en agrégeant, consolidant ou calculant automatiquement ces nouvelles données... dans le respect de la RGPD.**
Construction du contenu du site à partir de sources hétérogènes fournies par
le client (réponses textuelles à un questionnaire + document PDF), sans
invention d'aucune donnée absente — principe de minimisation respecté,
politique de confidentialité rédigée en conséquence.

**Permettre l'exportation et l'importation de données entre logiciels en utilisant des formats compatibles...**
Route API (`POST /api/admin/content`) échangeant des données au format JSON
standard, validées par le même schéma côté client et serveur.

**Écrire des scripts système en langage de commande ou en shell système pour automatiser l'installation, la configuration de systèmes d'exploitation et de middleware...**
`Dockerfile` multi-étapes (dépendances / build / exécution), fichier
`docker-compose.yml`, scripts d'automatisation PowerShell/Batch pour lancer
l'environnement de démonstration en une commande, pipeline CI en YAML.

---

## Évaluation des compétences relationnelles

Cette section porte sur l'observation directe en situation professionnelle
(intégration dans l'équipe, comportement, posture, prise d'initiative). Elle
ne peut pas être documentée à partir des seuls livrables techniques : c'est
au tuteur de la renseigner sur la base de ce qu'il a réellement constaté.

---

*Document généré pour préparer l'évaluation — à adapter, nuancer ou
compléter librement par le tuteur avant de remplir la fiche officielle.*
