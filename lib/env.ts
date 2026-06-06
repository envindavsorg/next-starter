import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
	/**
	 * Server-side environment variables. Never exposed to the client.
	 * Add new vars to the schema AND to .env.example.
	 */
	server: {
		// DATABASE_URL: z.url(),
		/** `pnpm analyze` — enables @next/bundle-analyzer at build time. */
		ANALYZE: z.enum(["true", "false"]).optional(),
	},

	/**
	 * Variables available on both server and client (Next.js inlines NODE_ENV
	 * everywhere). Keeping NODE_ENV here — not in `server` — avoids the
	 * server-access guard throwing when a client component reads env.NODE_ENV.
	 */
	shared: {
		NODE_ENV: z
			.enum(["development", "test", "production"])
			.default("development"),
	},

	/**
	 * Client-side environment variables. Must be prefixed with NEXT_PUBLIC_.
	 */
	client: {
		NEXT_PUBLIC_APP_URL: z.url().default("http://localhost:3000"),
	},

	/**
	 * Client vars must be destructured manually (Next.js inlines them at build
	 * time). Server vars are read from process.env automatically.
	 */
	experimental__runtimeEnv: {
		NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
		NODE_ENV: process.env.NODE_ENV,
	},

	/**
	 * Escape hatch for CI/Docker builds: SKIP_ENV_VALIDATION=1 pnpm build
	 * ("false" and "0" are treated as off, so they don't silently skip).
	 */
	skipValidation:
		Boolean(process.env.SKIP_ENV_VALIDATION) &&
		process.env.SKIP_ENV_VALIDATION !== "false" &&
		process.env.SKIP_ENV_VALIDATION !== "0",

	/**
	 * Treat empty strings as undefined so `.default()` values kick in.
	 */
	emptyStringAsUndefined: true,
});
