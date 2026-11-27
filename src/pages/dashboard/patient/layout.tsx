import { createFileRoute, Outlet } from "@tanstack/react-router";

// TODO - Add the role check in `beforeLoad` once the session comes from the backend
export const Route = createFileRoute("/dashboard/patient")({
	component: PatientLayout,
});

function PatientLayout() {
	return (
		<div className="flex min-w-0 grow">
			<Outlet />
		</div>
	);
}
