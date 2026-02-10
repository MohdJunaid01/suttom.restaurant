# Copilot instructions — My V0 Project

Purpose
- Help AI coding agents be productive in this Next.js + Tailwind UI repo.

Quick summary
- App type: Next.js app (app-router style) with a root `page.tsx` that composes UI components.
- Styling: Tailwind CSS (see `globals.css`) and custom tokens like `bg-secondary`, `text-foreground`.
- Imports use path alias `@/` for project-root resolution (components imported as `@/components/...`).

Run & build
- Dev server: `npm run dev` (runs `next dev`).
- Build: `npm run build`; Start production server: `npm run start`.
- Lint: `npm run lint` (ESLint configured).

Key conventions & patterns (concrete)
- Component exports: small, named function components. Example: `export function Reservations()` in `reservations.tsx`.
- Client components: include `'use client'` at the top when using state/hooks (see `reservations.tsx`).
- Composition: `page.tsx` imports and composes features as named imports: `import { Hero } from '@/components/hero'`.
- UI primitives: there's an internal `ui` subpath (example: `@/components/ui/button`). Prefer reusing those primitives.
- Styling: rely on Tailwind utility classes and the project's design tokens (avoid introducing global CSS without reason).

Data & integrations
- No server/API routes found in the repo (no `app/api` or `pages/api` found). Forms (e.g., reservations) use local state and do not submit to an API.
- Notable deps: Radix UI, `next-themes`, `@vercel/analytics`, `react-hook-form`, `zod`. Use them where appropriate, but match existing usage (this project often uses local state instead of `react-hook-form`).

What to change (agent guidance)
- Make minimal, local changes by default. This repo prefers small, explicit components wired into `page.tsx`.
- For interactive UIs, add `'use client'` at the top of the file and keep state-local unless a shared store or API exists.
- When adding new components, follow current naming: kebab/lowercase filenames (hero.tsx, menu.tsx) exporting named functions.
- If you add server endpoints, prefer `app/api/*` (app-router convention) and document the route in the PR description.

Files to inspect for examples
- Home composition: [page.tsx](page.tsx)
- Client component & form: [reservations.tsx](reservations.tsx)
- Global styles: [globals.css](globals.css)

If you are unsure
- Ask the repo owner whether `@/` maps to project root or a specific directory before moving files.
- Confirm any new design tokens with the owner — the project uses named tokens (e.g., `bg-secondary`) rather than raw colors.

Next step
- If this looks correct, I will update or expand guidance with more examples (component patterns, Tailwind config, or tsconfig path mapping) on request.
