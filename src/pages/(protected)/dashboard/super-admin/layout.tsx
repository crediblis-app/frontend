import { createFileRoute, linkOptions, Outlet } from "@tanstack/react-router";
import type { DashboardNavItem } from "../-components/DashboardNavigation";
import { DashboardShell } from "../-components/DashboardShell";

// TODO - Add the role check in `beforeLoad` once the session comes from the backend
export const Route = createFileRoute("/(protected)/dashboard/super-admin")({
	component: SuperAdminLayout,
});

const superAdminNavItems = [
	{
		icon: "lucide:house",
		label: "Users",
		linkOptions: linkOptions({ to: "/dashboard/super-admin/users" }),
	},
] satisfies DashboardNavItem[];

function SuperAdminLayout() {
	return (
		<DashboardShell
			header={{ description: "Manage all users", title: "Hi, Admin!" }}
			navItems={superAdminNavItems}
			user={{ initials: "SA", name: "Super Admin" }}
		>
			<Outlet />
		</DashboardShell>
	);
}
