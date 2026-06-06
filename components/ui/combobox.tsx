"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react";
import { CaretDownIcon, CheckIcon, XIcon } from "@phosphor-icons/react";
import React, { useRef } from "react";
import { Button } from "@/components/ui/button";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupButton,
	InputGroupInput,
} from "@/components/ui/input-group";
import { cn } from "@/lib/utils";

export const Combobox = ComboboxPrimitive.Root;

export const ComboboxValue = ({ ...props }: ComboboxPrimitive.Value.Props) => (
	<ComboboxPrimitive.Value data-slot="combobox-value" {...props} />
);

export const ComboboxTrigger = ({
	className,
	children,
	...props
}: ComboboxPrimitive.Trigger.Props) => (
	<ComboboxPrimitive.Trigger
		className={cn("[&_svg:not([class*='size-'])]:size-4", className)}
		data-slot="combobox-trigger"
		{...props}
	>
		{children}
		<CaretDownIcon className="pointer-events-none size-4 text-muted-foreground" />
	</ComboboxPrimitive.Trigger>
);

export const ComboboxClear = ({
	className,
	...props
}: ComboboxPrimitive.Clear.Props) => (
	<ComboboxPrimitive.Clear
		className={cn(className)}
		data-slot="combobox-clear"
		render={<InputGroupButton size="icon-xs" variant="ghost" />}
		{...props}
	>
		<XIcon className="pointer-events-none" />
	</ComboboxPrimitive.Clear>
);

export const ComboboxInput = ({
	className,
	children,
	disabled = false,
	showTrigger = true,
	showClear = false,
	...props
}: ComboboxPrimitive.Input.Props & {
	showTrigger?: boolean;
	showClear?: boolean;
}) => (
	<InputGroup className={cn("w-auto", className)}>
		<ComboboxPrimitive.Input
			render={<InputGroupInput disabled={disabled} />}
			{...props}
		/>
		<InputGroupAddon align="inline-end">
			{showTrigger && (
				<InputGroupButton
					className={cn(
						"group-has-data-[slot=combobox-clear]/input-group:hidden",
						"data-pressed:bg-transparent"
					)}
					data-slot="input-group-button"
					disabled={disabled}
					render={<ComboboxTrigger />}
					size="icon-xs"
					variant="ghost"
				/>
			)}
			{showClear && <ComboboxClear disabled={disabled} />}
		</InputGroupAddon>
		{children}
	</InputGroup>
);

export const ComboboxContent = ({
	className,
	side = "bottom",
	sideOffset = 6,
	align = "start",
	alignOffset = 0,
	anchor,
	...props
}: ComboboxPrimitive.Popup.Props &
	Pick<
		ComboboxPrimitive.Positioner.Props,
		"side" | "align" | "sideOffset" | "alignOffset" | "anchor"
	>) => (
	<ComboboxPrimitive.Portal>
		<ComboboxPrimitive.Positioner
			align={align}
			alignOffset={alignOffset}
			anchor={anchor}
			className="isolate z-50"
			side={side}
			sideOffset={sideOffset}
		>
			<ComboboxPrimitive.Popup
				className={cn(
					"group/combobox-content relative overflow-hidden",
					"max-h-(--available-height) w-(--anchor-width)",
					"min-w-[calc(var(--anchor-width)+(--spacing(7)))]",
					"max-w-(--available-width) origin-(--transform-origin)",
					"rounded-2xl bg-popover/70 text-popover-foreground",
					"ring-1 ring-foreground/5",
					"animate-none! duration-100",
					"data-[side=bottom]:slide-in-from-top-2",
					"data-[side=inline-end]:slide-in-from-left-2",
					"data-[side=inline-start]:slide-in-from-right-2",
					"data-[side=left]:slide-in-from-right-2",
					"data-[side=right]:slide-in-from-left-2",
					"data-[side=top]:slide-in-from-bottom-2",
					"data-open:fade-in-0 data-open:zoom-in-95",
					"data-closed:fade-out-0 data-closed:zoom-out-95",
					"data-[chips=true]:min-w-(--anchor-width)",
					"data-closed:animate-out data-open:animate-in",
					"before:pointer-events-none before:absolute before:inset-0",
					"before:-z-1 before:rounded-[inherit]",
					"before:backdrop-blur-2xl before:backdrop-saturate-150",
					"**:data-[slot$=-item]:data-highlighted:bg-foreground/10",
					"*:data-[slot=input-group]:m-1 *:data-[slot=input-group]:mb-0",
					"*:data-[slot=input-group]:h-9",
					"*:data-[slot=input-group]:border-none",
					"**:data-[slot$=-separator]:bg-foreground/5",
					"*:data-[slot=input-group]:bg-input/30",
					"**:data-[variant=destructive]:**:text-accent-foreground!",
					"**:data-[variant=destructive]:text-accent-foreground!",
					"*:data-[slot=input-group]:shadow-none",
					"**:data-[slot$=-trigger]:aria-expanded:bg-foreground/10!",
					"**:data-[slot$=-item]:focus:bg-foreground/10",
					"**:data-[slot$=-trigger]:focus:bg-foreground/10",
					"**:data-[variant=destructive]:focus:bg-foreground/10!",
					className
				)}
				data-chips={!!anchor}
				data-slot="combobox-content"
				{...props}
			/>
		</ComboboxPrimitive.Positioner>
	</ComboboxPrimitive.Portal>
);

export const ComboboxList = ({
	className,
	...props
}: ComboboxPrimitive.List.Props) => (
	<ComboboxPrimitive.List
		className={cn(
			"no-scrollbar overflow-y-auto overscroll-contain",
			"max-h-[min(calc(--spacing(72)-(--spacing(9))),calc(var(--available-height)-(--spacing(9))))]",
			"scroll-py-1 p-1",
			"data-empty:p-0",
			className
		)}
		data-slot="combobox-list"
		{...props}
	/>
);

export const ComboboxItem = ({
	className,
	children,
	...props
}: ComboboxPrimitive.Item.Props) => (
	<ComboboxPrimitive.Item
		className={cn(
			"relative flex w-full cursor-default select-none items-center",
			"gap-2.5 rounded-xl py-2 pr-8 pl-3",
			"text-sm outline-hidden",
			"data-disabled:pointer-events-none data-disabled:opacity-50",
			"data-highlighted:bg-accent data-highlighted:text-accent-foreground",
			"not-data-[variant=destructive]:data-highlighted:**:text-accent-foreground",
			"[&_svg:not([class*='size-'])]:size-4",
			"[&_svg]:pointer-events-none [&_svg]:shrink-0",
			className
		)}
		data-slot="combobox-item"
		{...props}
	>
		{children}
		<ComboboxPrimitive.ItemIndicator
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
		</ComboboxPrimitive.ItemIndicator>
	</ComboboxPrimitive.Item>
);

export const ComboboxGroup = ({
	className,
	...props
}: ComboboxPrimitive.Group.Props) => (
	<ComboboxPrimitive.Group
		className={cn(className)}
		data-slot="combobox-group"
		{...props}
	/>
);

export const ComboboxLabel = ({
	className,
	...props
}: ComboboxPrimitive.GroupLabel.Props) => (
	<ComboboxPrimitive.GroupLabel
		className={cn("px-3.5 py-2.5 text-muted-foreground text-xs", className)}
		data-slot="combobox-label"
		{...props}
	/>
);

export const ComboboxCollection = ({
	...props
}: ComboboxPrimitive.Collection.Props) => (
	<ComboboxPrimitive.Collection data-slot="combobox-collection" {...props} />
);

export const ComboboxEmpty = ({
	className,
	...props
}: ComboboxPrimitive.Empty.Props) => (
	<ComboboxPrimitive.Empty
		className={cn(
			"hidden w-full justify-center py-2 text-center",
			"text-muted-foreground text-sm",
			"group-data-empty/combobox-content:flex",
			className
		)}
		data-slot="combobox-empty"
		{...props}
	/>
);

export const ComboboxSeparator = ({
	className,
	...props
}: ComboboxPrimitive.Separator.Props) => (
	<ComboboxPrimitive.Separator
		className={cn("-mx-1 my-1 h-px bg-border/50", className)}
		data-slot="combobox-separator"
		{...props}
	/>
);

export const ComboboxChips = ({
	className,
	...props
}: React.ComponentPropsWithRef<typeof ComboboxPrimitive.Chips> &
	ComboboxPrimitive.Chips.Props) => (
	<ComboboxPrimitive.Chips
		className={cn(
			"flex min-h-9 flex-wrap items-center gap-1.5",
			"rounded-4xl border border-input px-2.5 py-1.5",
			"bg-input/30 bg-clip-padding text-sm",
			"transition-colors",
			"focus-within:border-ring focus-within:ring-[3px]",
			"focus-within:ring-ring/50",
			"has-aria-invalid:border-destructive has-aria-invalid:ring-[3px]",
			"has-data-[slot=combobox-chip]:px-1.5",
			"has-aria-invalid:ring-destructive/20",
			"dark:has-aria-invalid:border-destructive/50",
			"dark:has-aria-invalid:ring-destructive/40",
			className
		)}
		data-slot="combobox-chips"
		{...props}
	/>
);

export const ComboboxChip = ({
	className,
	children,
	showRemove = true,
	...props
}: ComboboxPrimitive.Chip.Props & {
	showRemove?: boolean;
}) => (
	<ComboboxPrimitive.Chip
		className={cn(
			"flex h-[calc(--spacing(5.5))] w-fit items-center justify-center",
			"gap-1 whitespace-nowrap rounded-4xl px-2",
			"bg-muted-foreground/10 font-medium text-foreground text-xs",
			"has-disabled:pointer-events-none has-disabled:cursor-not-allowed",
			"has-disabled:opacity-50",
			"has-data-[slot=combobox-chip-remove]:pr-0",
			className
		)}
		data-slot="combobox-chip"
		{...props}
	>
		{children}
		{showRemove && (
			<ComboboxPrimitive.ChipRemove
				className="-ml-1 opacity-50 hover:opacity-100"
				data-slot="combobox-chip-remove"
				render={<Button size="icon-xs" variant="ghost" />}
			>
				<XIcon className="pointer-events-none" />
			</ComboboxPrimitive.ChipRemove>
		)}
	</ComboboxPrimitive.Chip>
);

export const ComboboxChipsInput = ({
	className,
	...props
}: ComboboxPrimitive.Input.Props) => (
	<ComboboxPrimitive.Input
		className={cn("min-w-16 flex-1 outline-none", className)}
		data-slot="combobox-chip-input"
		{...props}
	/>
);

export const useComboboxAnchor = () => useRef<HTMLDivElement | null>(null);
