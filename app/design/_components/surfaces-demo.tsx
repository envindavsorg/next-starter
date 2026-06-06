"use client";

import {
	CaretDownIcon,
	InfoIcon,
	TrashIcon,
	WarningIcon,
} from "@phosphor-icons/react";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import {
	Drawer,
	DrawerClose,
	DrawerContent,
	DrawerDescription,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from "@/components/ui/drawer";
import {
	HoverCard,
	HoverCardContent,
	HoverCardTrigger,
} from "@/components/ui/hover-card";
import {
	Popover,
	PopoverContent,
	PopoverDescription,
	PopoverHeader,
	PopoverTitle,
	PopoverTrigger,
} from "@/components/ui/popover";
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetFooter,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import { Demo } from "./section";

export const SurfacesDemo = () => (
	<>
		<Demo title="Card">
			<Card className="w-full">
				<CardHeader>
					<CardTitle>Monthly plan</CardTitle>
					<CardDescription>Billed every 30 days.</CardDescription>
				</CardHeader>
				<CardContent className="text-muted-foreground">
					Includes unlimited projects and priority support.
				</CardContent>
				<CardFooter className="border-t">
					<Button size="sm">Upgrade</Button>
				</CardFooter>
			</Card>
		</Demo>

		<Demo title="Alert">
			<Alert>
				<InfoIcon />
				<AlertTitle>Heads up</AlertTitle>
				<AlertDescription>
					This is a default informational alert.
				</AlertDescription>
			</Alert>
			<Alert variant="destructive">
				<WarningIcon />
				<AlertTitle>Something went wrong</AlertTitle>
				<AlertDescription>Your changes were not saved.</AlertDescription>
			</Alert>
		</Demo>

		<Demo title="Dialog + Alert dialog">
			<Dialog>
				<DialogTrigger render={<Button variant="outline" />}>
					Open dialog
				</DialogTrigger>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Edit profile</DialogTitle>
						<DialogDescription>
							Make changes to your profile here.
						</DialogDescription>
					</DialogHeader>
					<DialogFooter>
						<DialogClose render={<Button variant="outline" />}>
							Cancel
						</DialogClose>
						<DialogClose render={<Button />}>Save</DialogClose>
					</DialogFooter>
				</DialogContent>
			</Dialog>

			<AlertDialog>
				<AlertDialogTrigger render={<Button variant="destructive" />}>
					<TrashIcon />
					Delete
				</AlertDialogTrigger>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
						<AlertDialogDescription>
							This action cannot be undone.
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel>Cancel</AlertDialogCancel>
						<AlertDialogAction variant="destructive">Delete</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		</Demo>

		<Demo title="Sheet + Drawer">
			<Sheet>
				<SheetTrigger render={<Button variant="outline" />}>
					Open sheet
				</SheetTrigger>
				<SheetContent>
					<SheetHeader>
						<SheetTitle>Filters</SheetTitle>
						<SheetDescription>Refine the results shown.</SheetDescription>
					</SheetHeader>
					<SheetFooter>
						<SheetClose render={<Button />}>Apply</SheetClose>
					</SheetFooter>
				</SheetContent>
			</Sheet>

			<Drawer>
				<DrawerTrigger asChild>
					<Button variant="outline">Open drawer</Button>
				</DrawerTrigger>
				<DrawerContent>
					<DrawerHeader>
						<DrawerTitle>Confirm action</DrawerTitle>
						<DrawerDescription>
							This drawer slides up from the bottom.
						</DrawerDescription>
					</DrawerHeader>
					<DrawerFooter>
						<Button>Submit</Button>
						<DrawerClose asChild>
							<Button variant="outline">Cancel</Button>
						</DrawerClose>
					</DrawerFooter>
				</DrawerContent>
			</Drawer>
		</Demo>

		<Demo title="Popover + Hover card + Tooltip">
			<Popover>
				<PopoverTrigger render={<Button variant="outline" />}>
					Popover
				</PopoverTrigger>
				<PopoverContent>
					<PopoverHeader>
						<PopoverTitle>Dimensions</PopoverTitle>
						<PopoverDescription>Set the layout dimensions.</PopoverDescription>
					</PopoverHeader>
				</PopoverContent>
			</Popover>

			<HoverCard>
				<HoverCardTrigger render={<Button variant="link" />}>
					@nextstarter
				</HoverCardTrigger>
				<HoverCardContent>
					<p className="font-medium">Next Starter</p>
					<p className="text-muted-foreground">A Next.js starter template.</p>
				</HoverCardContent>
			</HoverCard>

			<Tooltip>
				<TooltipTrigger render={<Button variant="outline" />}>
					Hover me
				</TooltipTrigger>
				<TooltipContent>Helpful tooltip</TooltipContent>
			</Tooltip>
		</Demo>

		<Demo title="Collapsible">
			<Collapsible className="flex w-full flex-col gap-2">
				<CollapsibleTrigger
					render={
						<Button className="w-full justify-between" variant="outline" />
					}
				>
					Toggle details
					<CaretDownIcon />
				</CollapsibleTrigger>
				<CollapsibleContent className="rounded-xl bg-muted/50 p-3 text-muted-foreground">
					Hidden content revealed on toggle.
				</CollapsibleContent>
			</Collapsible>
		</Demo>

		<Demo className="md:col-span-2 xl:col-span-1" title="Accordion">
			<Accordion className="w-full" defaultValue={["item-1"]}>
				<AccordionItem value="item-1">
					<AccordionTrigger>Is it accessible?</AccordionTrigger>
					<AccordionContent>
						Yes. It follows the WAI-ARIA design pattern.
					</AccordionContent>
				</AccordionItem>
				<AccordionItem value="item-2">
					<AccordionTrigger>Is it themed?</AccordionTrigger>
					<AccordionContent>
						Yes. It uses semantic tokens and reacts to dark mode.
					</AccordionContent>
				</AccordionItem>
			</Accordion>
		</Demo>
	</>
);
