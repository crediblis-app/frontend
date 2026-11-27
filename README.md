# Crediblis Frontend

Home healthcare booking platform for Lagos. Patients request care, admins review requests and assign professionals, and healthcare professionals apply to join and manage the requests assigned to them.

## Stack

- TanStack Start (React 19, TanStack Router, TanStack Query) on Vite
- Tailwind CSS v4, Radix / shadcn-style components, Monicon icons
- Deployed to Vercel through Nitro

## Getting started

Requires Node 24 and pnpm 12.

```bash
pnpm install
pnpm dev
```

## Scripts

| Script                 | What it does                    |
| ---------------------- | ------------------------------- |
| `pnpm dev`             | Start the dev server            |
| `pnpm build`           | Production build                |
| `pnpm start`           | Run the production build        |
| `pnpm lint:type-check` | TypeScript                      |
| `pnpm lint:eslint`     | ESLint                          |
| `pnpm lint:knip`       | Unused files, exports, packages |
| `pnpm lint:format`     | Prettier                        |

A pre-commit hook (Husky + lint-staged) runs type-check, ESLint and Knip. CI runs the same checks on every pull request.

## Project structure

```
src/
├─ pages/            File-based routes
│  ├─ -components/   Page-level pieces: Main, NotFound, ErrorPage
│  ├─ _home/         Public pages, server-rendered (/)
│  ├─ auth/          Sign in / sign up, client-only
│  └─ dashboard/     admin, patient and pro dashboards, client-only
├─ components/       App-wide UI (ui/, animated/, common/, icons/)
├─ lib/              Utilities and React Query setup
├─ assets/           Fonts, images, font-face CSS
└─ tailwind.css      Theme tokens and base styles
```

## Conventions

- Routes are `folder/page.tsx` with an optional `layout.tsx`.
- Page-specific components go in a `-components/` folder next to the pages that use them; the `-` keeps them out of the router.
- Public pages are server-rendered for SEO. `auth` and `dashboard` are `ssr: false` and show the splash screen until the app loads.
- Colours come from the Figma styles as `crediblis-*` tokens in `src/tailwind.css` (e.g. `bg-crediblis-teal-normal`). Only colours the designs use are defined.
