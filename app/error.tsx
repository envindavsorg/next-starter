"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

interface ErrorPageProps {
	error: Error & { digest?: string };
	reset: () => void;
}

const ErrorPage = ({ error, reset }: ErrorPageProps) => {
	useEffect(() => {
		// Swap for a real error-reporting service when you have one.
		console.error("[error-boundary]", error);
	}, [error]);

	return (
		<div className="flex min-h-svh items-center justify-center p-6">
			<div className="flex flex-col items-center gap-4 text-center">
				<h1 className="font-medium text-xl">Something went wrong</h1>
				<p className="text-muted-foreground text-sm">
					An unexpected error occurred
					{error.digest ? ` (digest: ${error.digest})` : ""}.
				</p>
				<Button onClick={reset}>Try again</Button>
			</div>
		</div>
	);
};

export default ErrorPage;
