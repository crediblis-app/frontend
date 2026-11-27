import { createFileRoute } from "@tanstack/react-router";
import { Main } from "@/pages/-components/Main";

export const Route = createFileRoute("/dashboard/patient/")({
	component: PatientHomePage,
});

function PatientHomePage() {
	return (
		<Main>
			<h1>Patient dashboard</h1>
		</Main>
	);
}
