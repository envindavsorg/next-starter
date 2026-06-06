import React from "react";

import { cn } from "@/lib/utils";

export const Card = ({
	className,
	size = "default",
	...props
}: React.ComponentProps<"div"> & { size?: "default" | "sm" }) => (
	<div
		className={cn(
			"group/card flex flex-col overflow-hidden",
			"gap-6 py-6",
			"text-card-foreground text-sm",
			"bg-card",
			"rounded-2xl ring-1 ring-foreground/10",
			"has-[>img:first-child]:pt-0",
			"data-[size=sm]:gap-4 data-[size=sm]:py-4",
			"*:[img:first-child]:rounded-t-xl",
			"*:[img:last-child]:rounded-b-xl",
			className
		)}
		data-size={size}
		data-slot="card"
		{...props}
	/>
);

export const CardHeader = ({
	className,
	...props
}: React.ComponentProps<"div">) => (
	<div
		className={cn(
			"group/card-header @container/card-header grid auto-rows-min items-start",
			"gap-2 px-6",
			"rounded-t-xl",
			"has-data-[slot=card-action]:grid-cols-[1fr_auto]",
			"has-data-[slot=card-description]:grid-rows-[auto_auto]",
			"group-data-[size=sm]/card:px-4",
			"[.border-b]:pb-6",
			"group-data-[size=sm]/card:[.border-b]:pb-4",
			className
		)}
		data-slot="card-header"
		{...props}
	/>
);

export const CardTitle = ({
	className,
	...props
}: React.ComponentProps<"div">) => (
	<div
		className={cn("font-heading font-medium text-base", className)}
		data-slot="card-title"
		{...props}
	/>
);

export const CardDescription = ({
	className,
	...props
}: React.ComponentProps<"div">) => (
	<div
		className={cn("text-muted-foreground text-sm", className)}
		data-slot="card-description"
		{...props}
	/>
);

export const CardAction = ({
	className,
	...props
}: React.ComponentProps<"div">) => (
	<div
		className={cn(
			"col-start-2 row-span-2 row-start-1 self-start justify-self-end",
			className
		)}
		data-slot="card-action"
		{...props}
	/>
);

export const CardContent = ({
	className,
	...props
}: React.ComponentProps<"div">) => (
	<div
		className={cn("px-6 group-data-[size=sm]/card:px-4", className)}
		data-slot="card-content"
		{...props}
	/>
);

export const CardFooter = ({
	className,
	...props
}: React.ComponentProps<"div">) => (
	<div
		className={cn(
			"flex items-center",
			"px-6",
			"rounded-b-xl",
			"group-data-[size=sm]/card:px-4",
			"[.border-t]:pt-6",
			"group-data-[size=sm]/card:[.border-t]:pt-4",
			className
		)}
		data-slot="card-footer"
		{...props}
	/>
);
