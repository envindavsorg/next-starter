import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export const buttonGroupVariants = cva(
	cn(
		"flex w-fit items-stretch",
		"*:focus-visible:relative *:focus-visible:z-10",
		"has-[>[data-slot=button-group]]:gap-2",
		"has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-4xl",
		"[&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit",
		"[&>input]:flex-1"
	),
	{
		variants: {
			orientation: {
				horizontal: cn(
					"*:data-slot:rounded-r-none",
					"[&>[data-slot]:not(:has(~[data-slot]))]:rounded-r-4xl",
					"[&>[data-slot]~[data-slot]]:rounded-l-none",
					"[&>[data-slot]~[data-slot]]:border-l-0"
				),
				vertical: cn(
					"flex-col",
					"*:data-slot:rounded-b-none",
					"[&>[data-slot]:not(:has(~[data-slot]))]:rounded-b-4xl",
					"[&>[data-slot]~[data-slot]]:rounded-t-none",
					"[&>[data-slot]~[data-slot]]:border-t-0"
				),
			},
		},
		defaultVariants: {
			orientation: "horizontal",
		},
	}
);

export const ButtonGroup = ({
	className,
	orientation,
	...props
}: React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>) => (
	<div
		className={cn(buttonGroupVariants({ orientation }), className)}
		data-orientation={orientation}
		data-slot="button-group"
		role="group"
		{...props}
	/>
);

export const ButtonGroupText = ({
	className,
	render,
	...props
}: useRender.ComponentProps<"div">) =>
	useRender({
		defaultTagName: "div",
		props: mergeProps<"div">(
			{
				className: cn(
					"flex items-center gap-2 px-2.5",
					"font-medium text-sm",
					"rounded-4xl border bg-muted",
					"[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none",
					className
				),
			},
			props
		),
		render,
		state: {
			slot: "button-group-text",
		},
	});

export const ButtonGroupSeparator = ({
	className,
	orientation = "vertical",
	...props
}: React.ComponentProps<typeof Separator>) => (
	<Separator
		className={cn(
			"relative self-stretch bg-input",
			"data-horizontal:mx-px data-vertical:my-px",
			"data-vertical:h-auto data-horizontal:w-auto",
			className
		)}
		data-slot="button-group-separator"
		orientation={orientation}
		{...props}
	/>
);
