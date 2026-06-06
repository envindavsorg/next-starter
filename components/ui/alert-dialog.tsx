"use client";

import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const AlertDialog = ({ ...props }: AlertDialogPrimitive.Root.Props) => (
	<AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />
);

export const AlertDialogTrigger = ({
	...props
}: AlertDialogPrimitive.Trigger.Props) => (
	<AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />
);

export const AlertDialogPortal = ({
	...props
}: AlertDialogPrimitive.Portal.Props) => (
	<AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />
);

export const AlertDialogOverlay = ({
	className,
	...props
}: AlertDialogPrimitive.Backdrop.Props) => (
	<AlertDialogPrimitive.Backdrop
		className={cn(
			"fixed inset-0 isolate z-50 duration-100",
			"bg-white/20 dark:bg-black/20 supports-backdrop-filter:backdrop-blur-xs",
			"data-open:fade-in-0 data-closed:fade-out-0",
			"data-closed:animate-out data-open:animate-in",
			className
		)}
		data-slot="alert-dialog-overlay"
		{...props}
	/>
);

export const AlertDialogContent = ({
	className,
	size = "default",
	...props
}: AlertDialogPrimitive.Popup.Props & {
	size?: "default" | "sm";
}) => (
	<AlertDialogPortal>
		<AlertDialogOverlay />
		<AlertDialogPrimitive.Popup
			className={cn(
				"group/alert-dialog-content z-50 grid w-full outline-none",
				"gap-6 p-6 duration-100",
				"ring-1 ring-border rounded-2xl bg-popover text-popover-foreground",
				"fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
				"data-[size=default]:max-w-xs data-[size=default]:sm:max-w-md",
				"data-[size=sm]:max-w-xs",
				"data-open:fade-in-0 data-open:zoom-in-95",
				"data-closed:fade-out-0 data-closed:zoom-out-95",
				"data-closed:animate-out data-open:animate-in",
				className
			)}
			data-size={size}
			data-slot="alert-dialog-content"
			{...props}
		/>
	</AlertDialogPortal>
);

export const AlertDialogHeader = ({
	className,
	...props
}: React.ComponentProps<"div">) => (
	<div
		className={cn(
			"grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center",
			"has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr]",
			"has-data-[slot=alert-dialog-media]:gap-x-6",
			"sm:group-data-[size=default]/alert-dialog-content:place-items-start",
			"sm:group-data-[size=default]/alert-dialog-content:text-left",
			"sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]",
			className
		)}
		data-slot="alert-dialog-header"
		{...props}
	/>
);

export const AlertDialogFooter = ({
	className,
	...props
}: React.ComponentProps<"div">) => (
	<div
		className={cn(
			"flex flex-col-reverse gap-3 sm:flex-row sm:justify-end",
			"group-data-[size=sm]/alert-dialog-content:grid",
			"group-data-[size=sm]/alert-dialog-content:grid-cols-2",
			className
		)}
		data-slot="alert-dialog-footer"
		{...props}
	/>
);

export const AlertDialogMedia = ({
	className,
	...props
}: React.ComponentProps<"div">) => (
	<div
		className={cn(
			"mb-2 inline-flex size-14 items-center justify-center rounded-full",
			"bg-muted/70 ring-1 ring-border",
			"sm:group-data-[size=default]/alert-dialog-content:row-span-2",
			"*:[svg:not([class*='size-'])]:size-7",
			className
		)}
		data-slot="alert-dialog-media"
		{...props}
	/>
);

export const AlertDialogTitle = ({
	className,
	...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Title>) => (
	<AlertDialogPrimitive.Title
		className={cn(
			"font-heading font-semibold sm:text-lg",
			"sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2",
			className
		)}
		data-slot="alert-dialog-title"
		{...props}
	/>
);

export const AlertDialogDescription = ({
	className,
	...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Description>) => (
	<AlertDialogPrimitive.Description
		className={cn(
			"text-balance text-muted-foreground text-sm md:text-pretty",
			"*:[a]:underline *:[a]:underline-offset-3",
			className
		)}
		data-slot="alert-dialog-description"
		{...props}
	/>
);

export const AlertDialogAction = ({
	className,
	...props
}: React.ComponentProps<typeof Button>) => (
	<Button
		className={cn(className)}
		data-slot="alert-dialog-action"
		{...props}
	/>
);

export const AlertDialogCancel = ({
	className,
	variant = "outline",
	size = "default",
	...props
}: AlertDialogPrimitive.Close.Props &
	Pick<React.ComponentProps<typeof Button>, "variant" | "size">) => (
	<AlertDialogPrimitive.Close
		className={cn(className)}
		data-slot="alert-dialog-cancel"
		render={<Button size={size} variant={variant} />}
		{...props}
	/>
);
