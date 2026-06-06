"use server";

import { actionClient } from "@/lib/safe-action";
import { contactSchema } from "@/lib/schemas/contact";

/**
 * Example server action — input is validated against contactSchema
 * before the handler runs. Rendered by the /design forms section
 * (app/design/_components/contact-form-demo.tsx). Replace with real
 * actions once you have them.
 */
export const submitContact = actionClient
	.inputSchema(contactSchema)
	.action(({ parsedInput }) => {
		// Replace with real work (db insert, email, ...). For user-facing
		// failures, throw ActionError — its message reaches the client;
		// any other thrown error is masked by handleServerError:
		//   throw new ActionError("This mailbox is not accepting messages.");
		return Promise.resolve({
			confirmation: `Message received from ${parsedInput.email}.`,
		});
	});
