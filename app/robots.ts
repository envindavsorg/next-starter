import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

const robots = (): MetadataRoute.Robots => ({
	rules: {
		userAgent: "*",
		allow: "/",
		// Dev-only component showcase — keep it out of search results.
		disallow: "/design",
	},
	sitemap: `${siteUrl}/sitemap.xml`,
});

export default robots;
