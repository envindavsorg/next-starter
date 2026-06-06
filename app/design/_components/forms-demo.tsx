"use client";

import { EnvelopeIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Combobox,
	ComboboxContent,
	ComboboxEmpty,
	ComboboxInput,
	ComboboxItem,
	ComboboxList,
} from "@/components/ui/combobox";
import {
	Field,
	FieldDescription,
	FieldError,
	FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/components/ui/input-group";
import {
	InputOTP,
	InputOTPGroup,
	InputOTPSeparator,
	InputOTPSlot,
} from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";
import {
	NativeSelect,
	NativeSelectOption,
} from "@/components/ui/native-select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { ContactFormDemo } from "./contact-form-demo";
import { Demo } from "./section";

const FRAMEWORKS = ["Next.js", "Remix", "Astro", "SvelteKit", "Nuxt"];

export const FormsDemo = () => {
	const [date, setDate] = useState<Date | undefined>(new Date());

	return (
		<>
			<Demo title="Form (RHF + Field + server action)">
				<ContactFormDemo />
			</Demo>

			<Demo title="Input + Textarea">
				<Field>
					<FieldLabel htmlFor="demo-email">Email</FieldLabel>
					<Input id="demo-email" placeholder="you@example.com" type="email" />
					<FieldDescription>We never share your address.</FieldDescription>
				</Field>
				<Field data-invalid>
					<FieldLabel htmlFor="demo-bio">Bio</FieldLabel>
					<Textarea
						aria-invalid
						defaultValue="Too short"
						id="demo-bio"
						placeholder="Tell us about yourself"
					/>
					<FieldError
						errors={[{ message: "Must be at least 20 characters." }]}
					/>
				</Field>
			</Demo>

			<Demo title="Input group">
				<InputGroup>
					<InputGroupAddon>
						<MagnifyingGlassIcon />
					</InputGroupAddon>
					<InputGroupInput placeholder="Search…" />
				</InputGroup>
				<InputGroup>
					<InputGroupAddon>
						<EnvelopeIcon />
					</InputGroupAddon>
					<InputGroupInput placeholder="Newsletter email" type="email" />
				</InputGroup>
			</Demo>

			<Demo title="Select + Native select">
				<Select defaultValue="next">
					<SelectTrigger className="w-full">
						<SelectValue placeholder="Pick a framework" />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="next">Next.js</SelectItem>
						<SelectItem value="remix">Remix</SelectItem>
						<SelectItem value="astro">Astro</SelectItem>
					</SelectContent>
				</Select>
				<NativeSelect className="w-full" defaultValue="eu">
					<NativeSelectOption value="eu">Europe</NativeSelectOption>
					<NativeSelectOption value="us">Americas</NativeSelectOption>
					<NativeSelectOption value="asia">Asia</NativeSelectOption>
				</NativeSelect>
			</Demo>

			<Demo title="Combobox">
				<Combobox items={FRAMEWORKS}>
					<ComboboxInput className="w-full" placeholder="Search frameworks…" />
					<ComboboxContent>
						<ComboboxEmpty>No framework found.</ComboboxEmpty>
						<ComboboxList>
							{(item: string) => (
								<ComboboxItem key={item} value={item}>
									{item}
								</ComboboxItem>
							)}
						</ComboboxList>
					</ComboboxContent>
				</Combobox>
			</Demo>

			<Demo title="Checkbox + Switch">
				<Field orientation="horizontal">
					<Checkbox defaultChecked id="demo-terms" />
					<FieldLabel htmlFor="demo-terms">Accept terms</FieldLabel>
				</Field>
				<Field orientation="horizontal">
					<Switch defaultChecked id="demo-notify" />
					<FieldLabel htmlFor="demo-notify">Notifications</FieldLabel>
				</Field>
				<Switch size="sm" />
			</Demo>

			<Demo title="Radio group">
				<RadioGroup defaultValue="comfortable">
					<Field orientation="horizontal">
						<RadioGroupItem id="demo-r1" value="default" />
						<Label htmlFor="demo-r1">Default</Label>
					</Field>
					<Field orientation="horizontal">
						<RadioGroupItem id="demo-r2" value="comfortable" />
						<Label htmlFor="demo-r2">Comfortable</Label>
					</Field>
					<Field orientation="horizontal">
						<RadioGroupItem id="demo-r3" value="compact" />
						<Label htmlFor="demo-r3">Compact</Label>
					</Field>
				</RadioGroup>
			</Demo>

			<Demo title="Slider">
				<Slider className="w-full" defaultValue={[40]} />
				<Slider className="w-full" defaultValue={[25, 75]} />
			</Demo>

			<Demo title="Input OTP">
				<InputOTP maxLength={6}>
					<InputOTPGroup>
						<InputOTPSlot index={0} />
						<InputOTPSlot index={1} />
						<InputOTPSlot index={2} />
					</InputOTPGroup>
					<InputOTPSeparator />
					<InputOTPGroup>
						<InputOTPSlot index={3} />
						<InputOTPSlot index={4} />
						<InputOTPSlot index={5} />
					</InputOTPGroup>
				</InputOTP>
			</Demo>

			<Demo title="Calendar">
				<Calendar
					className="rounded-2xl border"
					mode="single"
					onSelect={setDate}
					selected={date}
				/>
			</Demo>
		</>
	);
};
