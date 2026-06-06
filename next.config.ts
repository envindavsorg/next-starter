import withBundleAnalyzer from "@next/bundle-analyzer";
import type { NextConfig } from "next";

// Validate environment variables at build time (t3-env).
import { env } from "./lib/env";

const nextConfig: NextConfig = {
	devIndicators: false,
	reactCompiler: true,
	typedRoutes: true,
	images: {
		// Allow-list external image hosts here as you need them, e.g.:
		// remotePatterns: [{ protocol: "https", hostname: "images.example.com" }],
		qualities: [75, 90, 100],
		formats: ["image/avif", "image/webp"],
		deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
		imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
		minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
		dangerouslyAllowSVG: true,
		contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
	},
	pageExtensions: ["ts", "tsx"],
	reactStrictMode: true,
	headers: () =>
		Promise.resolve([
			{
				source: "/(.*)",
				headers: [
					{
						key: "Strict-Transport-Security",
						value: "max-age=63072000; includeSubDomains; preload",
					},
					{ key: "X-Content-Type-Options", value: "nosniff" },
					{ key: "X-Frame-Options", value: "SAMEORIGIN" },
					{ key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
				],
			},
		]),
};

export default withBundleAnalyzer({ enabled: env.ANALYZE === "true" })(
	nextConfig
);
