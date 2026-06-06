import { SpinnerIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

export const Spinner = ({
	className,
	...props
}: React.ComponentProps<"svg">) => (
	<SpinnerIcon
		aria-label="Loading"
		className={cn("size-4 animate-spin", className)}
		role="status"
		{...props}
	/>
);
