import {
	defaultShouldDehydrateQuery,
	isServer,
	QueryClient,
} from "@tanstack/react-query";

const QUERY_STALE_TIME_MS = 60 * 1000;

export const makeQueryClient = () => {
	return new QueryClient({
		defaultOptions: {
			queries: {
				// With SSR, a staleTime above 0 avoids refetching immediately on
				// the client after hydration.
				staleTime: QUERY_STALE_TIME_MS,
			},
			dehydrate: {
				// Include pending queries so streamed server prefetches hydrate.
				shouldDehydrateQuery: (query) =>
					defaultShouldDehydrateQuery(query) ||
					query.state.status === "pending",
			},
		},
	});
};

let browserQueryClient: QueryClient | undefined;

/**
 * Server: always returns a fresh client so requests never share cache.
 * Browser: returns a stable singleton so the cache survives re-renders
 * (and React suspending during initial render).
 */
export const getQueryClient = (): QueryClient => {
	if (isServer) {
		return makeQueryClient();
	}

	browserQueryClient ??= makeQueryClient();

	return browserQueryClient;
};
