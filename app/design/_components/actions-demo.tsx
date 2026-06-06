"use client";

import {
	GearIcon,
	HeartIcon,
	TextBolderIcon,
	TextItalicIcon,
	TextUnderlineIcon,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import {
	ButtonGroup,
	ButtonGroupSeparator,
	ButtonGroupText,
} from "@/components/ui/button-group";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Demo } from "./section";

export const ActionsDemo = () => (
	<>
		<Demo title="Button variants">
			<Button>Default</Button>
			<Button variant="outline">Outline</Button>
			<Button variant="ghost">Ghost</Button>
			<Button variant="link">Link</Button>
			<Button variant="destructive">Destructive</Button>
			<Button variant="success">Success</Button>
		</Demo>

		<Demo title="Button sizes">
			<Button size="xs">Extra small</Button>
			<Button size="sm">Small</Button>
			<Button size="default">Default</Button>
			<Button size="lg">Large</Button>
			<Button size="icon" variant="outline">
				<GearIcon />
			</Button>
		</Demo>

		<Demo title="Button group">
			<ButtonGroup>
				<Button variant="outline">Prev</Button>
				<Button variant="outline">Today</Button>
				<Button variant="outline">Next</Button>
			</ButtonGroup>
			<ButtonGroup>
				<ButtonGroupText>Qty</ButtonGroupText>
				<ButtonGroupSeparator />
				<Button variant="outline">-</Button>
				<Button variant="outline">+</Button>
			</ButtonGroup>
		</Demo>

		<Demo title="Toggle">
			<Toggle aria-label="Toggle favorite">
				<HeartIcon />
			</Toggle>
			<Toggle aria-label="Toggle outline" variant="outline">
				<HeartIcon />
				Save
			</Toggle>
		</Demo>

		<Demo title="Toggle group">
			<ToggleGroup
				aria-label="Text formatting"
				defaultValue={["bold"]}
				multiple
				variant="outline"
			>
				<ToggleGroupItem aria-label="Bold" value="bold">
					<TextBolderIcon />
				</ToggleGroupItem>
				<ToggleGroupItem aria-label="Italic" value="italic">
					<TextItalicIcon />
				</ToggleGroupItem>
				<ToggleGroupItem aria-label="Underline" value="underline">
					<TextUnderlineIcon />
				</ToggleGroupItem>
			</ToggleGroup>
		</Demo>
	</>
);
