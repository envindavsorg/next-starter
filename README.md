# Next Starter

A production-ready Next.js 16 starter — App Router, React 19, TypeScript, Tailwind CSS v4 and the **full shadcn/ui component set pre-installed**, with CI and tooling already wired so you can skip a day of setup and start shipping.

- ⚡ **Next.js 16** with typed routes and the React Compiler enabled
- 🎨 **55 shadcn/ui components** (`base-maia` style on Base UI) + a [`/design`](http://localhost:3000/design) showcase page
- ✅ **Typed end to end** — zod v4 validation, t3-env environment variables, next-safe-action server actions
- 🧹 **Zero-config quality** — Biome via Ultracite, lefthook pre-commit formatting, knip dead-code checks, GitHub Actions CI, Renovate updates

## Stack

| Concern | Library |
| --- | --- |
| UI | [shadcn/ui](https://ui.shadcn.com) (`base-maia` style on Base UI) — **full component set pre-installed** in `components/ui/` |
| Icons | Phosphor (`@phosphor-icons/react`) |
| Validation | zod v4 |
| Env vars | t3-env (`lib/env.ts`, validated at build time) |
| Server actions | next-safe-action v8 (`lib/safe-action.ts`) |
| Forms | react-hook-form + `standardSchemaResolver` — live example on [`/design#forms`](http://localhost:3000/design#forms) (`lib/schemas/contact.ts` + `lib/actions/contact.ts`) |
| Server state | TanStack Query v5 (SSR-ready, provider wired) |
| Client state | zustand v5 (`stores/`) |
| URL state | nuqs v2 (adapter wired) |
| Dates | date-fns v4 |
| Toasts | sonner (`<Toaster />` mounted) |
| Hooks | usehooks-ts collection vendored in `hooks/` |
| Dead code | knip |
| Updates | Renovate |

## Getting started

Use the **"Use this template"** button on GitHub, or:

```bash
gh repo create my-app --template envindavsorg/next-starter --clone
# or
pnpm dlx degit envindavsorg/next-starter my-app
```

Then:

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Requires **Node.js ≥ 20.9** and **pnpm** (pinned via `packageManager`).

### Make it yours

- Set the app name once in `lib/site.ts` (`siteName`) — the metadata title, PWA manifest and OG image follow.
- Update `name`, `description` and `repository` in `package.json`.
- Replace `app/favicon.ico`.
- Renovate only runs if the [Renovate GitHub App](https://github.com/apps/renovate) is installed on your repo.

## Scripts

```bash
pnpm dev          # Start dev server
pnpm build        # Production build
pnpm start        # Serve production build
pnpm typecheck    # tsc --noEmit
pnpm check        # Lint/format check (Ultracite/Biome)
pnpm fix          # Auto-fix lint/format issues
pnpm analyze      # Production build + bundle analyzer report
pnpm knip         # Detect unused files, exports and dependencies
```

A lefthook pre-commit hook formats staged files automatically. CI (GitHub Actions) runs lint, typecheck, knip and build on every PR.

## Environment variables

Declare every variable in the `lib/env.ts` schema **and** in `.env.example`. Import `env` from `@/lib/env` — never read `process.env` directly. Builds fail on invalid/missing vars (skip with `SKIP_ENV_VALIDATION=1` in CI/Docker).

## Components

The full shadcn/ui set is already installed. To refresh one from the registry:

```bash
pnpm dlx shadcn@latest add @shadcn/button --overwrite
```

Registry output arrives in `function` style — convert to this repo's `export const` arrow style (see `CLAUDE.md`).

Press <kbd>d</kbd> anywhere to toggle dark mode. Browse the full design system at [`/design`](http://localhost:3000/design) (dev reference — excluded from the sitemap and not indexable).

## Conventions

See [CLAUDE.md](./CLAUDE.md) for architecture notes and stack conventions (also consumed by AI coding agents). Contributions welcome — see [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

[MIT](./LICENSE) © Cuzeac Florin
