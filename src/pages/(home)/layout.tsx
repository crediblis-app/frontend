import { createFileRoute, Outlet } from "@tanstack/react-router";

// == Marketing and care-type pages: server-rendered (default `ssr: true`) for SEO
export const Route = createFileRoute("/(home)")({
	component: HomeLayout,
});

function HomeLayout() {
	return (
		<div className="flex grow flex-col">
			<Outlet />
		</div>
	);
}
