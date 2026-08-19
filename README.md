# Site Eric

Site modulaire Next.js pour un formateur en theatre, communication orale et
prise de parole en public.

La version actuelle est une V1 de travail : l'interface, les parcours et les
protections techniques sont en place, mais les informations du client restent
a integrer avant toute publication publique.

## Reprise du projet par une IA

Lire d'abord [`AI-HANDOFF.md`](AI-HANDOFF.md). Ce document rassemble le contexte
produit, les decisions, l'etat reel du code, les limites connues, les informations
attendues du client et l'ordre recommande pour poursuivre.

Le fichier [`PROMPT-REPRISE-IA.txt`](PROMPT-REPRISE-IA.txt) contient un prompt
court pret a fournir avec l'URL du depot.

## Demarrage local

```powershell
cd "C:\Users\owand\Documents\site eric"
npm install
npm run dev
```

Ouvrir ensuite `http://localhost:3000`.

## Verification

```powershell
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e
```

Les tests utilisent Vitest : schema Zod du formulaire de contact
(`packages/validators/src/index.test.ts`) et route `/api/contact`
(`apps/web/src/app/api/contact/route.test.ts`). Une CI GitHub Actions
(`.github/workflows/ci.yml`) execute lint, typecheck, tests, build et tests
E2E sur chaque push et pull request vers `main`.

### Tests E2E (Playwright)

Les tests dans `e2e/` couvrent la navigation (menu desktop et mobile), le
formulaire de contact (validation et mode apercu), la protection `/admin`, et
un controle d'accessibilite automatise (axe-core, criteres WCAG 2 A/AA) sur
chaque page publique.

```powershell
npx playwright install --with-deps chromium   # une seule fois
npm run test:e2e
```

Le serveur de developpement est demarre automatiquement par Playwright
(`playwright.config.ts`). En cas d'echec, un rapport HTML est genere dans
`playwright-report/`.

## Structure

- `apps/web` : application Next.js et pages publiques
- `apps/web/src/features` : fonctionnalites metier comme le contact
- `apps/web/src/content/fr` : contenus francais provisoires centralises
- `packages/ui` : utilitaires UI partages
- `packages/config` : configuration et locales
- `packages/validators` : schemas de validation
- `packages/security` : helpers de securite
- `packages/email` : envoi transactionnel Brevo ou Resend
- `packages/db` : future couche de donnees
- `packages/auth` : future authentification editoriale

## Configuration locale

Copier `.env.example` vers `.env` et renseigner uniquement les variables utiles.
Ne jamais versionner les secrets.

### Administration temporaire

La route `/admin` utilise une Basic Auth temporaire :

```env
ADMIN_BASIC_USER=admin
ADMIN_BASIC_PASSWORD=un-mot-de-passe-long-et-unique
```

Cette protection permet de reserver l'acces pendant la V1. Elle sera remplacee
par une authentification avec session lorsque le perimetre du back-office sera
valide.

### Formulaire de contact

Le formulaire fonctionne en mode apercu en developpement. Il valide les donnees
mais n'envoie pas d'e-mail tant qu'un fournisseur n'est pas configure.

Configuration Brevo :

```env
EMAIL_PROVIDER=brevo
EMAIL_FROM=adresse-expediteur-verifiee@example.fr
EMAIL_TO=adresse-gmail-du-client@gmail.com
BREVO_API_KEY=
```

Configuration Resend :

```env
EMAIL_PROVIDER=resend
EMAIL_FROM=adresse-expediteur-verifiee@example.fr
EMAIL_TO=adresse-gmail-du-client@gmail.com
RESEND_API_KEY=
```

En production, l'API renvoie une erreur si aucun fournisseur n'est configure afin
de ne jamais afficher un faux succes d'envoi.

## Deploiement Docker

Le site est dockerise pour permettre une demonstration au client sans acheter
d'hebergement. `apps/web/next.config.ts` utilise `output: "standalone"` pour
generer une image minimale.

### Construire et lancer l'image

```powershell
cp .env.example .env   # puis renseigner ADMIN_BASIC_USER / ADMIN_BASIC_PASSWORD au minimum
docker compose up --build
```

Le site est alors disponible sur `http://localhost:3000`. Pour l'arreter :
`docker compose down`.

Sans `docker compose`, equivalent manuel :

```powershell
docker build -t site-eric-web .
docker run --rm -p 3000:3000 --env-file .env site-eric-web
```

Points a savoir :

- `NEXT_PUBLIC_SITE_URL` est inline dans le JavaScript au moment du build (regle
  Next.js). Pour une URL publique differente de la valeur par defaut, la
  passer en argument de build : `docker compose build --build-arg
  NEXT_PUBLIC_SITE_URL=https://... web`, ou `docker build --build-arg
  NEXT_PUBLIC_SITE_URL=https://...`.
- Tant que `NEXT_PUBLIC_SITE_URL` ne commence pas par `https://`, `robots.txt`
  bloque volontairement l'indexation (voir section 5 de `AI-HANDOFF.md`) : sans
  danger pour une demo, a corriger avant une vraie mise en ligne.
- `/admin` reste proteger par Basic Auth : sans `ADMIN_BASIC_USER` /
  `ADMIN_BASIC_PASSWORD` dans `.env`, la route renvoie 401 pour tout le monde.

### Rendre la demo visible par le client depuis chez lui

Le conteneur Docker seul n'est accessible que sur la machine qui le fait
tourner. Option retenue et testee le 2026-08-19 : **Cloudflare Tunnel en mode
"quick tunnel"**, qui ne necessite aucun compte Cloudflare ni domaine.

```powershell
docker compose up -d              # site sur http://localhost:3000
cloudflared tunnel --url http://localhost:3000
```

`cloudflared` (installe via `winget install --id Cloudflare.cloudflared -e`)
affiche une URL publique du type `https://<mots-aleatoires>.trycloudflare.com`
qui redirige vers le conteneur local, sans ouvrir de port sur la box internet.
Cette URL est ephemere : elle cesse de fonctionner des que la commande
`cloudflared` est interrompue (`Ctrl+C`), et change a chaque nouveau lancement.
Elle a ete verifiee fonctionnelle (page d'accueil HTTP 200, `/admin` toujours
en 401) puis arretee volontairement apres verification.

Pour la reutiliser : relancer les deux commandes ci-dessus et transmettre la
nouvelle URL affichee au client. Pour l'arreter : `Ctrl+C` sur `cloudflared`
puis `docker compose down`.

Alternatives non retenues pour l'instant (voir le journal technique
ci-dessous pour le detail des raisons) : redirection de port sur la box
(deconseillee, expose directement la machine) et hebergement reel (solution
definitive, mais suppose domaine et hebergement encore a choisir, section 12
de `AI-HANDOFF.md`).

## Contenus a remplacer

Les textes provisoires sont principalement dans :

- `apps/web/src/content/fr/site.ts`
- `apps/web/src/app/a-propos/page.tsx`
- `apps/web/src/app/mentions-legales/page.tsx`
- `apps/web/src/app/politique-confidentialite/page.tsx`

Le visuel `apps/web/public/images/hero-atelier-temporaire.jpg` a ete genere pour
la maquette (converti en JPEG optimise, ~120 Ko contre ~2 Mo a l'origine). Il
doit etre remplace par une photographie validee par le client.

## Avant publication

- confirmer le nom, les coordonnees et la biographie ;
- remplacer les offres, programmes, durees et tarifs provisoires ;
- obtenir les droits de diffusion des photos, videos, logos et temoignages ;
- completer les mentions legales et la politique de confidentialite ;
- choisir le nom de domaine et renseigner `NEXT_PUBLIC_SITE_URL` en HTTPS ;
- configurer et tester le fournisseur d'e-mail ;
- remplacer la Basic Auth par une vraie authentification avant un back-office complet ;
- choisir l'hebergement et la solution de stockage avant d'activer la base ;
- decider de l'option d'exposition reseau pour les demos (tunnel, port ou
  hebergement reel, voir "Deploiement Docker" ci-dessus) ;
- lancer les controles lint, typecheck, tests, build et tests E2E.

Les documents BMAD et le questionnaire client sont conserves a la racine du
projet.

## Journal technique detaille (session du 2026-08-19)

Cette section explique ce qui a ete fait lors de la session de dockerisation,
tests E2E et accessibilite, et **pourquoi** chaque option a ete choisie plutot
qu'une autre. Le suivi court, sans justification, reste dans
`bmad-07-delivery-doc-site-eric.txt` (section 18) et dans `AI-HANDOFF.md`
(sections 11 et 13).

### 1. Dockerisation

**Ce qui a ete fait** : `Dockerfile` multi-stage (`base` -> `deps` -> `builder`
-> `runner`), `.dockerignore`, `docker-compose.yml`, et ajout de
`output: "standalone"` + `outputFileTracingRoot` dans
`apps/web/next.config.ts`.

**Pourquoi ce decoupage en 4 etapes plutot qu'un `Dockerfile` simple** :
chaque etape a un cache Docker independant. Sans ce decoupage, la moindre
modification de code source invaliderait le cache de `npm ci`, qui est
l'etape la plus lente. En separant `deps` (installation) de `builder`
(compilation Next.js) et `runner` (image finale), une modification de code
ne re-execute que la compilation, pas la reinstallation complete des
dependances.

**Pourquoi `output: "standalone"`** : c'est la methode documentee par Next.js
lui-meme pour le deploiement Docker (voir
`node_modules/next/dist/docs/01-app/03-api-reference/05-config/01-next-config-js/output.md`
dans le depot local). Sans cette option, l'image finale devrait embarquer tout
`node_modules` (des centaines de Mo) ; avec elle, Next.js analyse
statiquement les dependances reellement utilisees et ne copie que celles-la.
`outputFileTracingRoot` a du etre pointe explicitement vers la racine du
monorepo (`../..` depuis `apps/web`) car ce projet utilise des npm workspaces :
sans ce reglage, Next.js ne tracerait que `apps/web` et manquerait les
packages `@site-eric/*` du monorepo.

**Pourquoi `node:22-alpine`** : aligne avec la version Node deja utilisee en
CI (`.github/workflows/ci.yml`, Node 22) pour eviter tout ecart de
comportement entre CI et Docker. `alpine` reduit la taille de l'image ;
`libc6-compat` est ajoute car certains modules natifs (dont `sharp`, voir
plus bas) en ont besoin sur cette distribution minimale.

**Pourquoi un utilisateur non-root (`nextjs`, uid 1001)** : bonne pratique de
securite standard pour les conteneurs — si un attaquant exploite une faille
dans l'application, il n'obtient pas les privilèges root a l'interieur du
conteneur.

**Verification faite** : `docker build` puis `docker run`, controle manuel de
toutes les pages publiques (HTTP 200), de `/admin` (HTTP 401 sans
identifiants) et des en-tetes de securite — resultats dans
`bmad-07-delivery-doc-site-eric.txt` section 18.

### 2. Ajout de `sharp`

**Pourquoi** : la documentation Next.js indique que `sharp` est la seule
dependance supplementaire recommandee pour l'optimisation d'images
(`next/image`) en environnement self-hosted/Docker — sans elle, Next.js
utilise un optimiseur JavaScript plus lent, embarque par defaut.

**Pourquoi la version `^0.35.3` precisement** : la premiere tentative avec
`^0.33.5` a declenche `npm audit` avec une vulnerabilite haute severite
heritee de `libvips` (CVE-2026-33327 et proches, corrigees en `0.35.0`).
`sharp@0.35.3` a ete verifie avec `npm audit` : zero vulnerabilite.

### 3. Optimisation de l'image temporaire

**Ce qui a ete fait** : le visuel `hero-atelier-temporaire.png` (PNG,
1536x1024, ~1,9 Mo) a ete reconverti en JPEG (qualite 82, encodeur mozjpeg)
via `sharp`, sans changer les dimensions ni le contenu visuel. Resultat :
~120 Ko, soit une reduction d'environ 94 %.

**Pourquoi JPEG et pas WebP ou AVIF** : ce fichier est aussi utilise
directement (hors `next/image`) comme image Open Graph / Twitter Card dans
`apps/web/src/app/layout.tsx`. Certains crawlers de reseaux sociaux gerent mal
ou pas du tout le WebP/AVIF pour les previsualisations de liens partages,
alors que le JPEG est universellement supporte. Le reste du site continue de
beneficier de la conversion automatique WebP/AVIF a la volee par `next/image`
(via `sharp`) pour les usages internes (hero de la page d'accueil, galerie).

**Pourquoi ne pas juste compresser le PNG** : a dimensions egales, un PNG
photographique compresse reste bien plus lourd qu'un JPEG de qualite
equivalente ; le format PNG est concu pour les images avec de grands aplats
de couleur ou de la transparence, pas pour la photographie.

### 4. Tests E2E avec Playwright

**Pourquoi Playwright plutot que Cypress** : integration native avec
`@axe-core/playwright` pour l'audit d'accessibilite automatise (voir
ci-dessous), demarrage/arret automatique du serveur de dev via `webServer`
dans la configuration, et executable directement en CI sans service tiers.

**Pourquoi le serveur de test utilise `npm run dev` (Turbopack) plutot qu'un
`npm run build && npm run start`** : ce sont des tests fonctionnels et
d'accessibilite (navigation, formulaire, contraste, structure HTML), pas des
tests de performance — le mode dev demarre nettement plus vite, ce qui
raccourcit le cycle local et le temps de CI. Le build de production est deja
verifie separement par l'etape `npm run build` de la CI.

**Pourquoi seulement Chromium et pas Firefox/WebKit** : perimetre volontai-
rement reduit a un test de fumee multi-pages plutot qu'une matrice de
navigateurs complete, pour rester proportionne a une V1 dont les contenus
sont encore provisoires. A elargir si des bugs specifiques a un moteur de
rendu apparaissent.

**Pourquoi `baseURL`/`webServer.url` utilisent `localhost` et pas
`127.0.0.1`** : Next.js 16 bloque par defaut les requetes cross-origin vers
ses ressources de developpement (`allowedDevOrigins`) quand le nom d'hote de
la requete ne correspond pas exactement a celui utilise pour demarrer le
serveur. Utiliser `127.0.0.1` cote Playwright alors que `next dev` ecoute sur
`localhost` provoquait des echecs de chargement JavaScript (menu mobile
inoperant, formulaire de contact ne repondant jamais) : bug corrige en
alignant les deux sur `localhost`.

**Bugs applicatifs reels trouves par ces tests (et corriges)** :
- une structure HTML `<dl>` invalide sur `/formations-ateliers` (un `<div>`
  enfant du `<dl>` melangeait une icone decorative et un groupe `<dt>/<dd>`,
  ce qui n'est pas autorise par la specification HTML) ;
- plusieurs contrastes de texte insuffisants au regard du niveau WCAG 2 AA
  (ratio minimum 4.5:1 pour le texte normal), detailles ci-dessous.

### 5. Corrections d'accessibilite (audit axe-core, WCAG 2 A/AA)

**Pourquoi corriger plutot que documenter comme dette** : ce sont des
defauts de contraste reels et mesures (pas des faux positifs), rapides a
corriger (ajustement d'opacite de couleur, pas de refonte visuelle), et
l'accessibilite est un critere qualite independant des contenus encore
provisoires du client — corriger maintenant evite de multiplier les
retouches plus tard sur davantage de pages.

**Corrections appliquees** :
- `apps/web/src/components/layout/footer.tsx` : texte secondaire passe de
  `text-warm/45` a `text-warm/65` sur fond sombre (`bg-ink`).
- `apps/web/src/components/layout/header.tsx` : sous-titre du logo passe de
  `text-ink/70` (ajuste depuis `text-ink/55`) sur fond clair.
- `apps/web/src/components/ui/cta-band.tsx` : le libelle "eyebrow"
  (`text-gold` sur fond `bg-sage`, ratio mesure a 1.99:1) est passe a
  `text-warm` uni ; le texte de corps est passe de `text-warm/75` a
  `text-warm` uni. Le gold sur fond sauge n'offrait pas assez de contraste ;
  le blanc casse (`warm`) uni le fait.
- Textes secondaires a `text-ink/60`, `/50` ou `/45` sur fonds clairs
  (`bg-warm`/`bg-ivory`) dans `contact-form.tsx`, `galerie/page.tsx`,
  `formations-ateliers/page.tsx`, `contact/page.tsx`, `admin/page.tsx` :
  uniformises a `text-ink/65`, seuil verifie comme suffisant par les tests.
- Numeros decoratifs "01/02/03" (`page.tsx`, `formations-ateliers/page.tsx`) :
  contraste corrige (`text-ink/30` -> `text-ink/65`) **et** marques
  `aria-hidden="true"` — ce sont des reperes visuels redondants avec l'ordre
  du contenu, un lecteur d'ecran n'a pas besoin de les annoncer, mais le
  contraste doit quand meme etre suffisant pour les utilisateurs malvoyants
  qui voient l'ecran (le WCAG s'applique a la perception visuelle, pas
  seulement aux lecteurs d'ecran).

**Limite assumee** : cet audit est automatise (axe-core couvre une partie des
criteres WCAG, pas la totalite). Il ne remplace pas une verification manuelle
au clavier, avec un lecteur d'ecran, et sur des appareils reels — recommandee
avant publication (section 11 de `AI-HANDOFF.md`).

### 6. Corrections de performance mineures

Deux avertissements observes dans la console du navigateur en developpement
ont ete corriges :
- `data-scroll-behavior="smooth"` ajoute sur `<html>` (`layout.tsx`) : evite
  que Next.js desactive le smooth-scroll CSS existant pendant les
  transitions de page.
- `loading="eager"` ajoute explicitement sur l'image hero de la page
  d'accueil, en complement de `priority` : recommandation Next.js pour
  l'image la plus grande visible au premier affichage (LCP).

### 7. CI GitHub Actions

`.github/workflows/ci.yml` etendu avec l'installation des navigateurs
Playwright (`npx playwright install --with-deps chromium`) et l'execution de
`npm run test:e2e` apres l'etape `build`, plus un upload du rapport HTML
Playwright en cas d'echec (`if: failure()`). Execute apres `build` et non
avant, car les tests E2E dependent d'un serveur applicatif fonctionnel — s'ils
echouaient avant que `lint`/`typecheck`/`build` soient valides, le signal
d'erreur serait moins clair.

### 8. Exposition reseau pour la demo client (Cloudflare Tunnel)

**Pourquoi Cloudflare Tunnel plutot que ngrok ou l'ouverture d'un port** :
- **vs ouverture de port sur la box** : exposer directement une machine
  personnelle sur internet via son IP publique est plus risque (surface
  d'attaque directe sur le reseau domestique) et demande de manipuler la
  configuration du routeur. Un tunnel sortant ne necessite aucune
  configuration reseau et ne rend pas la machine directement joignable.
- **vs ngrok** : les deux sont valables pour ce cas d'usage ; Cloudflare a ete
  choisi par preference du proprietaire du projet. Le mode "quick tunnel" de
  Cloudflare a l'avantage concret de ne demander aucune creation de compte
  (contrairement a certains usages d'ngrok), ce qui convient a une demo
  ponctuelle sans engagement.
- **Pourquoi une URL ephemere plutot qu'un tunnel nomme permanent** : un
  tunnel nomme demande un compte Cloudflare configure et, idealement, un nom
  de domaine pour une URL stable — aucun des deux n'est encore choisi pour ce
  projet (section 12 de `AI-HANDOFF.md`). Le "quick tunnel" convient a une
  demo ponctuelle et n'engage aucune decision d'hebergement definitive.

**Installation** : `winget install --id Cloudflare.cloudflared -e`.
**Test effectue le 2026-08-19** : tunnel lance, URL publique generee
verifiee (page d'accueil HTTP 200, `/admin` toujours en 401), puis arrete
volontairement — voir la sous-section "Rendre la demo visible..." ci-dessus
pour la marche a suivre.
