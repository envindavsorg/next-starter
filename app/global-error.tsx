"use client";

import { useEffect } from "react";

// Catches errors thrown by the root layout itself. Must render its own
// <html>/<body> — it replaces the entire document when triggered.

interface GlobalErrorProps {
	error: Error & { digest?: string };
	reset: () => void;
}

const GlobalError = ({ error, reset }: GlobalErrorProps) => {
	useEffect(() => {
		console.error("[global-error]", error);
	}, [error]);

	return (
		<html lang="en">
			<body className="flex min-h-svh items-center justify-center font-sans antialiased">
				<div className="flex flex-col items-center gap-4 text-center">
					<h1 className="font-medium text-xl">Something went wrong</h1>
					<p className="text-muted-foreground text-sm">
						An unexpected error occurred
						{error.digest ? ` (digest: ${error.digest})` : ""}.
					</p>
					<button
						className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 font-medium text-primary-foreground text-sm hover:bg-primary/90"
						onClick={reset}
						type="button"
					>
						Try again
					</button>
				</div>
			</body>
		</html>
	);
};

export default GlobalError;
