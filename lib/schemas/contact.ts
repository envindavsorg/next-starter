import { z } from "zod";

const MESSAGE_MIN_LENGTH = 10;

/**
 * Example schema shared between the client form (react-hook-form)
 * and the server action (next-safe-action).
 */
export const contactSchema = z.object({
	email: z.email("Enter a valid email address."),
	message: z
		.string()
		.min(
			MESSAGE_MIN_LENGTH,
			`Message must be at least ${MESSAGE_MIN_LENGTH} characters.`
		),
});

export type ContactInput = z.infer<typeof contactSchema>;
