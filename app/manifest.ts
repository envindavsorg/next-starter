import type { MetadataRoute } from "next";
import { siteName } from "@/lib/site";

const manifest = (): MetadataRoute.Manifest => ({
	name: siteName,
	short_name: siteName,
	description: "Next.js template — replace with your app description.",
	start_url: "/",
	display: "standalone",
	background_color: "#ffffff",
	theme_color: "#0a0a0a",
	icons: [
		{
			src: "/favicon.ico",
			sizes: "48x48",
			type: "image/x-icon",
		},
	],
});

export default manifest;
