# Ark — 4rk.app

> Built in silence.

Site d'Ark (Anjah Rakotovao) : portfolio, projets et démos. Monorepo pnpm + Turborepo.

## Structure

```
Ark/
├── apps/
│   └── web/              ← 4rk.app — Next.js 16 (App Router, TypeScript)
├── packages/
│   ├── ui/               ← Logo (Wordmark, ArkSymbol) + tokens CSS de la charte
│   ├── db/               ← Postgres + Drizzle : schéma, client, migrations
│   └── config/           ← tsconfig partagé
├── demos/                ← Démos indépendantes (toute techno), une par dossier → voir demos/README.md
├── brand/                ← Persona, logos (SVG/PNG/icônes), explorations d'identité
├── design/mockups/       ← Maquettes HTML
└── archive/site-v1/      ← Ancien site (Cloudflare Pages) — référence uniquement
```

## Démarrer

Prérequis : Node ≥ 20.9, pnpm (`corepack enable` ou `npm i -g pnpm`), Docker pour la base locale.

```bash
pnpm install
cp .env.example .env
pnpm db:up          # Postgres local (docker compose)
pnpm db:generate    # génère les migrations depuis packages/db/src/schema.ts
pnpm db:migrate     # applique les migrations
pnpm dev            # http://localhost:3000
```

Le site fonctionne aussi sans base : les pages `/projects` et `/demos` s'affichent vides.
`/api/health` indique l'état de la base.

## Conventions

- Les apps importent les opérateurs SQL (`eq`, `desc`, `sql`…) depuis `@ark/db`, jamais depuis `drizzle-orm` directement.
- Couleurs et typos : uniquement via les variables de `@ark/ui/tokens.css`. Le rouge apparaît une seule fois par vue, et jamais sur le logo.

## Repères de marque

| Rôle | Couleur |
| --- | --- |
| Noir encre | `#0E0E0E` |
| Blanc cassé | `#F4F2EE` |
| Beige sable | `#D6C7AE` |
| Rouge Ark (accent rare) | `#C1121F` |

Typos : Space Grotesk (titres), Inter (texte), JetBrains Mono (code).
