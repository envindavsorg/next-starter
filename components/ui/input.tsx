import { Input as InputPrimitive } from "@base-ui/react/input";
import React from "react";

import { cn } from "@/lib/utils";

export const Input = ({
	className,
	type,
	...props
}: React.ComponentProps<"input">) => (
	<InputPrimitive
		className={cn(
			"h-9 w-full min-w-0 px-3 py-1",
			"text-base",
			"rounded-4xl border border-input bg-input/30 outline-none",
			"transition-colors",
			"placeholder:text-muted-foreground",
			"focus-visible:border-ring focus-visible:ring-[3px]",
			"focus-visible:ring-ring/50",
			"disabled:pointer-events-none disabled:cursor-not-allowed",
			"disabled:opacity-50",
			"aria-invalid:border-destructive aria-invalid:ring-[3px]",
			"aria-invalid:ring-destructive/20",
			"md:text-sm",
			"dark:aria-invalid:border-destructive/50",
			"dark:aria-invalid:ring-destructive/40",
			"file:inline-flex file:h-7 file:border-0 file:bg-transparent",
			"file:font-medium file:text-foreground file:text-sm",
			className
		)}
		data-slot="input"
		type={type}
		{...props}
	/>
);
