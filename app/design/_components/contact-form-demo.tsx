"use client";

import { standardSchemaResolver } from "@hookform/resolvers/standard-schema";
import { useAction } from "next-safe-action/hooks";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { submitContact } from "@/lib/actions/contact";
import { type ContactInput, contactSchema } from "@/lib/schemas/contact";

/**
 * Reference wiring for the repo's form convention: react-hook-form
 * `Controller` + shadcn `Field` (no RHF <Form> wrapper in the base-maia
 * style) + `standardSchemaResolver`, submitted to a next-safe-action
 * server action through `useAction`.
 */
export const ContactFormDemo = () => {
	const { control, handleSubmit, reset } = useForm<ContactInput>({
		defaultValues: { email: "", message: "" },
		resolver: standardSchemaResolver(contactSchema),
	});

	const { execute, isExecuting } = useAction(submitContact, {
		onError: ({ error }) => {
			toast.error(error.serverError ?? "Something went wrong.");
		},
		onSuccess: ({ data }) => {
			toast.success(data?.confirmation);
			reset();
		},
	});

	return (
		<form
			className="flex w-full flex-col gap-4"
			noValidate
			onSubmit={handleSubmit(execute)}
		>
			<Controller
				control={control}
				name="email"
				render={({ field, fieldState }) => (
					<Field data-invalid={fieldState.invalid || undefined}>
						<FieldLabel htmlFor="contact-email">Email</FieldLabel>
						<Input
							{...field}
							aria-invalid={fieldState.invalid || undefined}
							id="contact-email"
							placeholder="you@example.com"
							type="email"
						/>
						<FieldError errors={[fieldState.error]} />
					</Field>
				)}
			/>

			<Controller
				control={control}
				name="message"
				render={({ field, fieldState }) => (
					<Field data-invalid={fieldState.invalid || undefined}>
						<FieldLabel htmlFor="contact-message">Message</FieldLabel>
						<Textarea
							{...field}
							aria-invalid={fieldState.invalid || undefined}
							id="contact-message"
							placeholder="How can we help?"
						/>
						<FieldError errors={[fieldState.error]} />
					</Field>
				)}
			/>

			<Button disabled={isExecuting} type="submit">
				{isExecuting ? "Sending…" : "Send message"}
			</Button>
		</form>
	);
};
