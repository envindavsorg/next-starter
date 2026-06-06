import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const badgeVariants = cva(
	cn(
		"group/badge inline-flex shrink-0 items-center justify-center gap-1",
		"transition-all",
		"h-6 w-fit overflow-hidden whitespace-nowrap",
		"rounded-xl border px-2 py-0.5 font-medium text-xs",
		"focus-visible:border-ring focus-visible:ring-[3px]",
		"focus-visible:ring-ring/50",
		"has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5",
		"[&>svg]:pointer-events-none [&>svg]:size-3!",
		"aria-invalid:border-destructive",
		"aria-invalid:ring-destructive/20",
		"dark:aria-invalid:ring-destructive/40"
	),
	{
		variants: {
			variant: {
				default: "bg-primary text-primary-foreground border-transparent",
				destructive: "bg-destructive/10 text-destructive border-destructive",
				success: "bg-success/10 text-success border-success",
				outline: "border-border bg-input/30 text-foreground",
			},
		},
		defaultVariants: {
			variant: "default",
		},
	}
);

export const Badge = ({
	className,
	variant = "default",
	render,
	...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) =>
	useRender({
		defaultTagName: "span",
		props: mergeProps<"span">(
			{
				className: cn(
					badgeVariants({
						variant,
					}),
					className
				),
			},
			props
		),
		render,
		state: {
			slot: "badge",
			variant,
		},
	});
