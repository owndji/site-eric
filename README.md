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

`npm run dev` (et `npm run start`) charge automatiquement le fichier `.env`
de la racine du depot via `dotenv-cli` : c'est necessaire car Next.js, lance
depuis `apps/web`, ne lirait sinon qu'un `.env` place directement dans
`apps/web/` (inexistant ici), et jamais celui de la racine — sans ce reglage,
`ADMIN_BASIC_USER`/`ADMIN_BASIC_PASSWORD` ne seraient jamais pris en compte en
developpement local (uniquement en Docker, ou `docker-compose.yml` les
transmet directement au conteneur).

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

**Le plus simple** : double-cliquer sur `demarrer-demo.bat` (ou executer
`demarrer-demo.ps1` dans PowerShell). Le script construit et demarre le
conteneur Docker, attend qu'il reponde, puis ouvre le tunnel et affiche le
lien public a copier. Laisser la fenetre ouverte tant que le lien doit
fonctionner ; `Ctrl+C` (ou fermer la fenetre) arrete le tunnel puis le
conteneur Docker. Necessite `cloudflared` installe une fois pour toutes :
`winget install --id Cloudflare.cloudflared -e`.

Equivalent manuel, commande par commande :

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

## Edition des contenus et des couleurs depuis l'admin

Tous les textes visibles du site (accueil, formations, methode, a propos,
references, galerie, contact, mentions legales, politique de confidentialite,
en-tete et pied de page) **et les 9 couleurs de la charte graphique** sont
modifiables depuis `/admin/contenu`, protege par la meme Basic Auth que
`/admin`.

**Comment ca marche** : textes et couleurs sont stockes dans
`apps/web/content-data/site-content.json` (suivi par git, donc versionne comme
le reste du code) et lus a chaque visite (`export const dynamic =
"force-dynamic"` sur chaque page). Enregistrer un formulaire dans
`/admin/contenu` reecrit ce fichier via `POST /api/admin/content` (route
protegee par la meme Basic Auth, validation Zod complete cote serveur) : le
changement est visible immediatement sur le site public, **sans reconstruire
ni redemarrer**.

**Ce qui est editable** : titres, descriptions, paragraphes, listes (benefices,
offres, FAQ, valeurs...) de chaque page ; les couleurs ivoire, blanc chaud,
encre, bordeaux, terracotta, cuivre, sauge, brume et or (selecteur de couleur
natif du navigateur).
**Ce qui ne l'est pas** (design intentionnel, pas une limite technique) : les
libelles de navigation et de boutons (« Prendre contact », etc.), consideres
comme des elements d'interface plutot que du contenu editorial ; quelques
couleurs de base tres secondaires dans `globals.css` (fond de la page avant
chargement, couleur de selection de texte, anneau de focus) qui restent
fixes.

**Limites a connaitre avant de compter dessus en production** :

- Un seul fichier, pas de compte utilisateur individuel : tout le monde ayant
  les identifiants `/admin` peut tout modifier. Pas d'historique de versions
  au-dela de ce que git conserve si les changements sont commit.
- **Un seul fichier partage, pas de fusion par champ** : chaque enregistrement
  reecrit l'integralite du fichier. Deux personnes qui enregistrent en meme
  temps depuis deux onglets/navigateurs differents peuvent s'ecraser
  mutuellement (la deuxieme sauvegarde gagne). Sans consequence pour un usage
  a une seule personne a la fois.
- Les couleurs sont libres : rien n'empeche de choisir une combinaison peu
  lisible (texte clair sur fond clair, par exemple). L'audit d'accessibilite
  automatise (`npm run test:e2e`) verifie le contraste des couleurs
  *d'origine*, pas les combinaisons choisies ensuite depuis l'admin.
- En Docker, ce fichier doit rester monte en volume (deja configure dans
  `docker-compose.yml`) pour que les modifications survivent a un redemarrage
  du conteneur — sans ce volume, un redemarrage perdrait les modifications non
  commit.
- Ce n'est pas la base de donnees editoriale prevue en V1.5
  (section 5 de `AI-HANDOFF.md`) : pas de gestion des medias, pas
  d'articles de blog, pas de sessions utilisateur individuelles. C'est une
  solution legere qui repond au besoin immediat (« modifier facilement tous
  les textes ») sans attendre Prisma/PostgreSQL et une vraie authentification.

Le visuel `apps/web/public/images/hero-atelier-temporaire.jpg` (photos/videos)
n'est pas concerne par cet editeur de texte : il a ete genere pour la maquette
(converti en JPEG optimise, ~120 Ko contre ~2 Mo a l'origine) et doit etre
remplace par un vrai fichier photo/video une fois les droits confirmes.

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

### 9. Edition des contenus depuis l'admin (JSON + rendu dynamique)

**Le besoin** : pouvoir modifier tous les textes du site depuis `/admin`,
facilement, sans passer par le code.

**Pourquoi pas simplement brancher un formulaire sur les fichiers `.tsx`
existants** : avant cette session, le site etait entierement pre-genere au
moment du build (`next build` produit des pages statiques, marquees `○` dans
la sortie de build). Un formulaire qui modifierait le texte dans le code ne
changerait rien a l'affichage tant que le site n'est pas reconstruit — ce
n'est ni simple ni intuitif, et c'est trompeur (l'enregistrement semblerait
reussir sans effet visible). Ce constat a ete explique au proprietaire du
projet avant de commencer, avec un choix explicite de perimetre (reponse :
« Tout, y compris pages legales »).

**Pourquoi un fichier JSON plutot que la base de donnees Prisma/PostgreSQL
prevue en V1.5** : la base de donnees editoriale est un chantier a part
entiere (schema, migrations, choix d'hebergement de la base, authentification
avec sessions — voir sections 5 et 12 de `AI-HANDOFF.md`), pas encore engage.
Un fichier JSON valide par un schema Zod (`packages/validators/src/content.ts`)
couvre le besoin immediat (« editer facilement tous les textes ») sans
attendre ce chantier, tout en restant strictement scope aux textes — pas de
gestion de comptes, de medias ou d'articles, qui resteront bien du ressort de
la V1.5.

**Pourquoi convertir les pages en rendu dynamique
(`export const dynamic = "force-dynamic"`)** : la lecture du fichier JSON se
fait avec `fs.readFile`, une operation d'entree/sortie a chaque requete — donc
incompatible avec la pre-generation statique. Sans cette conversion, les
memes pages seraient restees figees au contenu du moment du build, rendant
l'editeur inutile en pratique (voir le premier point). Consequence attendue et
acceptee : les pages passent de `○` (statique) a `ƒ` (dynamique) dans la
sortie de `next build` — un site de cette taille n'a pas besoin des gains de
performance du rendu statique pour rester rapide.

**Pourquoi le `WORKDIR` du conteneur Docker a change** (`/app` -> `/app/apps/web`,
voir `Dockerfile`) : Turbopack a signale un avertissement de build
(« Dynamic filesystem access causes tracing of the whole project ») des lors
que le chemin du fichier JSON n'etait pas statiquement analysable — un premier
essai avec une variable d'environnement (`CONTENT_DATA_PATH`) declenchait cet
avertissement en gonflant l'image Docker (tout le code source y compris le
dossier `public` aurait ete inclus dans la sortie standalone). La documentation
Next.js recommande explicitement le motif `path.join(process.cwd(), 'data',
'...')` pour rester statiquement analysable ; aligner le `WORKDIR` du
conteneur sur celui de `next dev` (`apps/web`) permet d'utiliser ce motif tel
quel, sans variable d'environnement, et resout l'avertissement (verifie : plus
aucun avertissement au build, taille du dossier `.next/standalone` inchangee
a ~30 Mo).

**Pourquoi le fichier JSON est monte en volume Docker** (`docker-compose.yml`)
plutot que simplement copie dans l'image : sans ce volume, une modification
faite depuis `/admin/contenu` a l'interieur du conteneur serait perdue au
prochain `docker compose down` / `up` (le conteneur redemarre depuis l'image
d'origine). Le montage fait pointer le fichier du conteneur directement vers
le fichier du depot git sur la machine hote : les modifications survivent aux
redemarrages et restent visibles par `git status` / `git diff`, coherent avec
la facon dont les autres contenus provisoires du projet sont deja suivis.

**Verification effectuee le 2026-08-19** : une modification envoyee via
`POST /api/admin/content` (avec les identifiants Basic Auth) est apparue
immediatement sur la page d'accueil sans reconstruction, en conteneur Docker
avec le volume monte comme en production. Un test end-to-end automatise
(`e2e/admin-editor.spec.ts`) verifie ce comportement en continu et restaure
la valeur d'origine apres son passage.

**Incident evite pendant cette verification, note pour la suite** : un premier
essai de test manuel via PowerShell (`ConvertFrom-Json` / `ConvertTo-Json` puis
`Set-Content` sans encodage explicite) a corrompu les caracteres accentues du
fichier JSON (mojibake du type `Ã©` pour `é`) — bug connu de PowerShell 5.1,
pas de l'application elle-meme (`content-store.ts` ecrit explicitement en
UTF-8 via Node). Le fichier a ete restaure immediatement. A eviter : modifier
`site-content.json` a la main depuis PowerShell sans forcer l'encodage UTF-8 ;
passer par `/admin/contenu` (qui encode correctement cote navigateur/Node) ou
par un editeur de texte configure en UTF-8.

### 10. Couleurs editables et bugs reels trouves en verifiant (session du 2026-08-19, suite)

**Le besoin** : pouvoir changer les couleurs de la charte graphique (9
couleurs nommees : ivoire, blanc chaud, encre, bordeaux, terracotta, cuivre,
sauge, brume, or) depuis `/admin/contenu`, comme les textes.

**Pourquoi des variables CSS plutot que republier une nouvelle configuration
Tailwind a chaque changement** : Tailwind compile les classes utilitaires
(`bg-burgundy`, `text-burgundy/65`...) en CSS **au moment du build**, avec la
couleur figee en dur dans la feuille de style. Pour que ces memes classes
utilitaires, deja utilisees dans une quinzaine de fichiers, restent
modifiables a l'execution, `tailwind.config.ts` definit chaque couleur comme
une fonction qui reference une variable CSS (`rgb(var(--color-burgundy) /
<opacite>)`) plutot qu'un code hexadecimal fixe — pattern standard documente
par Tailwind pour ce cas d'usage. Les valeurs elles-memes
(`:root { --color-burgundy: 113 31 53; ... }`) sont injectees par le layout
racine (`buildColorVariablesCss` dans `apps/web/src/lib/colors.ts`), lu a
chaque requete comme le reste du contenu. Consequence : aucune des ~15 pages
et composants qui utilisent `bg-burgundy`, `text-sage`, etc. n'a eu besoin
d'etre modifiee.

**Pourquoi seulement les 9 couleurs nommees, pas les couleurs de base de
`globals.css`** (fond de page avant chargement, couleur de selection de
texte, anneau de focus clavier) : perimetre volontairement circonscrit a la
charte graphique visible (ce que « changer les couleurs » designe
naturellement), sans toucher aux quelques reglages techniques de base qui
servent de filet de securite visuel independamment du contenu editorial.

**Deux bugs reels trouves en verifiant manuellement ce changement, corriges
dans la foulee** (aucun des deux n'est specifique aux couleurs — les deux
concernent tout `/admin/contenu`, textes inclus) :

1. **`.env` racine jamais lu en developpement local** : `npm run dev` (script
   racine) delegue a `next dev` execute depuis `apps/web/` — Next.js ne
   charge que le `.env` de son propre dossier de projet (`apps/web/`), jamais
   celui de la racine du monorepo. Les identifiants admin configures dans le
   `.env` racine (voir `.env.example`) n'etaient donc jamais pris en compte
   par un `npm run dev` local, uniquement en Docker (ou `docker-compose.yml`
   les transmet directement au conteneur, un mecanisme different). Corrige en
   ajoutant `dotenv-cli` et en faisant passer `npm run dev` / `npm run start`
   par `dotenv -e .env --` (voir `package.json`). `npm run build` n'est pas
   concerne (Docker l'utilise sans `.env` disponible dans son contexte de
   build, par design — voir `.dockerignore`).

2. **Echec intermittent de l'enregistrement sur Windows** : `updateContent`
   (ecriture atomique : fichier temporaire puis renommage) pouvait echouer
   avec `EPERM: operation not permitted` lors du renommage final. Windows
   applique un verrouillage de fichier plus strict que Linux : si un autre
   processus a le fichier ouvert au meme instant (une requete concurrente qui
   le relit, par exemple), le renommage est temporairement refuse — situation
   qui ne se produit jamais sur Linux/POSIX (donc jamais en Docker/production
   ici). Corrige par une nouvelle tentative automatique avec un court delai
   (`renameWithRetry` dans `content-store.ts`), sans cout sur Linux ou le
   renommage reussit toujours du premier coup.

**Une limite reelle decouverte (pas un bug, un choix d'architecture a
connaitre)** : deux enregistrements concurrents depuis deux onglets/sessions
differentes peuvent s'ecraser mutuellement, car chaque sauvegarde reecrit
l'intégralite du fichier a partir de l'etat charge au moment de l'ouverture du
formulaire — pas de fusion par champ ni de verrou cote serveur. Decouverte en
executant les tests E2E du texte et des couleurs en parallele (comportement
par defaut de Playwright) : le second test ecrasait le champ modifie par le
premier avec sa propre copie, plus ancienne. Corrige cote tests avec
`test.describe.serial` (`e2e/admin-editor.spec.ts`), qui garantit qu'ils
s'executent l'un apres l'autre. Cote application, ce n'est pas corrige :
c'est une limite assumee et documentee (voir "Edition des contenus et des
couleurs..." ci-dessus), raisonnable pour un usage a une seule personne a la
fois, mais a garder en tete si plusieurs personnes doivent editer en meme
temps a l'avenir (solution : verrou optimiste ou vraie base de donnees,
V1.5).

### 11. Formulaire de contact rejete a tort derriere le tunnel (bug reel, corrige)

**Le signalement** : en testant le formulaire de contact dans le conteneur
Docker expose via Cloudflare Tunnel, la requete etait rejetee avec « Origine
de la demande non autorisee » (HTTP 403), alors qu'elle provenait bien du
site lui-meme.

**Cause reelle, verifiee en reproduisant le scenario** :
`apps/web/src/app/api/contact/route.ts` comparait l'en-tete `Origin` envoye
par le navigateur a `request.nextUrl.origin`. Ce dernier ne reflete pas
l'hote public reel : en ajoutant un log temporaire, la valeur observee
derriere le conteneur Docker etait `https://0.0.0.0:3000` — l'adresse
d'ecoute interne du serveur (`HOSTNAME=0.0.0.0` dans le `Dockerfile`), sans
rapport avec le nom de domaine utilise par le visiteur. Le navigateur envoie
correctement `Origin: https://<tunnel>.trycloudflare.com`, mais la
comparaison echouait systematiquement des que le site est servi derriere un
proxy qui termine le HTTPS (Cloudflare Tunnel ici, mais aussi n'importe quel
hebergement reel avec reverse proxy/CDN devant l'application) : un probleme
qui aurait donc resurgi en production, pas seulement en demo.

**Corrige** en remplacant `request.nextUrl.origin` par une origine
recalculee a partir des en-tetes `X-Forwarded-Proto` et `X-Forwarded-Host`
(avec repli sur `Host` puis sur `request.nextUrl` en absence de proxy, pour
le developpement local direct) — fonction `getExpectedOrigin` dans
`route.ts`. Ces en-tetes sont correctement renseignes par Cloudflare Tunnel
(verifie empiriquement). Hypothese de securite assumee et documentee dans le
code : ces en-tetes ne sont dignes de confiance que si le serveur n'est
jamais expose directement sur internet sans un proxy devant lui — ce que ce
projet recommande deja (voir "Rendre la demo visible...").

**Verifie apres correction** (via le tunnel Cloudflare, requetes reelles) :
- Origine = URL publique reelle (`https://<tunnel>.trycloudflare.com`) :
  acceptee (passe le controle d'origine ; le 503 ensuite observe est normal,
  c'est l'absence de fournisseur email configure, comportement volontaire).
- Origine falsifiee (un domaine tiers quelconque) : toujours rejetee en 403,
  la protection reste efficace.
- Requete sans en-tete Origin : toujours acceptee, comme avant.

Deux tests unitaires ajoutes (`apps/web/src/app/api/contact/route.test.ts`)
qui simulent une requete derriere un reverse proxy via les en-tetes
`X-Forwarded-*`, pour eviter une regression future.
