"use client";

import { SealCheckIcon } from "@phosphor-icons/react/dist/ssr";

const Page = () => (
	<div className="flex min-h-svh flex-col gap-y-12 p-6">
		<div className="flex w-full min-w-0 max-w-6xl flex-col gap-4">
			<div className="flex flex-col gap-y-3 leading-loose">
				<SealCheckIcon size={32} />
				<div className="space-y-0.5">
					<h1 className="font-bold">Project ready!</h1>
					<p className="text-sm">
						You may now add components and start building.
					</p>
				</div>
			</div>
			<div className="font-mono text-muted-foreground text-xs">
				(Press <kbd>d</kbd> to toggle dark mode)
			</div>
		</div>
	</div>
);

export default Page;
