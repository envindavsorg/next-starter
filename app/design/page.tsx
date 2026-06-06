import { PaletteIcon } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import { ActionsDemo } from "./_components/actions-demo";
import { DataDemo } from "./_components/data-demo";
import { FeedbackDemo } from "./_components/feedback-demo";
import { FormsDemo } from "./_components/forms-demo";
import { NavigationDemo } from "./_components/navigation-demo";
import { Section } from "./_components/section";
import { SurfacesDemo } from "./_components/surfaces-demo";

export const metadata: Metadata = {
	title: "Design",
	// Dev reference page — excluded from the sitemap and not indexable.
	robots: { index: false, follow: false },
};

const DesignPage = () => (
	<div className="flex min-h-svh flex-col bg-background">
		<div className="mx-auto flex w-full max-w-6xl flex-col gap-y-12 p-6">
			<header className="flex flex-col gap-y-3 border-b pb-8">
				<div className="flex size-10 items-center justify-center rounded-xl bg-muted text-foreground">
					<PaletteIcon size={20} />
				</div>
				<div className="space-y-1">
					<h1 className="font-bold font-heading text-2xl tracking-tight">
						Design system
					</h1>
					<p className="text-muted-foreground text-sm">
						Every component in <code className="font-mono">components/ui</code>,
						laid out to verify theming at a glance.
					</p>
				</div>
				<p className="font-mono text-muted-foreground text-xs">
					Press <kbd>d</kbd> to toggle dark mode and check the oklch tokens.
				</p>
			</header>

			<Section
				description="Buttons, button groups and toggles."
				id="actions"
				title="Actions"
			>
				<ActionsDemo />
			</Section>

			<Section
				description="Inputs, selection controls and pickers."
				id="forms"
				title="Forms"
			>
				<FormsDemo />
			</Section>

			<Section
				description="Cards, overlays and disclosure containers."
				id="surfaces"
				title="Surfaces"
			>
				<SurfacesDemo />
			</Section>

			<Section
				description="Menus, breadcrumbs, tabs and command palettes."
				id="navigation"
				title="Navigation"
			>
				<NavigationDemo />
			</Section>

			<Section
				description="Tables, charts, media and status indicators."
				id="data-display"
				title="Data display"
			>
				<DataDemo />
			</Section>

			<Section
				description="Transient notifications via sonner."
				id="feedback"
				title="Feedback"
			>
				<FeedbackDemo />
			</Section>
		</div>
	</div>
);

export default DesignPage;
