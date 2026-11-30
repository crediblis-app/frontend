import { createFileRoute } from "@tanstack/react-router";
import { Main } from "@/pages/-components/Main";

export const Route = createFileRoute("/(protected)/dashboard/pro/")({
	component: ProfessionalHomePage,
});

function ProfessionalHomePage() {
	return (
		<Main>
			<h1>Professional dashboard</h1>
		</Main>
	);
}
