# Tulip Partners Limited — Website

Marketing site for Tulip Partners Limited (AI consultancy, Nairobi, Kenya).

Stack: Next.js (App Router) - React - TypeScript - Tailwind CSS - MDX (content) - Vercel (hosting)

## Setup

```bash
npm install
cp .env.example .env.local   # fill in real values
npm run dev                  # http://localhost:3000
```

## Workflow

- Branch from `main`: `feature/<module>-<slug>` or `content/<slug>`
- Conventional Commits (`feat:`, `fix:`, `content:`, `chore:`)
- Every PR gets a Vercel preview deploy; merge to `main` = production
- Spec documents live in `/docs` (PRD, Sitemap & Build Spec, Addendum)

## Structure

- `app/` — routes (App Router)
- `components/` — reusable components
- `content/` — MDX + JSON content (added in later modules)
- `lib/` — analytics, SEO, schema, MDX loaders (added in later modules)
- `docs/` — PRD and specifications
