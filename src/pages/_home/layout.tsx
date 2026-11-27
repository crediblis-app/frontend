import { createFileRoute, Outlet } from "@tanstack/react-router";

// == Marketing and care-type pages: server-rendered (default `ssr: true`) for SEO
export const Route = createFileRoute("/_home")({
	component: PublicLayout,
});

function PublicLayout() {
	return (
		<div className="flex grow flex-col">
			<Outlet />
		</div>
	);
}
