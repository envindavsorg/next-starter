import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
	children: ReactNode;
	description: string;
	id: string;
	title: string;
}

export const Section = ({ id, title, description, children }: SectionProps) => (
	<section className="flex scroll-mt-6 flex-col gap-y-6" id={id}>
		<div className="flex flex-col gap-y-1">
			<h2 className="font-heading font-semibold text-xl tracking-tight">
				{title}
			</h2>
			<p className="text-muted-foreground text-sm">{description}</p>
		</div>
		<div
			className={cn(
				"grid grid-cols-1 gap-4",
				"md:grid-cols-2",
				"xl:grid-cols-3"
			)}
		>
			{children}
		</div>
	</section>
);

interface DemoProps {
	children: ReactNode;
	className?: string;
	title: string;
}

export const Demo = ({ title, className, children }: DemoProps) => (
	<div
		className={cn(
			"flex flex-col gap-y-4 overflow-hidden",
			"rounded-2xl bg-card p-5 ring-1 ring-foreground/10",
			className
		)}
	>
		<h3 className="font-medium text-muted-foreground text-xs uppercase tracking-wide">
			{title}
		</h3>
		<div className="flex flex-1 flex-wrap items-center gap-3">{children}</div>
	</div>
);
