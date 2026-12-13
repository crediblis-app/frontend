import { useMutation, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { toast } from "sonner";
import { z } from "zod";
import { TabsAnimated } from "@/components/animated/ui";
import { For, ForWithWrapper } from "@/components/common/for";
import { NavLinkEphemeral } from "@/components/common/NavLink";
import { Show } from "@/components/common/show";
import { Button } from "@/components/ui";
import { APPOINTMENT_STATUS } from "@/lib/constants/appointmentStatus";
import { acceptAppointmentMutation } from "@/lib/react-query/mutationOptions";
import { appointmentsQuery, type AppointmentsQueryResultType } from "@/lib/react-query/queryOptions";
import { Main } from "@/pages/-components/Main";
import { appointmentStatusDetails } from "../-constants/appointments";
import { DashboardTabsList, DashboardTabsTrigger } from "../../-components/DashboardTabs";
import { RequestDetails } from "../../-components/RequestDetails";

const appointmentTabValues = [APPOINTMENT_STATUS.PENDING, APPOINTMENT_STATUS.ACCEPTED] as const;

/* eslint-disable perfectionist/sort-objects -- TanStack Router infers types from option order */
export const Route = createFileRoute("/(protected)/dashboard/pro/requests/")({
	component: ProfessionalRequestsPage,
	validateSearch: z.object({
		status: z
			.enum(appointmentTabValues)
			.default(APPOINTMENT_STATUS.PENDING)
			.catch(APPOINTMENT_STATUS.PENDING),
	}),
	search: { middlewares: [stripSearchParams({ status: APPOINTMENT_STATUS.PENDING })] },
	loader: ({ context }) => context.queryClient.query({ ...appointmentsQuery(), staleTime: "static" }),
});
/* eslint-enable perfectionist/sort-objects */

function ProfessionalRequestsPage() {
	const { status } = Route.useSearch();

	const navigate = Route.useNavigate();

	const appointmentsQueryResult = useSuspenseQuery(appointmentsQuery());

	const acceptAppointmentMutationResult = useMutation(acceptAppointmentMutation());

	const appointmentTabs = appointmentTabValues.map((value) => {
		const tabAppointments = appointmentsQueryResult.data.filter(
			(appointment) => appointment.status === value
		);

		return {
			appointments: tabAppointments,
			label: `${appointmentStatusDetails[value].tabLabel} (${tabAppointments.length})`,
			value,
		};
	});

	const handleAccept = (appointmentId: string) => {
		acceptAppointmentMutationResult.mutate(appointmentId, {
			onSuccess: () => {
				toast.success("Appointment accepted", {
					description: "The patient's phone number is now visible.",
				});

				void navigate({ replace: true, search: { status: APPOINTMENT_STATUS.ACCEPTED } });
			},
		});
	};

	return (
		<Main>
			<TabsAnimated.Root
				value={status}
				onValueChange={(value) => {
					const selectedTab = appointmentTabs.find((tab) => tab.value === value);

					if (!selectedTab) return;

					void navigate({ replace: true, search: { status: selectedTab.value } });
				}}
				className="gap-4 lg:gap-8"
			>
				<DashboardTabsList>
					<For
						each={appointmentTabs}
						renderItem={(tab) => (
							<DashboardTabsTrigger key={tab.value} value={tab.value}>
								{tab.label}
							</DashboardTabsTrigger>
						)}
					/>
				</DashboardTabsList>

				<TabsAnimated.ContentList>
					{appointmentTabs.map((tab) => (
						<TabsAnimated.Content key={tab.value} value={tab.value}>
							<AppointmentList appointments={tab.appointments} onAccept={handleAccept} />
						</TabsAnimated.Content>
					))}
				</TabsAnimated.ContentList>
			</TabsAnimated.Root>
		</Main>
	);
}

type AppointmentListProps = {
	appointments: AppointmentsQueryResultType;
	onAccept: (appointmentId: string) => void;
};

function AppointmentList(props: AppointmentListProps) {
	const { appointments, onAccept } = props;

	return (
		<Show.Root when={appointments.length > 0}>
			<ForWithWrapper
				as="div"
				className="flex flex-col gap-4 lg:gap-8"
				each={appointments}
				renderItem={(appointment) => (
					<AppointmentCard key={appointment.id} appointment={appointment} onAccept={onAccept} />
				)}
			/>

			<Show.Fallback>
				<p
					className="rounded-[24px] bg-crediblis-white px-7 py-10 text-[14px] lg:px-13 lg:py-12
						lg:text-[16px]"
				>
					No appointments here yet.
				</p>
			</Show.Fallback>
		</Show.Root>
	);
}

function AppointmentCard(props: {
	appointment: AppointmentsQueryResultType[number];
	onAccept: AppointmentListProps["onAccept"];
}) {
	const { appointment, onAccept } = props;

	const isPending = appointment.status === APPOINTMENT_STATUS.PENDING;

	return (
		<RequestDetails
			request={appointment}
			phoneNumber={isPending ? "Visible after you accept" : appointment.phoneNumber}
			hideSexAndAgeOnMobile={true}
		>
			{isPending && (
				<div className="mt-12 flex flex-col gap-6 lg:mt-10 lg:flex-row lg:gap-8">
					<Button
						size="full-width"
						className="text-[14px] font-normal lg:w-fit lg:text-[16px]"
						onClick={() => onAccept(appointment.id)}
					>
						Accept Appointment
					</Button>

					<NavLinkEphemeral
						to="/dashboard/pro/requests/$requestId/decline"
						params={{ requestId: appointment.id }}
					>
						<Button
							theme="primary-light"
							size="full-width"
							className="text-[14px] font-normal lg:w-fit lg:text-[16px]"
						>
							Decline Appointment
						</Button>
					</NavLinkEphemeral>
				</div>
			)}
		</RequestDetails>
	);
}
