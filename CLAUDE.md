@AGENTS.md

# CarePoint Medical Center

Frontend demo for a **fictional** multi-specialty clinic.

## Stack
Next.js 16 (App Router, `src/`), TypeScript (strict), Tailwind CSS v4, shadcn/ui (`base-nova`, Base UI primitives), Motion (`motion/react`, formerly Framer Motion), Lucide React.

## Rules
- Verify existing setup before adding anything; never reinstall or duplicate dependencies.
- shadcn/ui is the primary component library: `npx shadcn@latest add <component>` → `src/components/ui`. Don't hand-edit generated primitives unless necessary.
- Server Components by default. Add `"use client"` only for state, effects, event handlers, browser APIs or Motion — keep client islands small.
- Reusable, modular components; feature components in `src/components/<area>`.
- Typed static demo data in `src/data/` with types in `src/types/`. All names/contacts must be clearly fictional.
- No backend, database, API routes, authentication, or real patient data.
- Forms: React Hook Form + Zod (`src/lib/validations/`) with shadcn `Field` + `Controller` (the base-nova registry has no `Form` component). Forms are demo-only: never send or store input, and never imply a real booking.
- Keep it lightweight and production-ready; preserve working configs (`next.config.ts`, `components.json`, `globals.css` theme tokens).
- Use `cn` from `@/lib/utils` for class merging; import alias `@/*` → `src/*`.

## Commands
- `npm run dev` — dev server
- `npm run build` — production build (also type-checks)
- `npm run lint` — ESLint
- `npx tsc --noEmit` — type check only

## SEO & deployment
- Page metadata via `createPageMetadata()` (`src/lib/metadata.ts`); it sets title, description, canonical, Open Graph and Twitter (page `openGraph` replaces the layout's, so always use the helper).
- Site origin from `getSiteUrl()` (`src/lib/site-url.ts`): `NEXT_PUBLIC_SITE_URL`, else Vercel's production/deployment URL, else localhost.
- Static brand assets: `src/app/icon.svg`, `apple-icon.png`, `favicon.ico`, `public/og-image.png`.
