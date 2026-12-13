import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { z } from "zod";
import { TabsAnimated } from "@/components/animated/ui";
import { For, ForWithWrapper } from "@/components/common/for";
import { IconBox } from "@/components/common/IconBox";
import { NavLink } from "@/components/common/NavLink";
import { Show } from "@/components/common/show";
import { REQUEST_STATUS } from "@/lib/constants/requestStatus";
import { patientRequestsQuery, type PatientRequestsQueryResultType } from "@/lib/react-query/queryOptions";
import { formatDate } from "@/lib/utils/formatters";
import { Main } from "@/pages/-components/Main";
import { requestStatusDetails } from "../-constants/requests";
import { DashboardTabsList, DashboardTabsTrigger } from "../../-components/DashboardTabs";

const requestTabValues = [
	"all",
	REQUEST_STATUS.PENDING_APPROVAL,
	REQUEST_STATUS.PENDING_PAYMENT,
	REQUEST_STATUS.ASSIGNED,
] as const;

/* eslint-disable perfectionist/sort-objects -- TanStack Router infers types from option order */
export const Route = createFileRoute("/(protected)/dashboard/admin/requests/")({
	component: AdminRequestsPage,
	validateSearch: z.object({
		status: z.enum(requestTabValues).default("all").catch("all"),
	}),
	search: { middlewares: [stripSearchParams({ status: "all" })] },
	loader: ({ context }) => context.queryClient.query({ ...patientRequestsQuery(), staleTime: "static" }),
});
/* eslint-enable perfectionist/sort-objects */

function AdminRequestsPage() {
	const { status } = Route.useSearch();

	const patientRequestsQueryResult = useSuspenseQuery(patientRequestsQuery());

	const requestTabs = requestTabValues.map((value) => {
		const requests =
			value === "all" ?
				patientRequestsQueryResult.data
			:	patientRequestsQueryResult.data.filter((request) => request.status === value);

		const label = value === "all" ? "All" : requestStatusDetails[value].tabLabel;

		return {
			label: `${label} (${requests.length})`,
			requests,
			value,
		};
	});

	const navigate = Route.useNavigate();

	return (
		<Main>
			<section
				className="flex flex-col rounded-[24px] bg-crediblis-white px-7 pt-10 pb-12 lg:px-20 lg:pt-14"
			>
				<h2 className="text-[20px] font-semibold lg:text-[24px]">Patient requests</h2>

				<TabsAnimated.Root
					value={status}
					onValueChange={(value) => {
						const selectedTab = requestTabs.find((tab) => tab.value === value);

						if (!selectedTab) return;

						void navigate({ replace: true, search: { status: selectedTab.value } });
					}}
					className="mt-6 gap-0 lg:mt-10"
				>
					<DashboardTabsList>
						<For
							each={requestTabs}
							renderItem={(tab) => (
								<DashboardTabsTrigger key={tab.value} value={tab.value}>
									{tab.label}
								</DashboardTabsTrigger>
							)}
						/>
					</DashboardTabsList>

					<TabsAnimated.ContentList className="lg:mt-2">
						{requestTabs.map((tab) => (
							<TabsAnimated.Content key={tab.value} value={tab.value}>
								<RequestList requests={tab.requests} />
							</TabsAnimated.Content>
						))}
					</TabsAnimated.ContentList>
				</TabsAnimated.Root>
			</section>
		</Main>
	);
}

function RequestList(props: { requests: PatientRequestsQueryResultType }) {
	const { requests } = props;

	return (
		<Show.Root when={requests.length > 0}>
			<ForWithWrapper
				as="ul"
				className="flex flex-col divide-y divide-crediblis-grey-light-hover"
				each={requests}
				renderItem={(request) => (
					<li key={request.id}>
						<RequestListItem request={request} />
					</li>
				)}
			/>

			<Show.Fallback>
				<p className="py-6 text-[14px] lg:py-8 lg:text-[16px]">No requests here yet.</p>
			</Show.Fallback>
		</Show.Root>
	);
}

function RequestListItem(props: { request: PatientRequestsQueryResultType[number] }) {
	const { request } = props;

	const statusDetails = requestStatusDetails[request.status];

	return (
		<NavLink
			to="/dashboard/admin/requests/$requestId"
			params={{ requestId: request.id }}
			className="flex flex-col gap-2 py-6 lg:gap-3 lg:py-8"
		>
			<div className="flex items-center justify-between gap-4 lg:items-end">
				<p className="text-[16px] font-medium text-crediblis-grey-dark-hover lg:text-[20px]">
					{request.patientName}
				</p>
				<time dateTime={request.date} className="shrink-0 text-[12px] lg:text-[16px]">
					{formatDate(request.date, "d MMM yyyy")}
				</time>
			</div>

			<div className="flex items-center justify-between gap-4 text-[12px] lg:text-[16px]">
				<p>Request: {request.service}</p>

				<p className="flex shrink-0 items-center gap-2 lg:gap-6">
					<span className={statusDetails.className}>{statusDetails.label}</span>
					<IconBox
						icon="lucide:chevron-right"
						className="size-3 text-crediblis-grey-dark-hover lg:size-4"
					/>
				</p>
			</div>
		</NavLink>
	);
}
