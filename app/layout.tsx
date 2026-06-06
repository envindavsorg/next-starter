import "./globals.css";
import type { Metadata, Viewport } from "next";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { QueryProvider } from "@/components/providers/query-provider";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { heading, mono, sans } from "@/lib/fonts";
import { siteName, siteUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: {
		default: siteName,
		template: `%s | ${siteName}`,
	},
	description: "Next.js template — replace with your app description.",
};

export const viewport: Viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#ffffff" },
		{ media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
	],
};

interface RootLayoutProps {
	children: React.ReactNode;
}

const RootLayout = ({ children }: Readonly<RootLayoutProps>) => (
	<html
		className={cn(
			"antialiased",
			mono.variable,
			"font-sans",
			sans.variable,
			heading.variable
		)}
		lang="en"
		suppressHydrationWarning
	>
		<body>
			<NuqsAdapter>
				<QueryProvider>
					<ThemeProvider>
						<TooltipProvider>{children}</TooltipProvider>
						<Toaster />
					</ThemeProvider>
				</QueryProvider>
			</NuqsAdapter>
		</body>
	</html>
);

export default RootLayout;
