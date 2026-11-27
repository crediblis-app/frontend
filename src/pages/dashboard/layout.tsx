import { createFileRoute, Outlet } from "@tanstack/react-router";
import { SplashScreen } from "@/components/common/LoadingScreen";

// == `ssr: false` is inherited by all children, so dashboards behave like a client-only SPA.
// == The server renders `pendingComponent` in their place, so the splash covers the page until hydration.
// TODO - Add the session guard in `beforeLoad` once the backend auth endpoints exist
export const Route = createFileRoute("/dashboard")({
	component: DashboardLayout,
	pendingComponent: SplashScreen,
	ssr: false,
});

function DashboardLayout() {
	return <Outlet />;
}
