import { createFileRoute } from "@tanstack/react-router";
import { Main } from "@/pages/-components/Main";

export const Route = createFileRoute("/(protected)/dashboard/admin/")({
	component: AdminHomePage,
});

function AdminHomePage() {
	return (
		<Main>
			<h1>Admin dashboard</h1>
		</Main>
	);
}
