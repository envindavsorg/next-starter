"use client";

import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { Menubar as MenubarPrimitive } from "@base-ui/react/menubar";
import { CheckIcon } from "@phosphor-icons/react";
import React from "react";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuPortal,
	DropdownMenuRadioGroup,
	DropdownMenuSeparator,
	DropdownMenuShortcut,
	DropdownMenuSub,
	DropdownMenuSubContent,
	DropdownMenuSubTrigger,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export const Menubar = ({ className, ...props }: MenubarPrimitive.Props) => (
	<MenubarPrimitive
		className={cn("flex h-9 items-center rounded-4xl border p-1", className)}
		data-slot="menubar"
		{...props}
	/>
);

export const MenubarMenu = ({
	...props
}: React.ComponentProps<typeof DropdownMenu>) => (
	<DropdownMenu data-slot="menubar-menu" {...props} />
);

export const MenubarGroup = ({
	...props
}: React.ComponentProps<typeof DropdownMenuGroup>) => (
	<DropdownMenuGroup data-slot="menubar-group" {...props} />
);

export const MenubarPortal = ({
	...props
}: React.ComponentProps<typeof DropdownMenuPortal>) => (
	<DropdownMenuPortal data-slot="menubar-portal" {...props} />
);

export const MenubarTrigger = ({
	className,
	...props
}: React.ComponentProps<typeof DropdownMenuTrigger>) => (
	<DropdownMenuTrigger
		className={cn(
			"flex select-none items-center rounded-xl px-2 py-0.75",
			"font-medium text-sm outline-hidden",
			"hover:bg-muted",
			"aria-expanded:bg-muted",
			className
		)}
		data-slot="menubar-trigger"
		{...props}
	/>
);

export const MenubarContent = ({
	className,
	align = "start",
	alignOffset = -4,
	sideOffset = 8,
	...props
}: React.ComponentProps<typeof DropdownMenuContent>) => (
	<DropdownMenuContent
		align={align}
		alignOffset={alignOffset}
		className={cn(
			"relative min-w-48 p-1",
			"text-popover-foreground",
			"bg-popover/70 ring-1 ring-foreground/5",
			"animate-none! rounded-2xl duration-100",
			"data-[side=bottom]:slide-in-from-top-2",
			"data-[side=inline-end]:slide-in-from-left-2",
			"data-[side=inline-start]:slide-in-from-right-2",
			"data-[side=left]:slide-in-from-right-2",
			"data-[side=right]:slide-in-from-left-2",
			"data-[side=top]:slide-in-from-bottom-2",
			"data-open:fade-in-0 data-open:zoom-in-95 data-open:animate-in",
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
		data-slot="menubar-content"
		sideOffset={sideOffset}
		{...props}
	/>
);

export const MenubarItem = ({
	className,
	inset,
	variant = "default",
	...props
}: React.ComponentProps<typeof DropdownMenuItem>) => (
	<DropdownMenuItem
		className={cn(
			"group/menubar-item gap-2.5 rounded-xl px-3 py-2 text-sm",
			"focus:bg-accent focus:text-accent-foreground",
			"not-data-[variant=destructive]:focus:**:text-accent-foreground",
			"data-inset:pl-9.5",
			"data-[variant=destructive]:text-destructive",
			"data-disabled:opacity-50",
			"data-[variant=destructive]:focus:bg-destructive/10",
			"data-[variant=destructive]:focus:text-destructive",
			"dark:data-[variant=destructive]:focus:bg-destructive/20",
			"[&_svg:not([class*='size-'])]:size-4",
			"data-[variant=destructive]:*:[svg]:text-destructive!",
			className
		)}
		data-inset={inset}
		data-slot="menubar-item"
		data-variant={variant}
		{...props}
	/>
);

export const MenubarCheckboxItem = ({
	className,
	children,
	checked,
	inset,
	...props
}: MenuPrimitive.CheckboxItem.Props & {
	inset?: boolean;
}) => (
	<MenuPrimitive.CheckboxItem
		checked={checked}
		className={cn(
			"relative flex cursor-default select-none items-center gap-2.5",
			"rounded-xl py-2 pr-3 pl-9.5 text-sm outline-hidden",
			"focus:bg-accent focus:text-accent-foreground",
			"focus:**:text-accent-foreground",
			"data-disabled:pointer-events-none data-disabled:opacity-50",
			"data-inset:pl-9.5",
			"[&_svg]:pointer-events-none [&_svg]:shrink-0",
			className
		)}
		data-inset={inset}
		data-slot="menubar-checkbox-item"
		{...props}
	>
		<span
			className={cn(
				"pointer-events-none absolute left-3 flex size-4",
				"items-center justify-center",
				"[&_svg:not([class*='size-'])]:size-4"
			)}
		>
			<MenuPrimitive.CheckboxItemIndicator>
				<CheckIcon />
			</MenuPrimitive.CheckboxItemIndicator>
		</span>
		{children}
	</MenuPrimitive.CheckboxItem>
);

export const MenubarRadioGroup = ({
	...props
}: React.ComponentProps<typeof DropdownMenuRadioGroup>) => (
	<DropdownMenuRadioGroup data-slot="menubar-radio-group" {...props} />
);

export const MenubarRadioItem = ({
	className,
	children,
	inset,
	...props
}: MenuPrimitive.RadioItem.Props & {
	inset?: boolean;
}) => (
	<MenuPrimitive.RadioItem
		className={cn(
			"relative flex cursor-default select-none items-center gap-2.5",
			"rounded-xl py-2 pr-3 pl-9.5 text-sm outline-hidden",
			"focus:bg-accent focus:text-accent-foreground",
			"focus:**:text-accent-foreground",
			"data-disabled:pointer-events-none data-disabled:opacity-50",
			"data-inset:pl-9.5",
			"[&_svg:not([class*='size-'])]:size-4",
			"[&_svg]:pointer-events-none [&_svg]:shrink-0",
			className
		)}
		data-inset={inset}
		data-slot="menubar-radio-item"
		{...props}
	>
		<span
			className={cn(
				"pointer-events-none absolute left-3 flex size-4",
				"items-center justify-center",
				"[&_svg:not([class*='size-'])]:size-4"
			)}
		>
			<MenuPrimitive.RadioItemIndicator>
				<CheckIcon />
			</MenuPrimitive.RadioItemIndicator>
		</span>
		{children}
	</MenuPrimitive.RadioItem>
);

export const MenubarLabel = ({
	className,
	inset,
	...props
}: React.ComponentProps<typeof DropdownMenuLabel> & {
	inset?: boolean;
}) => (
	<DropdownMenuLabel
		className={cn(
			"px-3.5 py-2.5 text-muted-foreground text-xs data-inset:pl-9.5",
			className
		)}
		data-inset={inset}
		data-slot="menubar-label"
		{...props}
	/>
);

export const MenubarSeparator = ({
	className,
	...props
}: React.ComponentProps<typeof DropdownMenuSeparator>) => (
	<DropdownMenuSeparator
		className={cn("-mx-1 my-1 h-px bg-border/50", className)}
		data-slot="menubar-separator"
		{...props}
	/>
);

export const MenubarShortcut = ({
	className,
	...props
}: React.ComponentProps<typeof DropdownMenuShortcut>) => (
	<DropdownMenuShortcut
		className={cn(
			"ml-auto text-muted-foreground text-xs tracking-widest",
			"group-focus/menubar-item:text-accent-foreground",
			className
		)}
		data-slot="menubar-shortcut"
		{...props}
	/>
);

export const MenubarSub = ({
	...props
}: React.ComponentProps<typeof DropdownMenuSub>) => (
	<DropdownMenuSub data-slot="menubar-sub" {...props} />
);

export const MenubarSubTrigger = ({
	className,
	inset,
	...props
}: React.ComponentProps<typeof DropdownMenuSubTrigger> & {
	inset?: boolean;
}) => (
	<DropdownMenuSubTrigger
		className={cn(
			"gap-2 rounded-xl px-3 py-2 text-sm",
			"focus:bg-accent focus:text-accent-foreground",
			"data-open:bg-accent data-open:text-accent-foreground",
			"data-inset:pl-9.5",
			"[&_svg:not([class*='size-'])]:size-4",
			className
		)}
		data-inset={inset}
		data-slot="menubar-sub-trigger"
		{...props}
	/>
);

export const MenubarSubContent = ({
	className,
	...props
}: React.ComponentProps<typeof DropdownMenuSubContent>) => (
	<DropdownMenuSubContent
		className={cn(
			"relative min-w-32 p-1",
			"text-popover-foreground",
			"bg-popover/70 ring-1 ring-foreground/5",
			"animate-none! rounded-2xl duration-100",
			"data-[side=bottom]:slide-in-from-top-2",
			"data-[side=left]:slide-in-from-right-2",
			"data-[side=right]:slide-in-from-left-2",
			"data-[side=top]:slide-in-from-bottom-2",
			"data-open:fade-in-0 data-open:zoom-in-95 data-open:animate-in",
			"data-closed:fade-out-0 data-closed:zoom-out-95",
			"data-closed:animate-out",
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
		data-slot="menubar-sub-content"
		{...props}
	/>
);
