# syntax=docker/dockerfile:1

# Image de base commune : Node LTS, aligne avec la CI (.github/workflows/ci.yml)
FROM node:22-alpine AS base
WORKDIR /app
# Necessaire pour next/image (sharp) et certains modules natifs sur Alpine
RUN apk add --no-cache libc6-compat

# ---- Dependances -----------------------------------------------------------
# Etape isolee pour profiter du cache Docker : les deps ne se reinstallent
# que si les package.json/lockfile changent, pas a chaque modification de code.
FROM base AS deps
COPY package.json package-lock.json ./
COPY apps/web/package.json apps/web/package.json
COPY packages/auth/package.json packages/auth/package.json
COPY packages/config/package.json packages/config/package.json
COPY packages/db/package.json packages/db/package.json
COPY packages/email/package.json packages/email/package.json
COPY packages/security/package.json packages/security/package.json
COPY packages/ui/package.json packages/ui/package.json
COPY packages/validators/package.json packages/validators/package.json
RUN npm ci

# ---- Build ------------------------------------------------------------------
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# NEXT_PUBLIC_* est inline au build : fournir la vraie URL publique via
# --build-arg si elle differe de la valeur par defaut de developpement.
ARG NEXT_PUBLIC_SITE_URL=http://localhost:3000
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# ---- Runtime ------------------------------------------------------------------
# Image finale minimale : uniquement la sortie "standalone" tracee par Next.js,
# sans le code source ni les devDependencies.
FROM base AS runner
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/apps/web/public ./apps/web/public
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/content-data ./apps/web/content-data
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/static ./apps/web/.next/static

USER nextjs
EXPOSE 3000

# WORKDIR = apps/web (et non /app) pour que process.cwd() y corresponde
# exactement comme en `next dev` : content-store.ts resout alors
# content-data/site-content.json de la meme facon dans les deux environnements,
# sans variable d'environnement additionnelle. La resolution des modules
# node_modules n'est pas affectee (Node la base sur l'emplacement des fichiers,
# pas sur process.cwd(), et remonte jusqu'a /app/node_modules).
WORKDIR /app/apps/web
CMD ["node", "server.js"]
