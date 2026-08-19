# Passation IA - Site Eric

Derniere mise a jour : 2026-08-19 (ajout tests Vitest, CI GitHub Actions,
Dockerisation, tests E2E Playwright et corrections d'accessibilite)

Ce document est le point d'entree recommande pour toute IA ou tout developpeur
qui reprend le projet. Il distingue les besoins confirmes, les hypotheses de la
maquette, le code reellement implemente et les fonctionnalites seulement prevues.

## 1. Demarrage rapide pour la prochaine IA

1. Lire ce fichier en entier.
2. Lire `README.md` pour les commandes et la configuration locale.
3. Consulter `bmad-07-delivery-doc-site-eric.txt` pour l'etat de livraison.
4. Lire le fichier BMAD specialise avant une modification importante : PRD, UX,
   architecture, backlog ou securite.
5. Inspecter le code concerne avant de proposer ou d'implementer une solution.
6. Executer `npm run lint`, `npm run typecheck` et `npm run build` avant livraison.

Depot GitHub : https://github.com/owndji/site-eric

Branche principale : `main`

Premier commit publie : `c7f4f57` (`first commit`)

## 2. Facon de travailler avec le proprietaire du projet

- Langue de communication : francais.
- Niveau technique : developpeur en apprentissage, capable de lancer des commandes
  et de lire du code, mais les explications doivent rester claires et concretes.
- Ton prefere : direct, simple et sans jargon inutile.
- Il souhaite que l'IA implemente ce qu'elle peut de maniere autonome.
- Poser une question uniquement lorsqu'une reponse change materiellement le produit,
  la securite, les donnees personnelles, le paiement ou le cadre legal.
- Ne pas s'arreter a une proposition si la modification demandee peut etre realisee.
- Le projet ne doit pas devenir un monolithe desorganise.
- Respecter l'architecture modulaire existante et eviter les microservices pour la V1.
- Ne jamais inventer une biographie, un temoignage, un client, une certification,
  un tarif, une information legale ou une autorisation de diffusion.

## 3. Produit

Le projet est un site professionnel pour une personne qui exerce comme formateur
theatral et accompagne la communication orale et la prise de parole en public.

Objectifs confirmes par le client :

- presenter son activite ;
- generer des demandes de contact ;
- presenter ses formations et ateliers ;
- permettre a terme des reservations en ligne.

Positionnement provisoire de la maquette :

> Prendre la parole avec justesse, presence et confiance grace aux outils du
> theatre.

Ce positionnement doit etre reecrit ou confirme apres reception des reponses du
client.

## 4. Informations deja confirmees par le client

### Contenu

- Il n'a pas encore fourni les textes de presentation.
- La biographie et le parcours professionnel doivent etre mis en avant.
- Les prestations concernent la communication orale et la prise de parole en public.
- Il dispose de tres peu de temoignages ou references pour le moment.
- Les photos, videos, le logo et leurs droits de publication ne sont pas confirmes.

### Pages et fonctions souhaitees

- Accueil
- A propos
- Formations / ateliers
- Methode pedagogique
- References / temoignages
- Galerie photos / videos
- Contact et formulaire de contact
- Prise de rendez-vous
- Reservation d'ateliers
- Paiement en ligne
- Blog / actualites
- Newsletter
- Espace administrateur pour modifier les contenus

Tous ces elements sont souhaites a terme. Ils ne sont pas tous inclus dans la V1.

### Identite visuelle

- Aucune charte graphique definitive.
- Aucun logo confirme.
- Site de reference fourni : https://www.ambreblanes.com/
- S'inspirer de sa clarte, de l'incarnation personnelle, de la presentation des
  offres et des appels a l'action, sans copier son design ni ses textes.

### Technique et diffusion

- Aucun nom de domaine achete a ce jour.
- Aucun hebergement choisi.
- Site multilingue souhaite, avec francais en premier et anglais plus tard.
- Optimisation Google demandee.
- Activite exercee en France : RGPD et informations legales necessaires.
- Les contenus peuvent etre modifies par des developpeurs au debut.

## 5. Perimetre produit retenu

### V1 actuelle

- site vitrine en francais ;
- pages publiques principales ;
- interface responsive ;
- contenus provisoires centralises ;
- formulaire de contact securise ;
- pages legales sous forme de trames ;
- SEO technique de base ;
- espace `/admin` de preparation protege par Basic Auth ;
- edition de tous les textes du site depuis `/admin/contenu` (solution legere
  par fichier JSON, sans base de donnees ni comptes utilisateur individuels,
  voir section 6) ;
- architecture prete pour le multilingue et les modules futurs.

### V1.5 envisagee

- authentification admin avec sessions (comptes individuels, pas seulement la
  Basic Auth partagee actuelle) ;
- base PostgreSQL et Prisma ;
- gestion des medias et des articles depuis l'admin (l'edition des textes,
  elle, est deja livree en V1 — voir section 6) ;
- integration d'un outil de rendez-vous ;
- collecte newsletter avec consentement ;
- premiers contenus anglais.

### V2 envisagee

- reservation avec dates, creneaux ou places limitees ;
- paiement Stripe ;
- e-mails automatiques de confirmation ;
- gestion des inscriptions ;
- blog et newsletter avances ;
- back-office complet ;
- version francaise et anglaise complete.

Ne pas implementer les paiements, les reservations complexes ou une collecte de
newsletter tant que les offres, tarifs, conditions, consentements et parcours
metier ne sont pas confirmes.

## 6. Etat reel de l'implementation

### Pages disponibles

- `/`
- `/a-propos`
- `/formations-ateliers`
- `/methode-pedagogique`
- `/references-temoignages`
- `/galerie`
- `/contact`
- `/mentions-legales`
- `/politique-confidentialite`
- `/admin`
- `/admin/contenu`

### Interface

- Header fixe et navigation desktop.
- Menu mobile accessible.
- Footer et liens legaux.
- Design chaleureux : ivoire, anthracite, bordeaux, terracotta, sauge et or.
- Typographie serif pour les titres et sans-serif pour les textes.
- Composants partages : `PageHero`, `SectionHeading`, `CtaBand` et
  `TemporaryNote`.
- Visuel temporaire genere par IA dans
  `apps/web/public/images/hero-atelier-temporaire.jpg` (converti en JPEG
  optimise le 2026-08-19, ~120 Ko contre ~2 Mo pour le PNG d'origine).

Le visuel temporaire ne represente pas le client et doit etre remplace par une
photo autorisee avant publication.

### Formulaire de contact

Code principal :

- `apps/web/src/features/contact/contact-form.tsx`
- `apps/web/src/app/api/contact/route.ts`
- `packages/validators/src/index.ts`
- `packages/email/src/index.ts`

Protections implementees :

- validation HTML utile ;
- validation serveur Zod ;
- trim et limites de longueur ;
- honeypot ;
- limite de corps HTTP ;
- verification de l'origine lorsqu'elle est fournie, calculee a partir des
  en-tetes `X-Forwarded-Proto`/`X-Forwarded-Host` (avec repli sur `Host`) et
  non de `request.nextUrl.origin` (bug corrige le 2026-08-19 : ce dernier
  reflete l'adresse d'ecoute interne du serveur — `https://0.0.0.0:3000`
  observe derriere le conteneur Docker — et rejetait a tort les demandes
  legitimes envoyees via un reverse proxy comme Cloudflare Tunnel) ;
- rate limiting en memoire : cinq demandes par minute et par cle client ;
- reponses `no-store` ;
- pas de donnees personnelles completes dans les logs.

L'envoi transactionnel est code pour Brevo ou Resend. En developpement, sans
configuration, le formulaire fonctionne en mode apercu et renvoie HTTP 202. En
production, l'API renvoie une erreur 503 si aucun fournisseur n'est configure,
afin de ne jamais afficher un faux succes.

Limite connue : le rate limiting en memoire ne convient pas a plusieurs instances
serverless. Prevoir Redis, Upstash ou un service equivalent au moment du choix de
l'hebergement si le trafic ou l'architecture l'exigent.

### Administration

- `/admin` est protege par Basic Auth dans `apps/web/src/proxy.ts`, dont le
  matcher couvre aussi `/api/admin/:path*` (route d'ecriture des contenus).
- Aucun formulaire de connexion avec session n'existe.
- Aucun utilisateur n'est stocke en base.
- Le tableau de bord affiche l'etat de preparation des modules, plus un lien
  vers `/admin/contenu`.
- Cette protection est temporaire et ne doit pas devenir le back-office final.

### Edition des contenus (`/admin/contenu`)

Ajoutee le 2026-08-19 pour repondre au besoin explicite du proprietaire du
projet (« modifier tous les textes facilement »), en dehors du perimetre
initial de la V1.

- Textes stockes dans `apps/web/content-data/site-content.json`, valides par
  le schema Zod `packages/validators/src/content.ts`
  (`siteContentSchema`/`SiteContentData`).
- Lecture/ecriture via `apps/web/src/lib/content-store.ts`
  (`getContent`/`updateContent`), ecriture atomique (fichier temporaire puis
  renommage).
- `POST /api/admin/content` (route protegee, validation Zod complete,
  reponses `no-store`) reecrit le fichier ; le formulaire est dans
  `apps/web/src/features/admin/content-editor.tsx`.
- Toutes les pages publiques + le layout racine (nom de marque, metadata,
  JSON-LD, manifest) lisent ce fichier a chaque requete
  (`export const dynamic = "force-dynamic"` sur chaque page) : plus de pages
  pre-generees statiquement (`○`) pour le contenu editorial, toutes en rendu
  a la demande (`ƒ`) dans la sortie de `next build`. Voir README.md, section
  "Journal technique detaille", point 9, pour le detail des raisons
  techniques (dont un avertissement Turbopack resolu en alignant le `WORKDIR`
  du conteneur Docker sur `apps/web`).
- En Docker, ce fichier est monte en volume (`docker-compose.yml`) pour que
  les modifications survivent aux redemarrages du conteneur et restent
  suivies par git.
- Ancien fichier statique `apps/web/src/content/fr/site.ts` supprime (plus
  aucune reference) : c'est desormais `content-data/site-content.json` la
  source de verite pour les textes.
- Les 9 couleurs de la charte graphique (ivoire, blanc chaud, encre,
  bordeaux, terracotta, cuivre, sauge, brume, or) sont egalement editables
  depuis `/admin/contenu`, via des variables CSS injectees par le layout
  (`apps/web/src/lib/colors.ts`) et une configuration Tailwind adaptee
  (`apps/web/tailwind.config.ts`). Voir README.md, section "Journal
  technique detaille", point 10.
- `npm run dev` / `npm run start` chargent desormais le `.env` racine via
  `dotenv-cli` (bug corrige le 2026-08-19 : Next.js, lance depuis `apps/web`,
  ne lisait auparavant jamais le `.env` de la racine du monorepo en local —
  seul Docker fonctionnait correctement, via `docker-compose.yml`).

Limite assumee (a ne pas confondre avec la V1.5) : un seul fichier partage,
pas de comptes utilisateur individuels, pas de gestion de medias ni
d'articles, pas de fusion par champ en cas d'enregistrements concurrents
(le second ecrase le premier). Voir section 5 pour la distinction avec la
base de donnees editoriale prevue en V1.5.

### Base de donnees et authentification

- `packages/db` et `packages/auth` sont des packages de preparation.
- PostgreSQL n'est pas connecte.
- Prisma n'est pas installe ni configure.
- Auth.js et Better Auth ne sont pas installes.
- Aucun schema de donnees ni migration n'est actif.

Cette distinction est importante : l'architecture cible est documentee, mais la
DB et la vraie authentification ne sont pas terminees.

### SEO et securite

- Metadata globale et metadata par page.
- Open Graph et image sociale temporaire.
- JSON-LD `WebSite` seulement.
- Sitemap, robots et manifest.
- `robots.txt` bloque l'indexation tant que `NEXT_PUBLIC_SITE_URL` n'est pas une
  URL HTTPS.
- Headers : `nosniff`, protection frame, Referrer-Policy, Permissions-Policy,
  COOP et CSP limitee aux directives compatibles avec l'application actuelle.
- HTTPS devra etre fourni par l'hebergement de production.

Ne pas ajouter de schema `Person`, `ProfessionalService`, d'adresse ou de donnees
locales tant que l'identite et la zone d'intervention ne sont pas confirmees.

### RGPD et legal

- Consentement explicite sur le formulaire.
- Page de confidentialite structuree.
- Mentions legales structurees.
- Aucun analytics n'est active actuellement.
- Aucun bandeau cookies n'est necessaire tant qu'aucun traceur soumis au
  consentement n'est charge.

Les pages legales sont des trames de travail, pas des textes juridiquement
valides. Elles contiennent encore des champs `a completer`.

## 7. Architecture technique

Le projet est un monorepo npm workspaces, organise comme un monolithe modulaire :

```text
apps/
  web/                 Application Next.js
packages/
  auth/                Preparation de l'authentification
  config/              Configuration et locales
  db/                  Preparation de la base de donnees
  email/               Fournisseurs Brevo et Resend
  security/            Helpers de securite
  ui/                  Utilitaires UI partages
  validators/          Schemas Zod
```

Stack actuelle :

- Next.js 16.3.1 avec App Router
- React 19
- TypeScript strict
- Tailwind CSS 3
- Zod
- Lucide React
- npm workspaces

Ne pas decouper en microservices pour la V1. Ajouter un package seulement s'il
correspond a une vraie limite fonctionnelle partagee. Les composants propres au
site restent dans `apps/web`.

## 8. Contenus et sources de verite

Ordre de priorite en cas de contradiction :

1. Reponses recentes et explicites du client.
2. `AI-HANDOFF.md`.
3. Code actuel et tests.
4. Mise a jour de livraison dans `bmad-07-delivery-doc-site-eric.txt`.
5. PRD et documents BMAD initiaux.
6. Hypotheses de maquette.

Fichiers principaux :

- `apps/web/content-data/site-content.json` : tous les textes provisoires du
  site (promesse, benefices, offres, methode, pages legales, etc.), modifiable
  depuis `/admin/contenu` (voir section 6, "Edition des contenus").
- `questionnaire-client-site-eric.txt` : questions encore sans reponse.
- `recap-bmad-site-eric.txt` : historique fonctionnel.
- `bmad-01-analyst-brief-site-eric.txt` : brief.
- `bmad-02-pm-prd-site-eric.txt` : exigences produit.
- `bmad-03-ux-spec-site-eric.txt` : UX et direction artistique.
- `bmad-04-architect-spec-site-eric.txt` : architecture cible.
- `bmad-05-story-backlog-site-eric.txt` : stories V1, V1.5 et V2.
- `bmad-06-qa-security-site-eric.txt` : controles qualite et securite.
- `bmad-07-delivery-doc-site-eric.txt` : livraison et etat courant.
- `prompts-bmad-site-eric.txt` : prompts d'agents BMAD.

Certains documents BMAD decrivent une cible plus large que le code actuel. Ne
pas considerer une fonctionnalite comme implementee uniquement parce qu'elle est
mentionnee dans ces documents.

## 9. Variables d'environnement

La liste de reference se trouve dans `.env.example`.

Variables actuelles importantes :

```env
ADMIN_BASIC_USER=
ADMIN_BASIC_PASSWORD=
EMAIL_PROVIDER=
EMAIL_FROM=
EMAIL_TO=
BREVO_API_KEY=
RESEND_API_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Regles :

- Ne jamais committer `.env`.
- Ne jamais demander a l'utilisateur de coller une cle secrete dans le chat.
- `EMAIL_TO` pourra etre l'adresse Gmail du client.
- `EMAIL_FROM` doit etre une adresse verifiee par le fournisseur.
- Utiliser `EMAIL_PROVIDER=brevo` ou `EMAIL_PROVIDER=resend`.
- Les variables Stripe restent vides tant que le paiement n'est pas implemente.

## 10. Commandes

Installation et developpement :

```powershell
npm install
npm run dev
```

Site local : http://localhost:3000

Validation obligatoire :

```powershell
npm run lint
npm run typecheck
npm run build
```

## 11. Baseline qualite connue

Derniere validation complete : 2026-08-19 (session Docker + E2E + accessibilite).

- `npm run lint` : OK.
- `npm run typecheck` : OK.
- `npm run test` : OK, 19 tests Vitest (schema Zod contact + route API contact).
- `npm run build` : OK (`output: "standalone"` actif).
- `npm run test:e2e` : OK, 15 tests Playwright (navigation, formulaire de
  contact, `/admin`, sitemap/robots, audit accessibilite axe-core WCAG 2 A/AA
  sur les 9 pages publiques).
- Image Docker (`docker build` + `docker run`) : build OK, toutes les pages
  publiques verifiees en HTTP 200, `/admin` en 401 sans identifiants.
- Audit npm : zero vulnerabilite connue a cette date (y compris apres ajout de
  `sharp`, pinnee en `^0.35.3` pour eviter la CVE des versions `<0.35.0`).
- CI GitHub Actions (`.github/workflows/ci.yml`) execute lint, typecheck, test,
  build, installation des navigateurs Playwright puis tests E2E sur chaque push
  et pull request vers `main`.
- Toutes les pages, sitemap, robots et manifest : HTTP 200.
- Contact valide en mode apercu : HTTP 202.
- Contact invalide : HTTP 400.
- Origine etrangere : HTTP 403.
- Sixieme demande dans la meme minute : HTTP 429.
- Admin sans identifiants : HTTP 401.

Les tests couvrent : validation des champs (longueurs, e-mail, consentement,
honeypot), verification d'origine, taille de corps, rate limiting et mode
apercu de l'envoi d'e-mail. Ils ne couvrent pas encore l'envoi reel via Brevo
ou Resend (necessite des cles API reelles, hors scope tant que le fournisseur
n'est pas confirme).

L'audit accessibilite automatise (axe-core via Playwright, criteres WCAG 2 A et
AA) a mis en evidence et corrige plusieurs contrastes de texte insuffisants
(footer, en-tete, cartes d'offres, bandeau CTA, formulaire de contact) et une
structure `<dl>` invalide sur `/formations-ateliers`. Cet audit reste
automatise : une QA visuelle manuelle desktop et mobile dans un navigateur reel
(rendu fin, zoom, lecteur d'ecran) est toujours recommandee avant publication.

## 12. Informations encore attendues du client

Le questionnaire complet est dans `questionnaire-client-site-eric.txt`.

Elements les plus bloquants pour finaliser la V1 :

- nom, prenom, nom d'activite et titre professionnel ;
- coordonnees et zone d'intervention ;
- publics prioritaires ;
- offres exactes, programmes, formats, durees et tarifs ;
- biographie, parcours, valeurs et methode personnelle ;
- photos et videos avec droits ;
- temoignages et references avec autorisations ;
- preferences visuelles detaillees ;
- tutoiement ou vouvoiement ;
- mots-cles et zones geographiques SEO ;
- statut, SIRET, adresse et responsable de publication ;
- priorite entre rendez-vous, reservation, paiement, admin, blog, newsletter et
  anglais ;
- regles de reservation, paiement, annulation et remboursement ;
- contenus modifiables par l'admin ;
- langues, traducteur et calendrier de lancement ;
- budget mensuel pour les services.

## 13. Taches bloquees et non bloquees

Peuvent avancer sans nouvelles reponses :

- ~~ajouter des tests unitaires pour le schema Zod~~ fait le 2026-08-19
  (`packages/validators/src/index.test.ts`) ;
- ~~ajouter des tests d'integration de l'API contact~~ fait le 2026-08-19
  (`apps/web/src/app/api/contact/route.test.ts`) ;
- ~~ajouter une CI GitHub pour lint, typecheck et build~~ fait le 2026-08-19,
  etendue aux tests (`.github/workflows/ci.yml`) ;
- ~~configurer des tests E2E~~ fait le 2026-08-19 (Playwright, `e2e/`,
  `playwright.config.ts`, integres a la CI) ;
- ~~auditer l'accessibilite~~ fait partiellement le 2026-08-19 : audit
  automatise axe-core (WCAG 2 A/AA) sur les 9 pages publiques, integre en CI ;
  contrastes et structure `<dl>` corriges. Reste a faire : audit manuel
  clavier/lecteur d'ecran et revue du responsive sur appareils reels ;
- ameliorer la documentation technique : fait partiellement le 2026-08-19
  (README section "Deploiement Docker" et tests E2E) ;
- ~~preparer une base de deploiement Docker, sans acheter de service~~ fait le
  2026-08-19 (`Dockerfile`, `docker-compose.yml`, build multi-stage
  `output: "standalone"`, verifie en local). Le choix de l'hebergement definitif
  et de l'option d'exposition reseau pour une demo client reste a valider
  (voir README, "Rendre la demo visible par le client depuis chez lui") ;
- ~~optimiser l'image temporaire~~ fait le 2026-08-19 (PNG 1,9 Mo converti en
  JPEG optimise ~120 Ko via `sharp`, `hero-atelier-temporaire.jpg`).

Doivent attendre une decision ou du contenu :

- textes finaux et identite de marque ;
- vraie photo principale et galerie ;
- donnees structurees Person / ProfessionalService ;
- domaine, hebergement et analytics ;
- fournisseur email reel et test de delivrabilite ;
- schema DB final et choix Auth.js / Better Auth ;
- rendez-vous, reservation et paiement ;
- CGV, politique d'annulation et mentions legales finales ;
- version anglaise finale.

## 14. Priorites recommandees a la reprise

1. Integrer les reponses du client sans inventer les champs manquants.
2. Remplacer le nom provisoire, les textes, les offres et l'image principale.
3. Completer les informations legales et les droits medias.
4. Confirmer le perimetre exact du lancement.
5. Choisir domaine, hebergement et service email.
6. Configurer l'envoi reel et effectuer un test de bout en bout.
7. Faire la QA visuelle manuelle (desktop, mobile, clavier, lecteur d'ecran) ;
   l'audit d'accessibilite automatise (axe-core) est fait depuis le 2026-08-19.
8. ~~Ajouter la CI.~~ Fait le 2026-08-19 (`.github/workflows/ci.yml`), etendue
   aux tests E2E le meme jour.
9. Implementer DB et authentification seulement si le back-office est confirme
   pour la version concernee.
10. Traiter reservation et paiement comme modules separes apres validation du
    parcours metier.
11. Valider avec le proprietaire du projet l'option d'exposition reseau pour
    montrer la demo Docker au client (tunnel temporaire recommande, voir
    README) avant de la mettre en place.

## 15. Definition of Done avant publication publique

- Tous les contenus provisoires sont remplaces ou explicitement valides.
- Le nom de marque est confirme.
- Les offres, tarifs et modalites sont exacts.
- Les medias ont une autorisation et des textes alternatifs adaptes.
- Les temoignages ont une autorisation de publication.
- Mentions legales et confidentialite sont completes et validees.
- Domaine HTTPS configure dans `NEXT_PUBLIC_SITE_URL`.
- Envoi email reel teste avec une adresse expediteur verifiee.
- Admin protege par une solution proportionnee aux fonctions actives.
- Analytics absent ou configure selon le consentement requis.
- Lint, typecheck, build, tests API et tests E2E passent.
- Responsive, clavier, contrastes, formulaires et erreurs sont verifies.
- Aucun secret ni contenu client confidentiel n'est present dans Git.
- Audit des dependances effectue juste avant le deploiement.

## 16. Consigne de reprise pour une IA

Avant toute modification, expliquer brievement ce qui va etre inspecte et
pourquoi. Lire les fichiers concernes, conserver les changements existants,
implementer jusqu'aux tests et signaler clairement ce qui reste bloque par les
reponses du client. Ne pas transformer les hypotheses provisoires en faits.
