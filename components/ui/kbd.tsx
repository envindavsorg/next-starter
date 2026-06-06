import { cn } from "@/lib/utils";

export const Kbd = ({ className, ...props }: React.ComponentProps<"kbd">) => (
	<kbd
		className={cn(
			"pointer-events-none inline-flex select-none items-center justify-center",
			"h-5 w-fit min-w-5 gap-1 px-1 rounded-sm",
			"font-medium font-sans text-xs",
			"bg-muted text-muted-foreground",
			"in-data-[slot=tooltip-content]:bg-background/20",
			"in-data-[slot=tooltip-content]:text-background",
			"dark:in-data-[slot=tooltip-content]:bg-background/10",
			"[&_svg:not([class*='size-'])]:size-3",
			className
		)}
		data-slot="kbd"
		{...props}
	/>
);

export const KbdGroup = ({
	className,
	...props
}: React.ComponentProps<"div">) => (
	<kbd
		className={cn("inline-flex items-center gap-1", className)}
		data-slot="kbd-group"
		{...props}
	/>
);
