"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import type { ReactNode } from "react";
import { getQueryClient } from "@/lib/query-client";

export interface QueryProviderProps {
	children: ReactNode;
}

export const QueryProvider = ({ children }: QueryProviderProps) => {
	// NOTE: getQueryClient() instead of useState(() => new QueryClient()) —
	// a stable browser singleton survives React suspending during initial
	// render, and the server always gets a fresh per-request client.
	const queryClient = getQueryClient();

	return (
		<QueryClientProvider client={queryClient}>
			{children}
			<ReactQueryDevtools
				buttonPosition="bottom-left"
				initialIsOpen={false}
				position="left"
			/>
		</QueryClientProvider>
	);
};
