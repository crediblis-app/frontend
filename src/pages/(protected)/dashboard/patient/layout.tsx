import { createFileRoute, linkOptions, Outlet } from "@tanstack/react-router";
import { DashboardHeader } from "../-components/DashboardHeader";
import {
	DashboardBottomBar,
	DashboardSidebar,
	type DashboardNavItem,
} from "../-components/DashboardNavigation";

// TODO - Add the role check in `beforeLoad` once the session comes from the backend
export const Route = createFileRoute("/(protected)/dashboard/patient")({
	component: PatientLayout,
});

const patientNavItems = [
	{
		icon: "lucide:house",
		label: "Home",
		linkOptions: linkOptions({ activeOptions: { exact: true }, to: "/dashboard/patient" }),
	},
	{
		icon: "lucide:rotate-ccw-clock",
		label: "History",
		linkOptions: linkOptions({ to: "/dashboard/patient/history" }),
	},
	{
		hasUnread: true,
		icon: "lucide:bell",
		label: "Notification",
		linkOptions: linkOptions({ to: "/dashboard/patient/notifications" }),
	},
] satisfies DashboardNavItem[];

function PatientLayout() {
	return (
		<div className="flex grow gap-8 bg-crediblis-surface-97 px-6 pt-6 pb-30 lg:px-18 lg:py-10">
			<DashboardSidebar items={patientNavItems} className="max-lg:hidden" />

			<div className="flex min-w-0 grow flex-col gap-4 lg:gap-8">
				<DashboardHeader />
				<Outlet />
			</div>

			<DashboardBottomBar items={patientNavItems} className="lg:hidden" />
		</div>
	);
}
