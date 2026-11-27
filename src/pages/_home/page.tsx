import { createFileRoute } from "@tanstack/react-router";
import { Main } from "@/pages/-components/Main";

export const Route = createFileRoute("/_home/")({
	component: HomePage,
});

function HomePage() {
	return (
		<Main>
			<h1>Crediblis</h1>
		</Main>
	);
}
