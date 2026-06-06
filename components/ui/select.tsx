"use client";

import { Select as SelectPrimitive } from "@base-ui/react/select";
import { CaretDownIcon, CaretUpIcon, CheckIcon } from "@phosphor-icons/react";
import React from "react";
import { cn } from "@/lib/utils";

export const Select = SelectPrimitive.Root;

export const SelectGroup = ({
	className,
	...props
}: SelectPrimitive.Group.Props) => (
	<SelectPrimitive.Group
		className={cn("scroll-my-1 p-1", className)}
		data-slot="select-group"
		{...props}
	/>
);

export const SelectValue = ({
	className,
	...props
}: SelectPrimitive.Value.Props) => (
	<SelectPrimitive.Value
		className={cn("flex flex-1 text-left", className)}
		data-slot="select-value"
		{...props}
	/>
);

export const SelectTrigger = ({
	className,
	size = "default",
	children,
	...props
}: SelectPrimitive.Trigger.Props & {
	size?: "sm" | "default";
}) => (
	<SelectPrimitive.Trigger
		className={cn(
			"flex w-fit items-center justify-between gap-1.5 whitespace-nowrap",
			"rounded-4xl border border-input bg-input/30 px-3 py-2",
			"text-sm outline-none transition-colors",
			"focus-visible:border-ring focus-visible:ring-[3px]",
			"focus-visible:ring-ring/50",
			"disabled:cursor-not-allowed disabled:opacity-50",
			"aria-invalid:border-destructive aria-invalid:ring-[3px]",
			"aria-invalid:ring-destructive/20",
			"data-[size=default]:h-9 data-[size=sm]:h-8",
			"data-placeholder:text-muted-foreground",
			"*:data-[slot=select-value]:line-clamp-1",
			"*:data-[slot=select-value]:flex",
			"*:data-[slot=select-value]:items-center",
			"*:data-[slot=select-value]:gap-1.5",
			"dark:aria-invalid:border-destructive/50",
			"dark:aria-invalid:ring-destructive/40 dark:hover:bg-input/50",
			"[&_svg:not([class*='size-'])]:size-4",
			"[&_svg]:pointer-events-none [&_svg]:shrink-0",
			className
		)}
		data-size={size}
		data-slot="select-trigger"
		{...props}
	>
		{children}
		<SelectPrimitive.Icon
			render={
				<CaretDownIcon className="pointer-events-none size-4 text-muted-foreground" />
			}
		/>
	</SelectPrimitive.Trigger>
);

export const SelectContent = ({
	className,
	children,
	side = "bottom",
	sideOffset = 4,
	align = "center",
	alignOffset = 0,
	alignItemWithTrigger = true,
	...props
}: SelectPrimitive.Popup.Props &
	Pick<
		SelectPrimitive.Positioner.Props,
		"align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger"
	>) => (
	<SelectPrimitive.Portal>
		<SelectPrimitive.Positioner
			align={align}
			alignItemWithTrigger={alignItemWithTrigger}
			alignOffset={alignOffset}
			className="isolate z-50"
			side={side}
			sideOffset={sideOffset}
		>
			<SelectPrimitive.Popup
				className={cn(
					"relative isolate z-50 overflow-y-auto overflow-x-hidden",
					"max-h-(--available-height) w-(--anchor-width) min-w-36",
					"origin-(--transform-origin)",
					"rounded-2xl bg-popover/70 text-popover-foreground",
					"ring-1 ring-foreground/5",
					"duration-100 animate-none!",
					"data-[side=bottom]:slide-in-from-top-2",
					"data-[side=inline-end]:slide-in-from-left-2",
					"data-[side=inline-start]:slide-in-from-right-2",
					"data-[side=left]:slide-in-from-right-2",
					"data-[side=right]:slide-in-from-left-2",
					"data-[side=top]:slide-in-from-bottom-2",
					"data-open:fade-in-0 data-open:zoom-in-95",
					"data-closed:fade-out-0 data-closed:zoom-out-95",
					"data-[align-trigger=true]:animate-none",
					"data-closed:animate-out data-open:animate-in",
					"before:pointer-events-none before:absolute before:inset-0",
					"before:-z-1 before:rounded-[inherit]",
					"before:backdrop-blur-2xl before:backdrop-saturate-150",
					"**:data-[slot$=-item]:data-highlighted:bg-foreground/10",
					"**:data-[slot$=-separator]:bg-foreground/5",
					"**:data-[variant=destructive]:**:text-accent-foreground!",
					"**:data-[variant=destructive]:text-accent-foreground!",
					"**:data-[slot$=-trigger]:aria-expanded:bg-foreground/10!",
					"**:data-[slot$=-item]:focus:bg-foreground/10",
					"**:data-[slot$=-trigger]:focus:bg-foreground/10",
					"**:data-[variant=destructive]:focus:bg-foreground/10!",
					className
				)}
				data-align-trigger={alignItemWithTrigger}
				data-slot="select-content"
				{...props}
			>
				<SelectScrollUpButton />
				<SelectPrimitive.List>{children}</SelectPrimitive.List>
				<SelectScrollDownButton />
			</SelectPrimitive.Popup>
		</SelectPrimitive.Positioner>
	</SelectPrimitive.Portal>
);

export const SelectLabel = ({
	className,
	...props
}: SelectPrimitive.GroupLabel.Props) => (
	<SelectPrimitive.GroupLabel
		className={cn("px-3 py-2.5 text-muted-foreground text-xs", className)}
		data-slot="select-label"
		{...props}
	/>
);

export const SelectItem = ({
	className,
	children,
	...props
}: SelectPrimitive.Item.Props) => (
	<SelectPrimitive.Item
		className={cn(
			"relative flex w-full cursor-default select-none items-center",
			"gap-2.5 rounded-xl py-2 pr-8 pl-3 text-sm outline-hidden",
			"focus:bg-accent focus:text-accent-foreground",
			"not-data-[variant=destructive]:focus:**:text-accent-foreground",
			"data-disabled:pointer-events-none data-disabled:opacity-50",
			"[&_svg:not([class*='size-'])]:size-4",
			"[&_svg]:pointer-events-none [&_svg]:shrink-0",
			"*:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
			className
		)}
		data-slot="select-item"
		{...props}
	>
		<SelectPrimitive.ItemText className="flex flex-1 shrink-0 gap-2 whitespace-nowrap">
			{children}
		</SelectPrimitive.ItemText>
		<SelectPrimitive.ItemIndicator
			render={
				<span
					className={cn(
						"pointer-events-none absolute right-2",
						"flex size-4 items-center justify-center"
					)}
				/>
			}
		>
			<CheckIcon className="pointer-events-none" />
		</SelectPrimitive.ItemIndicator>
	</SelectPrimitive.Item>
);

export const SelectSeparator = ({
	className,
	...props
}: SelectPrimitive.Separator.Props) => (
	<SelectPrimitive.Separator
		className={cn(
			"pointer-events-none -mx-1 my-1 h-px bg-border/50",
			className
		)}
		data-slot="select-separator"
		{...props}
	/>
);

export const SelectScrollUpButton = ({
	className,
	...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) => (
	<SelectPrimitive.ScrollUpArrow
		className={cn(
			"top-0 z-10 flex w-full cursor-default items-center justify-center",
			"bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
			className
		)}
		data-slot="select-scroll-up-button"
		{...props}
	>
		<CaretUpIcon />
	</SelectPrimitive.ScrollUpArrow>
);

export const SelectScrollDownButton = ({
	className,
	...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) => (
	<SelectPrimitive.ScrollDownArrow
		className={cn(
			"bottom-0 z-10 flex w-full cursor-default items-center",
			"justify-center bg-popover py-1",
			"[&_svg:not([class*='size-'])]:size-4",
			className
		)}
		data-slot="select-scroll-down-button"
		{...props}
	>
		<CaretDownIcon />
	</SelectPrimitive.ScrollDownArrow>
);
