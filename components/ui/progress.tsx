"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";

import { cn } from "@/lib/utils";

export const Progress = ({
	className,
	children,
	value,
	...props
}: ProgressPrimitive.Root.Props) => (
	<ProgressPrimitive.Root
		className={cn("flex flex-wrap gap-3", className)}
		data-slot="progress"
		value={value}
		{...props}
	>
		{children}
		<ProgressTrack>
			<ProgressIndicator />
		</ProgressTrack>
	</ProgressPrimitive.Root>
);

export const ProgressTrack = ({
	className,
	...props
}: ProgressPrimitive.Track.Props) => (
	<ProgressPrimitive.Track
		className={cn(
			"relative flex items-center overflow-x-hidden",
			"h-3 w-full",
			"rounded-4xl bg-muted",
			className
		)}
		data-slot="progress-track"
		{...props}
	/>
);

export const ProgressIndicator = ({
	className,
	...props
}: ProgressPrimitive.Indicator.Props) => (
	<ProgressPrimitive.Indicator
		className={cn("h-full bg-primary transition-all", className)}
		data-slot="progress-indicator"
		{...props}
	/>
);

export const ProgressLabel = ({
	className,
	...props
}: ProgressPrimitive.Label.Props) => (
	<ProgressPrimitive.Label
		className={cn("font-medium text-sm", className)}
		data-slot="progress-label"
		{...props}
	/>
);

export const ProgressValue = ({
	className,
	...props
}: ProgressPrimitive.Value.Props) => (
	<ProgressPrimitive.Value
		className={cn(
			"ml-auto text-muted-foreground text-sm tabular-nums",
			className
		)}
		data-slot="progress-value"
		{...props}
	/>
);
