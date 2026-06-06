"use client";

import { CheckIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";
import { Command as CommandPrimitive } from "cmdk";
import React from "react";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";
import { cn } from "@/lib/utils";

export const Command = ({
	className,
	...props
}: React.ComponentProps<typeof CommandPrimitive>) => (
	<CommandPrimitive
		className={cn(
			"flex size-full flex-col overflow-hidden",
			"p-1",
			"text-popover-foreground",
			"rounded-4xl bg-popover",
			className
		)}
		data-slot="command"
		{...props}
	/>
);

export const CommandDialog = ({
	title = "Command Palette",
	description = "Search for a command to run...",
	children,
	className,
	showCloseButton = false,
	...props
}: Omit<React.ComponentProps<typeof Dialog>, "children"> & {
	title?: string;
	description?: string;
	className?: string;
	showCloseButton?: boolean;
	children: React.ReactNode;
}) => (
	<Dialog {...props}>
		<DialogHeader className="sr-only">
			<DialogTitle>{title}</DialogTitle>
			<DialogDescription>{description}</DialogDescription>
		</DialogHeader>
		<DialogContent
			className={cn(
				"top-1/3 translate-y-0 overflow-hidden rounded-4xl! p-0",
				className
			)}
			showCloseButton={showCloseButton}
		>
			{children}
		</DialogContent>
	</Dialog>
);

export const CommandInput = ({
	className,
	...props
}: React.ComponentProps<typeof CommandPrimitive.Input>) => (
	<div className="p-1 pb-0" data-slot="command-input-wrapper">
		<InputGroup className="h-9 bg-input/30">
			<CommandPrimitive.Input
				className={cn(
					"w-full",
					"text-sm",
					"outline-hidden",
					"disabled:cursor-not-allowed disabled:opacity-50",
					className
				)}
				data-slot="command-input"
				{...props}
			/>
			<InputGroupAddon>
				<MagnifyingGlassIcon className="size-4 shrink-0 opacity-50" />
			</InputGroupAddon>
		</InputGroup>
	</div>
);

export const CommandList = ({
	className,
	...props
}: React.ComponentProps<typeof CommandPrimitive.List>) => (
	<CommandPrimitive.List
		className={cn(
			"no-scrollbar overflow-y-auto overflow-x-hidden",
			"max-h-72 scroll-py-1",
			"outline-none",
			className
		)}
		data-slot="command-list"
		{...props}
	/>
);

export const CommandEmpty = ({
	className,
	...props
}: React.ComponentProps<typeof CommandPrimitive.Empty>) => (
	<CommandPrimitive.Empty
		className={cn("py-6 text-center text-sm", className)}
		data-slot="command-empty"
		{...props}
	/>
);

export const CommandGroup = ({
	className,
	...props
}: React.ComponentProps<typeof CommandPrimitive.Group>) => (
	<CommandPrimitive.Group
		className={cn(
			"overflow-hidden",
			"p-1",
			"text-foreground",
			"**:[[cmdk-group-heading]]:px-3 **:[[cmdk-group-heading]]:py-2",
			"**:[[cmdk-group-heading]]:font-medium",
			"**:[[cmdk-group-heading]]:text-muted-foreground",
			"**:[[cmdk-group-heading]]:text-xs",
			className
		)}
		data-slot="command-group"
		{...props}
	/>
);

export const CommandSeparator = ({
	className,
	...props
}: React.ComponentProps<typeof CommandPrimitive.Separator>) => (
	<CommandPrimitive.Separator
		className={cn("my-1 h-px bg-border/50", className)}
		data-slot="command-separator"
		{...props}
	/>
);

export const CommandItem = ({
	className,
	children,
	...props
}: React.ComponentProps<typeof CommandPrimitive.Item>) => (
	<CommandPrimitive.Item
		className={cn(
			"group/command-item relative flex cursor-default select-none",
			"items-center gap-2",
			"in-data-[slot=dialog-content]:rounded-2xl rounded-lg px-3 py-2",
			"text-sm",
			"outline-hidden",
			"data-[disabled=true]:pointer-events-none",
			"data-selected:bg-muted data-selected:text-foreground",
			"data-[disabled=true]:opacity-50",
			"[&_svg:not([class*='size-'])]:size-4",
			"[&_svg]:pointer-events-none [&_svg]:shrink-0",
			"data-selected:*:[svg]:text-foreground",
			className
		)}
		data-slot="command-item"
		{...props}
	>
		{children}
		<CheckIcon
			className={cn(
				"ml-auto opacity-0",
				"group-has-data-[slot=command-shortcut]/command-item:hidden",
				"group-data-[checked=true]/command-item:opacity-100"
			)}
		/>
	</CommandPrimitive.Item>
);

export const CommandShortcut = ({
	className,
	...props
}: React.ComponentProps<"span">) => (
	<span
		className={cn(
			"ml-auto",
			"text-muted-foreground text-xs tracking-widest",
			"group-data-selected/command-item:text-foreground",
			className
		)}
		data-slot="command-shortcut"
		{...props}
	/>
);
