import { env } from "@/lib/env";

/**
 * App display name — used in the metadata title, PWA manifest and OG image.
 * Rename this once and the whole template follows.
 */
export const siteName = "Next Starter";

/**
 * Base URL of the app. The zod schema declares a default, but defaults are
 * NOT applied when validation is skipped (SKIP_ENV_VALIDATION=1 in CI/Docker
 * builds) — hence the explicit fallback, so `new URL(siteUrl)` never throws.
 */
export const siteUrl = env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
