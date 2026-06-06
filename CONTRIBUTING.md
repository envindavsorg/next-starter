# Contributing

Thanks for taking the time to contribute!

## Setup

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Requires Node.js ≥ 20.9 and pnpm. A lefthook pre-commit hook formats staged files automatically on commit.

## Before opening a PR

Run the full local check suite:

```bash
pnpm check       # lint/format (Biome via Ultracite)
pnpm typecheck   # tsc --noEmit
pnpm knip        # unused files/exports/dependencies
pnpm build       # production build
```

CI runs the same checks on every PR.

## Code conventions

The important ones (the rest is enforced by Biome — see `.claude/CLAUDE.md`):

- **Components and functions are `export const` arrow functions** — no `function` declarations, no trailing `export { ... }` blocks. This includes refreshed `components/ui/` files: `shadcn add` output arrives in `function` style and must be converted.
- Props types are named `interface`s.
- zod v4 top-level APIs (`z.email()`, not `z.string().email()`).
- Env vars go through `lib/env.ts` (t3-env) — never `process.env` directly; declare new vars in the schema **and** `.env.example`.
- Phosphor icons (`@phosphor-icons/react`), not lucide.

See [CLAUDE.md](./CLAUDE.md) for the full architecture and stack conventions.

## Commits

Conventional commits are appreciated (`feat:`, `fix:`, `docs:`, `chore:`, …) — the history follows that style.
