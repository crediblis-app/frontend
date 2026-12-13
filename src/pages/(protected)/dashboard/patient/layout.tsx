import { createFileRoute, linkOptions, Outlet } from "@tanstack/react-router";
import type { DashboardNavItem } from "../-components/DashboardNavigation";
import { DashboardShell } from "../-components/DashboardShell";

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
		<DashboardShell
			header={{ description: "How can we help you today?", title: "Hi, Sarah!" }}
			navItems={patientNavItems}
			user={{ initials: "CS", name: "Clement Sarah" }}
		>
			<Outlet />
		</DashboardShell>
	);
}
