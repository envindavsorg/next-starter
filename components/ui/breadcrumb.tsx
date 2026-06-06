import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { CaretRightIcon, DotsThreeIcon } from "@phosphor-icons/react";
import React from "react";
import { cn } from "@/lib/utils";

export const Breadcrumb = ({
	className,
	...props
}: React.ComponentProps<"nav">) => (
	<nav
		aria-label="breadcrumb"
		className={cn(className)}
		data-slot="breadcrumb"
		{...props}
	/>
);

export const BreadcrumbList = ({
	className,
	...props
}: React.ComponentProps<"ol">) => (
	<ol
		className={cn(
			"wrap-break-word flex flex-wrap items-center gap-1.5",
			"text-muted-foreground text-sm sm:gap-2.5",
			className
		)}
		data-slot="breadcrumb-list"
		{...props}
	/>
);

export const BreadcrumbItem = ({
	className,
	...props
}: React.ComponentProps<"li">) => (
	<li
		className={cn("inline-flex items-center gap-1.5", className)}
		data-slot="breadcrumb-item"
		{...props}
	/>
);

export const BreadcrumbLink = ({
	className,
	render,
	...props
}: useRender.ComponentProps<"a">) =>
	useRender({
		defaultTagName: "a",
		props: mergeProps<"a">(
			{
				className: cn(
					"transition-colors",
					"hover:text-foreground hover:font-medium",
					"hover:underline underline-offset-2",
					className
				),
			},
			props
		),
		render,
		state: {
			slot: "breadcrumb-link",
		},
	});

export const BreadcrumbPage = ({
	className,
	...props
}: React.ComponentProps<"span">) => (
	<span
		aria-current="page"
		aria-disabled="true"
		className={cn("font-normal text-foreground", className)}
		data-slot="breadcrumb-page"
		role="link"
		{...props}
	/>
);

export const BreadcrumbSeparator = ({
	children,
	className,
	...props
}: React.ComponentProps<"li">) => (
	<li
		aria-hidden="true"
		className={cn("[&>svg]:size-3.5", className)}
		data-slot="breadcrumb-separator"
		role="presentation"
		{...props}
	>
		{children ?? <CaretRightIcon />}
	</li>
);

export const BreadcrumbEllipsis = ({
	className,
	...props
}: React.ComponentProps<"span">) => (
	<span
		aria-hidden="true"
		className={cn(
			"flex size-5 items-center justify-center [&>svg]:size-4",
			className
		)}
		data-slot="breadcrumb-ellipsis"
		role="presentation"
		{...props}
	>
		<DotsThreeIcon />
		<span className="sr-only">More</span>
	</span>
);
