# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A Next.js 16 (App Router) + React 19 template with shadcn/ui, Tailwind CSS v4, and TypeScript. This is a starter template, not an application — `app/page.tsx` is a placeholder landing page.

**Important:** Next.js 16 has breaking changes vs. older versions. Before writing Next.js code, consult the bundled docs in `node_modules/next/dist/docs/` (per `AGENTS.md`).

## Commands

```bash
pnpm dev          # Start dev server
pnpm build        # Production build
pnpm typecheck    # tsc --noEmit
pnpm check        # Lint/format check (Ultracite/Biome)
pnpm fix          # Auto-fix lint/format issues
pnpm analyze      # Build with @next/bundle-analyzer (ANALYZE=true)
pnpm knip         # Unused files/exports/dependencies report
```

- Package manager is **pnpm**.
- **No test suite** — there is no unit or e2e test tooling in this template. Verify changes with `pnpm typecheck`, `pnpm check` and `pnpm build`.
- **CI:** `.github/workflows/ci.yml` runs check, typecheck, knip and build on every PR (actions pinned to commit SHAs, read-only token). Renovate keeps deps fresh (`renovate.json`) — requires the Renovate GitHub App on the repo.
- Linting/formatting is **Biome via Ultracite** (`biome.jsonc` extends `ultracite/biome/{core,react,next}`) — not ESLint/Prettier. Code standards are documented in `.claude/CLAUDE.md`.
- A **lefthook** pre-commit hook runs `pnpm exec ultracite fix` on staged JS/TS/JSON/CSS files and re-stages the result, so formatting is applied automatically on commit.

## Code Style

- **Components and functions use `export const` arrow functions** — no `function` declarations, no trailing `export { ... }` blocks. This applies to `components/ui/` too: fresh `shadcn add` output arrives in `function` + `export {}` style and must be converted to match.
- Props types are named `interface`s (Biome enforces `interface` over `type` for object shapes).

## Architecture

Standard Next.js App Router layout with `@/*` path alias mapping to the repo root:

- `app/` — routes; `layout.tsx` wires up fonts (from `lib/fonts.ts`) and nests providers: `NuqsAdapter` → `QueryProvider` → `ThemeProvider` → `TooltipProvider`, with `<Toaster />` (sonner) mounted inside `ThemeProvider`. SEO conventions are in place (`robots.ts`, `sitemap.ts`, `manifest.ts`, `opengraph-image.tsx`); the app display name comes from `siteName` in `lib/site.ts` — change it there, not inline. `app/design/` is a showcase page rendering the full component set (dev reference — excluded from the sitemap, `noindex`, disallowed in robots). `app/api/` is an empty placeholder for route handlers
- `components/ui/` — the **full shadcn/ui component set is pre-installed** (55 components). Don't re-add what exists; to refresh one: `pnpm exec shadcn add @shadcn/<name> --overwrite` (registry-qualified names required). Not available as registry items (compose them instead): Date Picker (= Calendar + Popover), Data Table (= Table + `@tanstack/react-table`), Typography (CSS only), Toast (use `toast()` from `sonner` — Toaster is already mounted)
- `components/` — app components; `theme-provider.tsx` (next-themes, class-based dark mode) also registers a global `d` hotkey that toggles light/dark
- `lib/utils.ts` — `cn()` helper (clsx + tailwind-merge)
- `lib/fonts.ts` — next/font definitions consumed by the root layout
- `hooks/` — vendored usehooks-ts collection (use-local-storage, use-media-query, use-debounce-callback, etc.) plus shadcn's `use-mobile`; check here before writing a new hook
- `stores/` — Zustand stores, one per file
- `next.config.ts` — **`typedRoutes: true`** (every `<Link href>` is typechecked — a typo'd route fails `pnpm typecheck`) and **`reactCompiler: true`** (auto-memoization: don't add manual `useMemo`/`useCallback`/`React.memo` for performance). Wrapped in `@next/bundle-analyzer` (enabled via `ANALYZE=true`)

## Stack Conventions

| Concern | Library | Where / How |
|---|---|---|
| Validation | zod v4 | Use v4 top-level APIs: `z.email()`, `z.url()` (not `z.string().email()`) |
| Env vars | @t3-oss/env-nextjs | `lib/env.ts` — import `env` from `@/lib/env`, **never** `process.env` directly. Add new vars to the schema AND `.env.example`. Validated at build via the import in `next.config.ts`; `SKIP_ENV_VALIDATION=1` skips (CI/Docker) |
| Server mutations | next-safe-action v8 | `actionClient` from `lib/safe-action.ts`. v8 API: `.inputSchema()` (not `.schema()`). Throw `ActionError` for user-facing messages; other errors are masked. Client side: `useAction` from `next-safe-action/hooks` |
| Forms | react-hook-form | Use `standardSchemaResolver` from `@hookform/resolvers/standard-schema` (NOT `zodResolver` — its types are pinned to zod 4.0.x and break against zod 4.4) |
| Form UI | shadcn Field | The `base-maia` style has no RHF `<Form>` wrapper — compose RHF `Controller` + `Field`/`FieldLabel`/`FieldError` (pass `data-invalid` to `Field`, `aria-invalid` to the control, `errors={[fieldState.error]}` to `FieldError`). Working example: `app/design/_components/contact-form-demo.tsx` (renders `lib/schemas/contact.ts` + `lib/actions/contact.ts` on `/design`) |
| Server state | TanStack Query v5 | Provider wired in layout. `getQueryClient()` from `lib/query-client.ts` — fresh per request on server, singleton in browser. For RSC prefetching: `getQueryClient()` + `HydrationBoundary` |
| Client state | zustand v5 | Stores in `stores/`, curried `create<T>()()` syntax, select narrow slices |
| URL state | nuqs v2 | `NuqsAdapter` already wired in layout — just use `useQueryState` in client components |
| Dates | date-fns v4 | Import per-function: `import { format } from "date-fns"` |

### Linting exceptions (`biome.jsonc` overrides)

- `components/ui/**` (vendored shadcn registry code): linter disabled, formatter still applies
- `hooks/**` (vendored usehooks-ts collection): 7 specific rules relaxed (`noForEach`, `useOptionalChain`, `useExhaustiveDependencies`, `noNamespaceImport`, `noNestedTernary`, `useConsistentTypeDefinitions`, `noExplicitAny`); everything else applies

Don't extend these overrides to app code (`app/`, `lib/`, `stores/`, `components/` root).

### shadcn/ui configuration (`components.json`)

- Style: `base-maia`, built on **@base-ui/react** (not Radix)
- Icons: **Phosphor** (`@phosphor-icons/react`) — use Phosphor icons, not lucide
- Tailwind v4 with CSS variables; design tokens (oklch) live in `app/globals.css`, no `tailwind.config`

## Styling

- Tailwind CSS v4 via PostCSS (`@import "tailwindcss"` in `globals.css`); theme tokens are CSS custom properties with a `.dark` class variant
- Use semantic token classes (`bg-background`, `text-muted-foreground`, etc.) and the `cn()` helper for conditional classes
