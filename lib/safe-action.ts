import {
	createSafeActionClient,
	DEFAULT_SERVER_ERROR_MESSAGE,
} from "next-safe-action";

/**
 * Throw inside an action to surface the message to the client.
 * Any other thrown error is masked with DEFAULT_SERVER_ERROR_MESSAGE
 * so internals never leak.
 */
export class ActionError extends Error {}

/**
 * Base client for all server actions.
 *
 * Usage:
 *   export const myAction = actionClient
 *     .inputSchema(z.object({ name: z.string() }))
 *     .action(async ({ parsedInput }) => { ... })
 */
export const actionClient = createSafeActionClient({
	handleServerError: (error) => {
		if (error instanceof ActionError) {
			return error.message;
		}

		// Keep the no-leak guarantee for the client, but never lose the
		// original error server-side. Swap for a real logger when you have one.
		console.error("[safe-action]", error);

		return DEFAULT_SERVER_ERROR_MESSAGE;
	},
});
