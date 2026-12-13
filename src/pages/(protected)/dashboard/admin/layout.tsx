import { createFileRoute, linkOptions, Outlet } from "@tanstack/react-router";
import type { DashboardNavItem } from "../-components/DashboardNavigation";
import { DashboardShell } from "../-components/DashboardShell";

// TODO - Add the role check in `beforeLoad` once the session comes from the backend
export const Route = createFileRoute("/(protected)/dashboard/admin")({
	component: AdminLayout,
});

const adminNavItems = [
	{
		icon: "lucide:house",
		label: "Requests",
		linkOptions: linkOptions({ to: "/dashboard/admin/requests" }),
	},
	{
		bottomBarLabel: "Professional",
		icon: "lucide:rotate-ccw-clock",
		label: "Professionals",
		linkOptions: linkOptions({ to: "/dashboard/admin/professionals" }),
	},
] satisfies DashboardNavItem[];

function AdminLayout() {
	return (
		<DashboardShell
			header={{ description: "Manage professionals", title: "Hi, Samuel!" }}
			navItems={adminNavItems}
			user={{ initials: "AD", name: "Admin Team" }}
		>
			<Outlet />
		</DashboardShell>
	);
}
