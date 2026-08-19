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
npm run build
```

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

## Contenus a remplacer

Les textes provisoires sont principalement dans :

- `apps/web/src/content/fr/site.ts`
- `apps/web/src/app/a-propos/page.tsx`
- `apps/web/src/app/mentions-legales/page.tsx`
- `apps/web/src/app/politique-confidentialite/page.tsx`

Le visuel `apps/web/public/images/hero-atelier-temporaire.png` a ete genere pour
la maquette. Il doit etre remplace par une photographie validee par le client.

## Avant publication

- confirmer le nom, les coordonnees et la biographie ;
- remplacer les offres, programmes, durees et tarifs provisoires ;
- obtenir les droits de diffusion des photos, videos, logos et temoignages ;
- completer les mentions legales et la politique de confidentialite ;
- choisir le nom de domaine et renseigner `NEXT_PUBLIC_SITE_URL` en HTTPS ;
- configurer et tester le fournisseur d'e-mail ;
- remplacer la Basic Auth par une vraie authentification avant un back-office complet ;
- choisir l'hebergement et la solution de stockage avant d'activer la base ;
- lancer les controles lint, typecheck, build et les tests de parcours.

Les documents BMAD et le questionnaire client sont conserves a la racine du
projet.
