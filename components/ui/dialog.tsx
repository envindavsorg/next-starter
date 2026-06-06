"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { XIcon } from "@phosphor-icons/react";
import React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Dialog = ({ ...props }: DialogPrimitive.Root.Props) => (
	<DialogPrimitive.Root data-slot="dialog" {...props} />
);

export const DialogTrigger = ({ ...props }: DialogPrimitive.Trigger.Props) => (
	<DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
);

export const DialogPortal = ({ ...props }: DialogPrimitive.Portal.Props) => (
	<DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
);

export const DialogClose = ({ ...props }: DialogPrimitive.Close.Props) => (
	<DialogPrimitive.Close data-slot="dialog-close" {...props} />
);

export const DialogOverlay = ({
	className,
	...props
}: DialogPrimitive.Backdrop.Props) => (
	<DialogPrimitive.Backdrop
		className={cn(
			"fixed inset-0 isolate z-50",
			"bg-black/80",
			"duration-100",
			"data-open:fade-in-0 data-closed:fade-out-0",
			"data-closed:animate-out data-open:animate-in",
			"supports-backdrop-filter:backdrop-blur-xs",
			className
		)}
		data-slot="dialog-overlay"
		{...props}
	/>
);

export const DialogContent = ({
	className,
	children,
	showCloseButton = true,
	...props
}: DialogPrimitive.Popup.Props & {
	showCloseButton?: boolean;
}) => (
	<DialogPortal>
		<DialogOverlay />
		<DialogPrimitive.Popup
			className={cn(
				"fixed top-1/2 left-1/2 z-50 grid",
				"w-full max-w-[calc(100%-2rem)] gap-6 p-6",
				"-translate-x-1/2 -translate-y-1/2",
				"text-sm",
				"bg-popover text-popover-foreground",
				"rounded-4xl outline-none ring-1 ring-foreground/5",
				"duration-100",
				"data-open:fade-in-0 data-open:zoom-in-95",
				"data-closed:fade-out-0 data-closed:zoom-out-95",
				"data-closed:animate-out data-open:animate-in",
				"sm:max-w-md",
				className
			)}
			data-slot="dialog-content"
			{...props}
		>
			{children}
			{showCloseButton && (
				<DialogPrimitive.Close
					data-slot="dialog-close"
					render={
						<Button
							className="absolute top-4 right-4"
							size="icon-sm"
							variant="ghost"
						/>
					}
				>
					<XIcon />
					<span className="sr-only">Close</span>
				</DialogPrimitive.Close>
			)}
		</DialogPrimitive.Popup>
	</DialogPortal>
);

export const DialogHeader = ({
	className,
	...props
}: React.ComponentProps<"div">) => (
	<div
		className={cn("flex flex-col gap-2", className)}
		data-slot="dialog-header"
		{...props}
	/>
);

export const DialogFooter = ({
	className,
	showCloseButton = false,
	children,
	...props
}: React.ComponentProps<"div"> & {
	showCloseButton?: boolean;
}) => (
	<div
		className={cn(
			"flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
			className
		)}
		data-slot="dialog-footer"
		{...props}
	>
		{children}
		{showCloseButton && (
			<DialogPrimitive.Close render={<Button variant="outline" />}>
				Close
			</DialogPrimitive.Close>
		)}
	</div>
);

export const DialogTitle = ({
	className,
	...props
}: DialogPrimitive.Title.Props) => (
	<DialogPrimitive.Title
		className={cn("font-heading font-medium text-base leading-none", className)}
		data-slot="dialog-title"
		{...props}
	/>
);

export const DialogDescription = ({
	className,
	...props
}: DialogPrimitive.Description.Props) => (
	<DialogPrimitive.Description
		className={cn(
			"text-muted-foreground text-sm",
			"*:[a]:underline *:[a]:underline-offset-3",
			"*:[a]:hover:text-foreground",
			className
		)}
		data-slot="dialog-description"
		{...props}
	/>
);
