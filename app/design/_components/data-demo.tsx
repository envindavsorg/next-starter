"use client";

import { FolderIcon, PlusIcon, UserIcon } from "@phosphor-icons/react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
	Avatar,
	AvatarFallback,
	AvatarGroup,
	AvatarGroupCount,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
} from "@/components/ui/carousel";
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
} from "@/components/ui/chart";
import {
	Empty,
	EmptyContent,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
} from "@/components/ui/empty";
import {
	Item,
	ItemContent,
	ItemDescription,
	ItemMedia,
	ItemTitle,
} from "@/components/ui/item";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Progress } from "@/components/ui/progress";
import {
	ResizableHandle,
	ResizablePanel,
	ResizablePanelGroup,
} from "@/components/ui/resizable";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { Demo } from "./section";

const chartConfig = {
	visitors: {
		label: "Visitors",
		color: "var(--primary)",
	},
} satisfies ChartConfig;

const chartData = [
	{ month: "Jan", visitors: 186 },
	{ month: "Feb", visitors: 305 },
	{ month: "Mar", visitors: 237 },
	{ month: "Apr", visitors: 273 },
	{ month: "May", visitors: 209 },
];

const invoices = [
	{ id: "INV-001", status: "Paid", total: "$250.00" },
	{ id: "INV-002", status: "Pending", total: "$150.00" },
	{ id: "INV-003", status: "Unpaid", total: "$350.00" },
];

export const DataDemo = () => (
	<>
		<Demo className="md:col-span-2 xl:col-span-1" title="Table">
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead>Invoice</TableHead>
						<TableHead>Status</TableHead>
						<TableHead className="text-right">Total</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{invoices.map((invoice) => (
						<TableRow key={invoice.id}>
							<TableCell className="font-medium">{invoice.id}</TableCell>
							<TableCell>{invoice.status}</TableCell>
							<TableCell className="text-right">{invoice.total}</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</Demo>

		<Demo title="Badge">
			<Badge>Default</Badge>
			<Badge variant="outline">Outline</Badge>
			<Badge variant="success">Success</Badge>
			<Badge variant="destructive">Destructive</Badge>
		</Demo>

		<Demo title="Avatar">
			<Avatar>
				<AvatarFallback>CN</AvatarFallback>
			</Avatar>
			<Avatar size="lg">
				<AvatarFallback>FC</AvatarFallback>
			</Avatar>
			<AvatarGroup>
				<Avatar>
					<AvatarFallback>A</AvatarFallback>
				</Avatar>
				<Avatar>
					<AvatarFallback>B</AvatarFallback>
				</Avatar>
				<AvatarGroupCount>+3</AvatarGroupCount>
			</AvatarGroup>
		</Demo>

		<Demo title="Chart">
			<ChartContainer className="h-48 w-full" config={chartConfig}>
				<BarChart data={chartData}>
					<CartesianGrid vertical={false} />
					<XAxis
						axisLine={false}
						dataKey="month"
						tickLine={false}
						tickMargin={8}
					/>
					<ChartTooltip content={<ChartTooltipContent />} />
					<Bar dataKey="visitors" fill="var(--color-visitors)" radius={6} />
				</BarChart>
			</ChartContainer>
		</Demo>

		<Demo title="Carousel">
			<Carousel className="w-full max-w-3xs">
				<CarouselContent>
					{[1, 2, 3].map((slide) => (
						<CarouselItem key={slide}>
							<div className="flex h-24 items-center justify-center rounded-xl bg-muted font-medium text-2xl">
								{slide}
							</div>
						</CarouselItem>
					))}
				</CarouselContent>
			</Carousel>
		</Demo>

		<Demo title="Empty">
			<Empty className="w-full border">
				<EmptyHeader>
					<EmptyMedia variant="icon">
						<FolderIcon />
					</EmptyMedia>
					<EmptyTitle>No projects</EmptyTitle>
					<EmptyDescription>Create one to get started.</EmptyDescription>
				</EmptyHeader>
				<EmptyContent>
					<Button size="sm">
						<PlusIcon />
						New project
					</Button>
				</EmptyContent>
			</Empty>
		</Demo>

		<Demo title="Item">
			<Item className="w-full" variant="outline">
				<ItemMedia variant="icon">
					<UserIcon />
				</ItemMedia>
				<ItemContent>
					<ItemTitle>Ada Lovelace</ItemTitle>
					<ItemDescription>Administrator</ItemDescription>
				</ItemContent>
			</Item>
		</Demo>

		<Demo title="Kbd">
			<KbdGroup>
				<Kbd>⌘</Kbd>
				<Kbd>K</Kbd>
			</KbdGroup>
			<Kbd>Esc</Kbd>
			<KbdGroup>
				<Kbd>Ctrl</Kbd>
				<span className="text-muted-foreground">+</span>
				<Kbd>D</Kbd>
			</KbdGroup>
		</Demo>

		<Demo title="Progress">
			<Progress className="w-full" value={66} />
			<Progress className="w-full" value={25} />
		</Demo>

		<Demo title="Skeleton">
			<div className="flex w-full items-center gap-3">
				<Skeleton className="size-10 rounded-full" />
				<div className="flex flex-1 flex-col gap-2">
					<Skeleton className="h-4 w-3/4" />
					<Skeleton className="h-4 w-1/2" />
				</div>
			</div>
		</Demo>

		<Demo title="Spinner">
			<Spinner />
			<Spinner className="size-6" />
			<Button disabled size="sm">
				<Spinner />
				Loading
			</Button>
		</Demo>

		<Demo title="Separator">
			<div className="w-full">
				<p className="text-muted-foreground text-sm">Above</p>
				<Separator className="my-3" />
				<div className="flex h-5 items-center gap-3 text-muted-foreground text-sm">
					<span>Blog</span>
					<Separator orientation="vertical" />
					<span>Docs</span>
					<Separator orientation="vertical" />
					<span>Source</span>
				</div>
			</div>
		</Demo>

		<Demo title="Scroll area">
			<ScrollArea className="h-32 w-full rounded-xl border p-3">
				<div className="flex flex-col gap-2 text-sm">
					{Array.from({ length: 12 }, (_, index) => index + 1).map((row) => (
						<div className="text-muted-foreground" key={row}>
							Scrollable row {row}
						</div>
					))}
				</div>
			</ScrollArea>
		</Demo>

		<Demo title="Aspect ratio">
			<AspectRatio
				className="w-full overflow-hidden rounded-xl bg-muted"
				ratio={16 / 9}
			>
				<div className="flex size-full items-center justify-center text-muted-foreground text-sm">
					16 / 9
				</div>
			</AspectRatio>
		</Demo>

		<Demo title="Resizable">
			<ResizablePanelGroup
				className="h-32 w-full rounded-xl border"
				orientation="horizontal"
			>
				<ResizablePanel defaultSize={50}>
					<div className="flex size-full items-center justify-center text-sm">
						One
					</div>
				</ResizablePanel>
				<ResizableHandle withHandle />
				<ResizablePanel defaultSize={50}>
					<div className="flex size-full items-center justify-center text-sm">
						Two
					</div>
				</ResizablePanel>
			</ResizablePanelGroup>
		</Demo>
	</>
);
