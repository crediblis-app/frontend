import { DashboardHeader } from "./DashboardHeader";
import {
	DashboardBottomBar,
	DashboardSidebar,
	type DashboardNavItem,
	type DashboardUser,
} from "./DashboardNavigation";

type DashboardShellProps = {
	children: React.ReactNode;
	header: React.ComponentProps<typeof DashboardHeader>;
	navItems: readonly DashboardNavItem[];
	user: DashboardUser;
};

function DashboardShell(props: DashboardShellProps) {
	const { children, header, navItems, user } = props;

	return (
		<div className="flex grow gap-8 bg-crediblis-surface-97 px-6 pt-6 pb-30 lg:px-18 lg:py-10">
			<DashboardSidebar items={navItems} user={user} className="max-lg:hidden" />

			<div className="flex min-w-0 grow flex-col gap-4 lg:gap-8">
				<DashboardHeader {...header} />
				{children}
			</div>

			<DashboardBottomBar items={navItems} className="lg:hidden" />
		</div>
	);
}

export { DashboardShell };
