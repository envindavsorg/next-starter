"use client";

import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
	cn(
		"group/button inline-flex items-center justify-center shrink-0",
		"select-none whitespace-nowrap outline-none",
		"rounded-4xl border border-transparent bg-clip-padding transition-all",
		"font-semibold text-sm",
		"focus-visible:border-ring focus-visible:ring-[3px]",
		"focus-visible:ring-ring/50",
		"active:not-aria-[haspopup]:translate-y-px active:scale-98",
		"disabled:pointer-events-none disabled:opacity-50",
		"aria-invalid:border-destructive",
		"aria-invalid:ring-[3px]",
		"aria-invalid:ring-destructive/20",
		"dark:aria-invalid:border-destructive/50",
		"dark:aria-invalid:ring-destructive/40",
		"[&_svg:not([class*='size-'])]:size-4",
		"[&_svg]:pointer-events-none [&_svg]:shrink-0"
	),
	{
		variants: {
			variant: {
				default: "bg-primary text-primary-foreground hover:bg-primary/80",
				destructive: cn(
					"bg-destructive/10 text-destructive dark:bg-destructive/20",
					"hover:bg-destructive/20 dark:hover:bg-destructive/30",
					"border border-destructive/40 dark:border-destructive/50",
					"focus-visible:border-destructive/40",
					"dark:focus-visible:border-destructive/50",
					"focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40"
				),
				success: cn(
					"bg-success/10 text-success dark:bg-success/20",
					"hover:bg-success/20 dark:hover:bg-success/30",
					"border border-success/40 dark:border-success/50",
					"focus-visible:border-success/40 dark:focus-visible:border-success/50",
					"focus-visible:ring-success/20 dark:focus-visible:ring-success/40"
				),
				outline: cn(
					"border-border bg-input/30",
					"hover:bg-input/50 hover:text-foreground",
					"aria-expanded:bg-muted aria-expanded:text-foreground"
				),
				ghost: "hover:text-foreground aria-expanded:text-foreground",
				link: "text-primary underline-offset-4 hover:underline",
			},
			size: {
				default: cn(
					"h-9 gap-1.5 px-3",
					"has-data-[icon=inline-end]:pr-2.5",
					"has-data-[icon=inline-start]:pl-2.5"
				),
				xs: cn(
					"h-6 gap-1 px-2.5 text-xs",
					"has-data-[icon=inline-end]:pr-2",
					"has-data-[icon=inline-start]:pl-2",
					"[&_svg:not([class*='size-'])]:size-3"
				),
				sm: cn(
					"h-8 gap-1 px-3",
					"has-data-[icon=inline-end]:pr-2",
					"has-data-[icon=inline-start]:pl-2"
				),
				lg: cn(
					"h-10 gap-1.5 px-4",
					"has-data-[icon=inline-end]:pr-3",
					"has-data-[icon=inline-start]:pl-3"
				),
				xl: cn(
					"h-12 gap-2 px-5",
					"has-data-[icon=inline-end]:pr-4",
					"has-data-[icon=inline-start]:pl-4"
				),
				icon: "size-9",
				"icon-xs": "size-6 [&_svg:not([class*='size-'])]:size-3",
				"icon-sm": "size-8",
				"icon-lg": "size-10",
				"icon-xl": "size-12",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "default",
		},
	}
);

export const Button = ({
	className,
	variant = "default",
	size = "default",
	...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) => (
	<ButtonPrimitive
		className={cn(buttonVariants({ variant, size, className }))}
		data-slot="button"
		{...props}
	/>
);
