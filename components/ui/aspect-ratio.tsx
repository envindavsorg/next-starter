import { cn } from "@/lib/utils";

/*
 Ratio values:
  - 1:1 (square) -> 100% x 100% -> { 1 / 1 }
  - 4:3 (landscape) -> 100% x 75% -> { 4 / 3 }
  - 9:16 (portrait) -> 100% x 177% -> { 9 / 16 }
  - 16:9 (landscape) -> 100% x 62.5% -> { 16 / 9 }
*/

type AspectRatioProps = {
	ratio: number;
};

export const AspectRatio = ({
	ratio,
	className,
	...props
}: AspectRatioProps & React.ComponentProps<"div">) => (
	<div
		className={cn("relative aspect-(--ratio)", className)}
		data-slot="aspect-ratio"
		style={
			{
				"--ratio": ratio,
			} as React.CSSProperties
		}
		{...props}
	/>
);
