import Link from "next/link";
import { Button } from "@/components/ui/button";

const NotFound = () => (
	<div className="flex min-h-svh items-center justify-center p-6">
		<div className="flex flex-col items-center gap-4 text-center">
			<p className="font-mono text-muted-foreground text-sm">404</p>
			<h1 className="font-medium text-xl">Page not found</h1>
			<p className="text-muted-foreground text-sm">
				The page you are looking for does not exist or has been moved.
			</p>
			<Button nativeButton={false} render={<Link href="/" />}>
				Go home
			</Button>
		</div>
	</div>
);

export default NotFound;
