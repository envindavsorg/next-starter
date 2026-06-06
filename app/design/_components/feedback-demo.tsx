"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Demo } from "./section";

export const FeedbackDemo = () => (
	<Demo title="Sonner (toast)">
		<Button onClick={() => toast("Event has been created")} variant="outline">
			Default
		</Button>
		<Button
			onClick={() => toast.success("Changes saved successfully")}
			variant="outline"
		>
			Success
		</Button>
		<Button
			onClick={() => toast.error("Something went wrong")}
			variant="outline"
		>
			Error
		</Button>
		<Button
			onClick={() =>
				toast("Scheduled for later", {
					description: "Friday, June 5 at 9:00 AM",
					action: {
						label: "Undo",
						onClick: () => toast("Undone"),
					},
				})
			}
			variant="outline"
		>
			With action
		</Button>
	</Demo>
);
