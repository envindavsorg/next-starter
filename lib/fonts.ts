import { Geist_Mono, Inter, Montserrat } from "next/font/google";

export const heading = Montserrat({
	subsets: ["latin"],
	variable: "--font-heading",
});

export const sans = Inter({
	subsets: ["latin"],
	variable: "--font-sans",
});

export const mono = Geist_Mono({
	subsets: ["latin"],
	variable: "--font-mono",
});
