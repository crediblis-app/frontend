import { createFileRoute, linkOptions } from "@tanstack/react-router";
import { ForWithWrapper } from "@/components/common/for";
import { NavLinkEphemeral } from "@/components/common/NavLink";
import { Button } from "@/components/ui";
import { Main } from "@/pages/-components/Main";

export const Route = createFileRoute("/(home)/")({
	component: HomePage,
});

// TODO - Replace with the real home page once the backend and auth are wired up
const dashboardLinks = [
	{ label: "Patient dashboard", linkOptions: linkOptions({ to: "/dashboard/patient" }) },
	{ label: "Admin dashboard", linkOptions: linkOptions({ to: "/dashboard/admin" }) },
	{ label: "Professional dashboard", linkOptions: linkOptions({ to: "/dashboard/pro" }) },
	{ label: "Super admin dashboard", linkOptions: linkOptions({ to: "/dashboard/super-admin" }) },
] as const;

function HomePage() {
	return (
		<Main className="items-center justify-center gap-6 px-6">
			<h1 className="text-[28px] font-semibold">Crediblis</h1>

			<ForWithWrapper
				as="nav"
				className="flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center"
				each={dashboardLinks}
				renderItem={(link) => (
					<NavLinkEphemeral key={link.linkOptions.to} {...link.linkOptions}>
						<Button>{link.label}</Button>
					</NavLinkEphemeral>
				)}
			/>
		</Main>
	);
}
