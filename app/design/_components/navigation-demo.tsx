"use client";

import {
	CopyIcon,
	GearIcon,
	HouseIcon,
	ScissorsIcon,
	UserIcon,
} from "@phosphor-icons/react";
import { useState } from "react";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
	CommandSeparator,
} from "@/components/ui/command";
import {
	ContextMenu,
	ContextMenuContent,
	ContextMenuItem,
	ContextMenuSeparator,
	ContextMenuTrigger,
} from "@/components/ui/context-menu";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
	Menubar,
	MenubarContent,
	MenubarItem,
	MenubarMenu,
	MenubarSeparator,
	MenubarTrigger,
} from "@/components/ui/menubar";
import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
} from "@/components/ui/pagination";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Demo } from "./section";

export const NavigationDemo = () => {
	const [page, setPage] = useState(2);

	return (
		<>
			<Demo title="Navigation menu">
				<NavigationMenu>
					<NavigationMenuList>
						<NavigationMenuItem>
							<NavigationMenuTrigger>Products</NavigationMenuTrigger>
							<NavigationMenuContent>
								<div className="flex w-48 flex-col">
									<NavigationMenuLink>Analytics</NavigationMenuLink>
									<NavigationMenuLink>Automation</NavigationMenuLink>
								</div>
							</NavigationMenuContent>
						</NavigationMenuItem>
					</NavigationMenuList>
				</NavigationMenu>
			</Demo>

			<Demo title="Menubar">
				<Menubar>
					<MenubarMenu>
						<MenubarTrigger>File</MenubarTrigger>
						<MenubarContent>
							<MenubarItem>New tab</MenubarItem>
							<MenubarItem>New window</MenubarItem>
							<MenubarSeparator />
							<MenubarItem>Share</MenubarItem>
						</MenubarContent>
					</MenubarMenu>
					<MenubarMenu>
						<MenubarTrigger>Edit</MenubarTrigger>
						<MenubarContent>
							<MenubarItem>Undo</MenubarItem>
							<MenubarItem>Redo</MenubarItem>
						</MenubarContent>
					</MenubarMenu>
				</Menubar>
			</Demo>

			<Demo title="Dropdown menu">
				<DropdownMenu>
					<DropdownMenuTrigger render={<Button variant="outline" />}>
						Open menu
					</DropdownMenuTrigger>
					<DropdownMenuContent>
						<DropdownMenuGroup>
							<DropdownMenuLabel>My account</DropdownMenuLabel>
							<DropdownMenuSeparator />
							<DropdownMenuItem>
								<UserIcon />
								Profile
							</DropdownMenuItem>
							<DropdownMenuItem>
								<GearIcon />
								Settings
							</DropdownMenuItem>
						</DropdownMenuGroup>
						<DropdownMenuSeparator />
						<DropdownMenuItem variant="destructive">Log out</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</Demo>

			<Demo title="Context menu">
				<ContextMenu>
					<ContextMenuTrigger className="flex h-20 w-full items-center justify-center rounded-xl border border-dashed text-muted-foreground text-sm">
						Right-click here
					</ContextMenuTrigger>
					<ContextMenuContent>
						<ContextMenuItem>
							<CopyIcon />
							Copy
						</ContextMenuItem>
						<ContextMenuItem>
							<ScissorsIcon />
							Cut
						</ContextMenuItem>
						<ContextMenuSeparator />
						<ContextMenuItem variant="destructive">Delete</ContextMenuItem>
					</ContextMenuContent>
				</ContextMenu>
			</Demo>

			<Demo title="Breadcrumb">
				<Breadcrumb>
					<BreadcrumbList>
						<BreadcrumbItem>
							<BreadcrumbLink>
								<HouseIcon />
								Home
							</BreadcrumbLink>
						</BreadcrumbItem>
						<BreadcrumbSeparator />
						<BreadcrumbItem>
							<BreadcrumbLink>Components</BreadcrumbLink>
						</BreadcrumbItem>
						<BreadcrumbSeparator />
						<BreadcrumbItem>
							<BreadcrumbPage>Design</BreadcrumbPage>
						</BreadcrumbItem>
					</BreadcrumbList>
				</Breadcrumb>
			</Demo>

			<Demo title="Pagination">
				<Pagination>
					<PaginationContent>
						<PaginationItem>
							<PaginationPrevious
								onClick={() => setPage((current) => Math.max(1, current - 1))}
							/>
						</PaginationItem>
						<PaginationItem>
							<PaginationLink isActive={page === 1} onClick={() => setPage(1)}>
								1
							</PaginationLink>
						</PaginationItem>
						<PaginationItem>
							<PaginationLink isActive={page === 2} onClick={() => setPage(2)}>
								2
							</PaginationLink>
						</PaginationItem>
						<PaginationItem>
							<PaginationEllipsis />
						</PaginationItem>
						<PaginationItem>
							<PaginationNext
								onClick={() => setPage((current) => current + 1)}
							/>
						</PaginationItem>
					</PaginationContent>
				</Pagination>
			</Demo>

			<Demo title="Tabs">
				<Tabs className="w-full" defaultValue="account">
					<TabsList>
						<TabsTrigger value="account">Account</TabsTrigger>
						<TabsTrigger value="password">Password</TabsTrigger>
					</TabsList>
					<TabsContent className="text-muted-foreground" value="account">
						Manage your account details.
					</TabsContent>
					<TabsContent className="text-muted-foreground" value="password">
						Change your password here.
					</TabsContent>
				</Tabs>
			</Demo>

			<Demo title="Command">
				<Command className="w-full rounded-2xl ring-1 ring-foreground/10">
					<CommandInput placeholder="Type a command…" />
					<CommandList>
						<CommandEmpty>No results found.</CommandEmpty>
						<CommandGroup heading="Suggestions">
							<CommandItem>
								<UserIcon />
								Profile
							</CommandItem>
							<CommandItem>
								<GearIcon />
								Settings
							</CommandItem>
						</CommandGroup>
						<CommandSeparator />
						<CommandGroup heading="Actions">
							<CommandItem>Search the docs</CommandItem>
						</CommandGroup>
					</CommandList>
				</Command>
			</Demo>

			<Demo title="Sidebar">
				<p className="text-muted-foreground text-sm">
					The sidebar is a full-page layout primitive (provider + collapsible
					rail). See{" "}
					<code className="font-mono">components/ui/sidebar.tsx</code> and
					compose it inside an app shell rather than this grid.
				</p>
			</Demo>
		</>
	);
};
