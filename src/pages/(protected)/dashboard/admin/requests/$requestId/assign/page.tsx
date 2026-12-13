import { createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { toast } from "sonner";
import { z } from "zod";
import { BackLink } from "@/components/common/BackLink";
import { ForWithWrapper } from "@/components/common/for";
import { Show } from "@/components/common/show";
import { Button } from "@/components/ui";
import { Main } from "@/pages/-components/Main";
import { DashboardSearch } from "@/pages/(protected)/dashboard/-components/DashboardSearch";
import { ProfessionalCard } from "../../../-components/ProfessionalCard";
import { professionals, professionByService } from "../../../-constants/professionals";
import { getPatientRequest } from "../../../-constants/requests";

/* eslint-disable perfectionist/sort-objects -- TanStack Router infers types from option order */
export const Route = createFileRoute("/(protected)/dashboard/admin/requests/$requestId/assign/")({
	component: AssignProfessionalPage,
	validateSearch: z.object({
		query: z.string().default("").catch(""),
	}),
	search: { middlewares: [stripSearchParams({ query: "" })] },
	loader: ({ params }) => getPatientRequest(params.requestId),
});
/* eslint-enable perfectionist/sort-objects */

function AssignProfessionalPage() {
	const request = Route.useLoaderData();
	const { query } = Route.useSearch();
	const navigate = Route.useNavigate();

	const profession = professionByService[request.service];

	const matchingProfessionals = professionals.filter(
		(professional) =>
			professional.profession === profession
			&& professional.name.toLowerCase().includes(query.trim().toLowerCase())
	);

	// TODO - Replace with the assign-professional mutation once the backend exists
	const handleAssign = (professionalName: string) => {
		toast.success(`${professionalName} has been assigned to ${request.patientName}`);
		void navigate({ to: "/dashboard/admin/requests" });
	};

	return (
		<Main className="gap-6">
			<BackLink to="/dashboard/admin/requests/$requestId" params={{ requestId: request.id }} />

			<DashboardSearch
				placeholder="Search professional by name"
				value={query}
				onValueChange={(value) => void navigate({ replace: true, search: { query: value } })}
			/>

			<section className="flex flex-col gap-4 lg:gap-6">
				<h2 className="text-[20px] font-semibold lg:text-[24px]">Assign a {profession}</h2>

				<Show.Root when={matchingProfessionals.length > 0}>
					<ForWithWrapper
						className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,440px),1fr))] gap-6 xl:gap-8"
						each={matchingProfessionals}
						renderItem={(professional) => (
							<ProfessionalCard
								key={professional.id}
								professional={professional}
								action={
									<Button
										theme="secondary-outline"
										size="full-width"
										className="bg-crediblis-surface-98 font-normal text-crediblis-grey-dark-hover
											max-lg:border-crediblis-teal-normal max-lg:bg-crediblis-teal-light
											max-lg:text-crediblis-teal-normal lg:h-12 lg:w-fit lg:px-9 lg:font-medium"
										onClick={() => handleAssign(professional.name)}
									>
										Assign
									</Button>
								}
							/>
						)}
					/>

					<Show.Fallback>
						<p className="text-[14px] lg:text-[16px]">
							No {profession.toLowerCase()} matches your search.
						</p>
					</Show.Fallback>
				</Show.Root>
			</section>
		</Main>
	);
}
