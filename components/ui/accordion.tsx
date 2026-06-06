import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { CaretDownIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

export const Accordion = ({
	className,
	...props
}: AccordionPrimitive.Root.Props) => (
	<AccordionPrimitive.Root
		className={cn(
			"flex w-full flex-col overflow-hidden rounded-2xl border",
			className
		)}
		data-slot="accordion"
		{...props}
	/>
);

export const AccordionItem = ({
	className,
	...props
}: AccordionPrimitive.Item.Props) => (
	<AccordionPrimitive.Item
		className={cn(
			"min-w-0 not-last:border-b",
			"data-open:bg-muted/50",
			className
		)}
		data-slot="accordion-item"
		{...props}
	/>
);

export const AccordionTrigger = ({
	className,
	children,
	...props
}: AccordionPrimitive.Trigger.Props) => (
	<AccordionPrimitive.Header className="flex">
		<AccordionPrimitive.Trigger
			className={cn(
				"group/accordion-trigger flex flex-1 items-start justify-between gap-6",
				"border border-transparent p-4 text-left font-medium text-sm",
				"outline-none hover:underline",
				"aria-disabled:pointer-events-none aria-disabled:opacity-50",
				"**:data-[slot=accordion-trigger-icon]:pointer-events-none",
				"**:data-[slot=accordion-trigger-icon]:ml-auto",
				"**:data-[slot=accordion-trigger-icon]:shrink-0",
				"**:data-[slot=accordion-trigger-icon]:size-4",
				"**:data-[slot=accordion-trigger-icon]:text-muted-foreground",
				className
			)}
			data-slot="accordion-trigger"
			{...props}
		>
			{children}
			<CaretDownIcon
				className={cn(
					"transition-transform duration-200 ease-out",
					"group-aria-expanded/accordion-trigger:rotate-180"
				)}
				data-slot="accordion-trigger-icon"
			/>
		</AccordionPrimitive.Trigger>
	</AccordionPrimitive.Header>
);

export const AccordionContent = ({
	className,
	children,
	...props
}: AccordionPrimitive.Panel.Props) => (
	<AccordionPrimitive.Panel
		className={cn(
			"h-(--accordion-panel-height) overflow-hidden text-sm",
			"transition-[height] duration-200 ease-out",
			"data-ending-style:h-0 data-starting-style:h-0",
			className
		)}
		data-slot="accordion-content"
		{...props}
	>
		<div
			className={cn(
				"px-4 pt-0 pb-4",
				"[&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground",
				"[&_p:not(:last-child)]:mb-4",
				className
			)}
		>
			{children}
		</div>
	</AccordionPrimitive.Panel>
);
