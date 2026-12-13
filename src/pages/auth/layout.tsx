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
		<Main className="items-center bg-crediblis-surface-97 px-6 py-12 lg:justify-center">
			<Outlet />
		</Main>
	);
}
