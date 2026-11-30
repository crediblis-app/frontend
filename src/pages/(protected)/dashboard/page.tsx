import { createFileRoute, redirect } from "@tanstack/react-router";

// TODO - Redirect to the signed-in user's role dashboard once the session comes from the backend
export const Route = createFileRoute("/(protected)/dashboard/")({
	beforeLoad: () => {
		// eslint-disable-next-line ts-eslint/only-throw-error -- TanStack Router redirects are thrown
		throw redirect({ replace: true, to: "/" });
	},
});
