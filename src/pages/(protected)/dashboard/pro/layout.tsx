import { createFileRoute, linkOptions, Outlet } from "@tanstack/react-router";
import type { DashboardNavItem } from "../-components/DashboardNavigation";
import { DashboardShell } from "../-components/DashboardShell";

// TODO - Add the role check in `beforeLoad` once the session comes from the backend
export const Route = createFileRoute("/(protected)/dashboard/pro")({
	component: ProfessionalLayout,
});

const professionalNavItems = [
	{
		icon: "lucide:house",
		label: "Requests",
		linkOptions: linkOptions({ to: "/dashboard/pro/requests" }),
	},
	// NOTE - Not in the Figma, which shows the profile screen but no way to reach it
	{
		icon: "lucide:user",
		label: "Profile",
		linkOptions: linkOptions({ to: "/dashboard/pro/profile" }),
	},
] satisfies DashboardNavItem[];

function ProfessionalLayout() {
	return (
		<DashboardShell
			header={{ description: "Manage all appointments", title: "Hi, Tunde!" }}
			navItems={professionalNavItems}
			user={{ initials: "TB", name: "Tunde Bello" }}
		>
			<Outlet />
		</DashboardShell>
	);
}
