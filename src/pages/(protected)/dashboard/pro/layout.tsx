import { createFileRoute, Outlet } from "@tanstack/react-router";

// TODO - Add the role check in `beforeLoad` once the session comes from the backend
export const Route = createFileRoute("/(protected)/dashboard/pro")({
	component: ProfessionalLayout,
});

function ProfessionalLayout() {
	return (
		<div className="flex min-w-0 grow">
			<Outlet />
		</div>
	);
}
