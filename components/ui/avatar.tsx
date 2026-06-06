"use client";

import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import React from "react";
import { cn } from "@/lib/utils";

export const Avatar = ({
	className,
	size = "default",
	...props
}: AvatarPrimitive.Root.Props & {
	size?: "default" | "sm" | "lg";
}) => (
	<AvatarPrimitive.Root
		className={cn(
			"group/avatar relative flex shrink-0 select-none rounded-full",
			"size-10 data-[size=lg]:size-12 data-[size=sm]:size-8",
			"after:absolute",
			"after:inset-0",
			"after:rounded-full",
			"after:border",
			"after:border-border",
			"after:mix-blend-darken",
			"dark:after:mix-blend-lighten",
			className
		)}
		data-size={size}
		data-slot="avatar"
		{...props}
	/>
);

export const AvatarImage = ({
	className,
	...props
}: AvatarPrimitive.Image.Props) => (
	<AvatarPrimitive.Image
		className={cn(
			"aspect-square size-full rounded-full object-cover",
			className
		)}
		data-slot="avatar-image"
		{...props}
	/>
);

export const AvatarFallback = ({
	className,
	...props
}: AvatarPrimitive.Fallback.Props) => (
	<AvatarPrimitive.Fallback
		className={cn(
			"flex size-full items-center justify-center",
			"rounded-full bg-muted text-foreground font-semibold",
			"text-sm group-data-[size=sm]/avatar:text-xs group-data-[size=lg]/avatar:text-base",
			className
		)}
		data-slot="avatar-fallback"
		{...props}
	/>
);

export const AvatarBadge = ({
	className,
	...props
}: React.ComponentProps<"span">) => (
	<span
		className={cn(
			"absolute right-0 bottom-0 z-10",
			"inline-flex select-none items-center justify-center rounded-full",
			"bg-primary text-primary-foreground",
			"bg-blend-color ring-2 ring-background",
			"group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden",
			"group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&>svg]:size-2",
			"group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2",
			className
		)}
		data-slot="avatar-badge"
		{...props}
	/>
);

export const AvatarGroup = ({
	className,
	...props
}: React.ComponentProps<"div">) => (
	<div
		className={cn(
			"group/avatar-group flex -space-x-2",
			"*:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background",
			className
		)}
		data-slot="avatar-group"
		{...props}
	/>
);

export const AvatarGroupCount = ({
	className,
	...props
}: React.ComponentProps<"div">) => (
	<div
		className={cn(
			"relative flex shrink-0 items-center justify-center",
			"size-10 rounded-full bg-muted text-foreground text-sm font-semibold",
			"ring-2 ring-background [&>svg]:size-4",
			"group-has-data-[size=lg]/avatar-group:size-12",
			"group-has-data-[size=sm]/avatar-group:size-8",
			"group-has-data-[size=lg]/avatar-group:[&>svg]:size-5",
			"group-has-data-[size=sm]/avatar-group:[&>svg]:size-3",
			className
		)}
		data-slot="avatar-group-count"
		{...props}
	/>
);
