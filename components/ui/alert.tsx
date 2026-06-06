import { cva, type VariantProps } from "class-variance-authority";
import React from "react";
import { cn } from "@/lib/utils";

const alertVariants = cva(
	cn(
		"group/alert relative grid w-full gap-0.5",
		"bg-card rounded-lg border px-4 py-3 text-left text-sm",
		"has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pr-18",
		"has-[>svg]:grid-cols-[auto_1fr]",
		"has-[>svg]:gap-x-2.5",
		"*:[svg:not([class*='size-'])]:size-6",
		"*:[svg]:row-span-2",
		"*:[svg]:translate-y-0.5",
		"*:[svg]:text-current"
	),
	{
		variants: {
			variant: {
				default: cn(
					"text-card-foreground",
					"*:data-[slot=alert-description]:text-card-foreground/90",
					"border-muted-foreground/70"
				),
				destructive: cn(
					"text-destructive",
					"*:data-[slot=alert-description]:text-destructive/90",
					"border-destructive/50 border-dashed"
				),
				success: cn(
					"text-success",
					"*:data-[slot=alert-description]:text-success/90",
					"border-success/50 border-dashed"
				),
			},
		},
		defaultVariants: {
			variant: "default",
		},
	}
);

export const Alert = ({
	className,
	variant,
	...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) => (
	<div
		className={cn(alertVariants({ variant }), className)}
		data-slot="alert"
		role="alert"
		{...props}
	/>
);

export const AlertTitle = ({
	className,
	...props
}: React.ComponentProps<"div">) => (
	<div
		className={cn(
			"font-semibold",
			"group-has-[>svg]/alert:col-start-2",
			"[&_a]:underline [&_a]:underline-offset-3",
			className
		)}
		data-slot="alert-title"
		{...props}
	/>
);

export const AlertDescription = ({
	className,
	...props
}: React.ComponentProps<"div">) => (
	<div
		className={cn(
			"text-balance text-sm md:text-pretty",
			"[&_a]:underline [&_a]:underline-offset-3",
			"[&_p:not(:last-child)]:mb-4",
			className
		)}
		data-slot="alert-description"
		{...props}
	/>
);

export const AlertAction = ({
	className,
	...props
}: React.ComponentProps<"div">) => (
	<div
		className={cn("absolute top-2.5 right-3", className)}
		data-slot="alert-action"
		{...props}
	/>
);
