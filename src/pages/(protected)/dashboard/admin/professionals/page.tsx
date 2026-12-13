import { createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { z } from "zod";
import { ForWithWrapper } from "@/components/common/for";
import { Show } from "@/components/common/show";
import { Main } from "@/pages/-components/Main";
import { DashboardSearch } from "@/pages/(protected)/dashboard/-components/DashboardSearch";
import { ProfessionalCard } from "../-components/ProfessionalCard";
import { professionals } from "../-constants/professionals";

/* eslint-disable perfectionist/sort-objects -- TanStack Router infers types from option order */
export const Route = createFileRoute("/(protected)/dashboard/admin/professionals/")({
	component: AdminProfessionalsPage,
	validateSearch: z.object({ query: z.string().default("").catch("") }),
	search: { middlewares: [stripSearchParams({ query: "" })] },
});
/* eslint-enable perfectionist/sort-objects */

function AdminProfessionalsPage() {
	const { query } = Route.useSearch();
	const navigate = Route.useNavigate();

	const normalizedQuery = query.trim().toLowerCase();

	const matchingProfessionals = professionals.filter(
		(professional) =>
			professional.name.toLowerCase().includes(normalizedQuery)
			|| professional.profession.toLowerCase().includes(normalizedQuery)
	);

	return (
		<Main className="gap-6">
			<DashboardSearch
				placeholder="Search professional by name or profession"
				value={query}
				onValueChange={(value) => void navigate({ replace: true, search: { query: value } })}
			/>

			<section className="flex flex-col gap-4 lg:gap-6">
				<h2 className="text-[20px] font-semibold lg:text-[24px]">
					All Healthcare professionals ({matchingProfessionals.length})
				</h2>

				<Show.Root when={matchingProfessionals.length > 0}>
					<ForWithWrapper
						className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,440px),1fr))] gap-6 xl:gap-8"
						each={matchingProfessionals}
						renderItem={(professional) => (
							<ProfessionalCard key={professional.id} professional={professional} />
						)}
					/>

					<Show.Fallback>
						<p className="text-[14px] lg:text-[16px]">No professional matches your search.</p>
					</Show.Fallback>
				</Show.Root>
			</section>
		</Main>
	);
}
