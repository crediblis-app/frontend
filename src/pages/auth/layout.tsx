import { createFileRoute, Outlet } from "@tanstack/react-router";
import { SplashScreen } from "@/components/common/LoadingScreen";
import { Main } from "@/pages/-components/Main";

export const Route = createFileRoute("/auth")({
	component: AuthLayout,
	pendingComponent: SplashScreen,
	ssr: false,
});

function AuthLayout() {
	return (
		<Main>
			<Outlet />
		</Main>
	);
}
