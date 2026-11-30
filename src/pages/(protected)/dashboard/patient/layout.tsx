import { createFileRoute, Outlet } from "@tanstack/react-router";
import { DashboardHeader } from "../-components/DashboardHeader";

// TODO - Add the role check in `beforeLoad` once the session comes from the backend
export const Route = createFileRoute("/(protected)/dashboard/patient")({
	component: PatientLayout,
});

function PatientLayout() {
	return (
		<div className="flex grow bg-crediblis-surface-97 px-6 pt-6 pb-[80px]">
			<div className="flex min-w-0 grow flex-col gap-4">
				<DashboardHeader />
				<Outlet />
			</div>
		</div>
	);
}
