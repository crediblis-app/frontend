import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/(protected)/dashboard/super-admin/")({
	beforeLoad: () => {
		// eslint-disable-next-line ts-eslint/only-throw-error -- TanStack Router redirects are thrown
		throw redirect({ replace: true, to: "/dashboard/super-admin/users" });
	},
});
