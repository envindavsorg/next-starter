"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import React from "react";

import { cn } from "@/lib/utils";

export const Popover = ({ ...props }: PopoverPrimitive.Root.Props) => (
	<PopoverPrimitive.Root data-slot="popover" {...props} />
);

export const PopoverTrigger = ({
	...props
}: PopoverPrimitive.Trigger.Props) => (
	<PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />
);

export const PopoverContent = ({
	className,
	align = "center",
	alignOffset = 0,
	side = "bottom",
	sideOffset = 4,
	...props
}: PopoverPrimitive.Popup.Props &
	Pick<
		PopoverPrimitive.Positioner.Props,
		"align" | "alignOffset" | "side" | "sideOffset"
	>) => (
	<PopoverPrimitive.Portal>
		<PopoverPrimitive.Positioner
			align={align}
			alignOffset={alignOffset}
			className="isolate z-50"
			side={side}
			sideOffset={sideOffset}
		>
			<PopoverPrimitive.Popup
				className={cn(
					"z-50 flex w-72 origin-(--transform-origin) flex-col gap-4",
					"rounded-2xl p-4",
					"bg-popover text-popover-foreground text-sm",
					"outline-hidden ring-1 ring-foreground/5",
					"duration-100",
					"data-open:fade-in-0 data-open:zoom-in-95 data-open:animate-in",
					"data-closed:fade-out-0 data-closed:zoom-out-95",
					"data-closed:animate-out",
					"data-[side=bottom]:slide-in-from-top-2",
					"data-[side=inline-end]:slide-in-from-left-2",
					"data-[side=inline-start]:slide-in-from-right-2",
					"data-[side=left]:slide-in-from-right-2",
					"data-[side=right]:slide-in-from-left-2",
					"data-[side=top]:slide-in-from-bottom-2",
					className
				)}
				data-slot="popover-content"
				{...props}
			/>
		</PopoverPrimitive.Positioner>
	</PopoverPrimitive.Portal>
);

export const PopoverHeader = ({
	className,
	...props
}: React.ComponentProps<"div">) => (
	<div
		className={cn("flex flex-col gap-1 text-sm", className)}
		data-slot="popover-header"
		{...props}
	/>
);

export const PopoverTitle = ({
	className,
	...props
}: PopoverPrimitive.Title.Props) => (
	<PopoverPrimitive.Title
		className={cn("font-medium text-base", className)}
		data-slot="popover-title"
		{...props}
	/>
);

export const PopoverDescription = ({
	className,
	...props
}: PopoverPrimitive.Description.Props) => (
	<PopoverPrimitive.Description
		className={cn("text-muted-foreground", className)}
		data-slot="popover-description"
		{...props}
	/>
);
