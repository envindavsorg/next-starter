"use client";

import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card";

import { cn } from "@/lib/utils";

export const HoverCard = ({ ...props }: PreviewCardPrimitive.Root.Props) => (
	<PreviewCardPrimitive.Root data-slot="hover-card" {...props} />
);

export const HoverCardTrigger = ({
	...props
}: PreviewCardPrimitive.Trigger.Props) => (
	<PreviewCardPrimitive.Trigger data-slot="hover-card-trigger" {...props} />
);

export const HoverCardContent = ({
	className,
	side = "bottom",
	sideOffset = 4,
	align = "center",
	alignOffset = 4,
	...props
}: PreviewCardPrimitive.Popup.Props &
	Pick<
		PreviewCardPrimitive.Positioner.Props,
		"align" | "alignOffset" | "side" | "sideOffset"
	>) => (
	<PreviewCardPrimitive.Portal data-slot="hover-card-portal">
		<PreviewCardPrimitive.Positioner
			align={align}
			alignOffset={alignOffset}
			className="isolate z-50"
			side={side}
			sideOffset={sideOffset}
		>
			<PreviewCardPrimitive.Popup
				className={cn(
					"z-50 origin-(--transform-origin)",
					"w-72 p-4",
					"text-popover-foreground text-sm",
					"bg-popover",
					"rounded-2xl outline-hidden ring-1 ring-foreground/5",
					"duration-100",
					"data-open:animate-in data-closed:animate-out",
					"data-open:fade-in-0 data-closed:fade-out-0",
					"data-open:zoom-in-95 data-closed:zoom-out-95",
					"data-[side=bottom]:slide-in-from-top-2",
					"data-[side=inline-end]:slide-in-from-left-2",
					"data-[side=inline-start]:slide-in-from-right-2",
					"data-[side=left]:slide-in-from-right-2",
					"data-[side=right]:slide-in-from-left-2",
					"data-[side=top]:slide-in-from-bottom-2",
					className
				)}
				data-slot="hover-card-content"
				{...props}
			/>
		</PreviewCardPrimitive.Positioner>
	</PreviewCardPrimitive.Portal>
);
