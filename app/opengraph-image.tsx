import { ImageResponse } from "next/og";
import { siteName } from "@/lib/site";

export const alt = `${siteName} — Next.js template`;

export const size = {
	width: 1200,
	height: 630,
};

export const contentType = "image/png";

const Image = () =>
	new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				background: "#0a0a0a",
				color: "#fafafa",
				fontFamily: "sans-serif",
			}}
		>
			<div
				style={{
					fontSize: 128,
					fontWeight: 700,
					letterSpacing: "-0.04em",
					lineHeight: 1,
				}}
			>
				{siteName}
			</div>
			<div
				style={{
					marginTop: 32,
					fontSize: 36,
					fontWeight: 400,
					color: "#a1a1a1",
					letterSpacing: "-0.01em",
				}}
			>
				Next.js template
			</div>
		</div>,
		{
			...size,
		}
	);

export default Image;
