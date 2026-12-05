import { createFileRoute } from "@tanstack/react-router";
import { tw } from "@zayne-labs/toolkit-core";
import { ForWithWrapper } from "@/components/common/for";
import { Badge, Card } from "@/components/ui";
import { cnJoin } from "@/lib/utils/cn";
import { formatDate } from "@/lib/utils/formatters";
import { Main } from "@/pages/-components/Main";

export const Route = createFileRoute("/(protected)/dashboard/patient/history/")({
	component: PatientHistoryPage,
});

const appointmentHistory = [
	{
		concern: "My back aches, and I cannot stand upright.",
		date: "2026-11-20",
		service: "Physiotherapy",
		status: "not-assigned",
	},
	{
		concern: "My back aches, and I cannot stand upright.",
		date: "2026-11-16",
		service: "Physiotherapy",
		status: "assigned",
	},
] as const;

function PatientHistoryPage() {
	return (
		<Main>
			<section className="flex w-full max-w-[742px] flex-col gap-5 self-center lg:gap-8">
				<h2 className="text-[20px] font-semibold lg:text-[24px]">All your appointment history</h2>

				<ForWithWrapper
					as="ul"
					className="flex flex-col gap-6 lg:gap-8"
					each={appointmentHistory}
					renderItem={(appointment) => (
						<li key={appointment.date} className="flex flex-col gap-4">
							<time dateTime={appointment.date} className="text-[12px] lg:text-[16px]">
								{formatDate(appointment.date)}
							</time>
							<AppointmentCard {...appointment} />
						</li>
					)}
				/>
			</section>
		</Main>
	);
}

const appointmentStatusDetails = {
	assigned: {
		badgeClassName: tw`bg-crediblis-green-light text-crediblis-green-normal`,
		label: "Assigned",
		message:
			"Your appointment has been successfully assigned to a healthcare professional. You'll receive a message shortly if you haven't already.",
	},
	"not-assigned": {
		badgeClassName: tw`bg-crediblis-yellow-50 text-crediblis-yellow-500`,
		label: "Not Assigned",
		message:
			"Your appointment request has been received and is awaiting to be assigned to a suitable healthcare professional. We'll keep you updated as things progress.",
	},
} as const;

function AppointmentCard(props: Omit<(typeof appointmentHistory)[number], "date">) {
	const { concern, service, status } = props;

	const statusDetails = appointmentStatusDetails[status];

	return (
		<Card.Root className="flex flex-col gap-4 rounded-[16px] bg-crediblis-white p-7 lg:gap-5 lg:px-7.5">
			<Card.Header className="flex items-start justify-between gap-4">
				<Card.Title className="text-[16px] font-semibold lg:text-[20px] lg:font-medium">
					{service}
				</Card.Title>
				<Badge
					className={cnJoin(
						"px-3 py-1.5 text-[12px] font-normal lg:px-4 lg:py-2 lg:text-[14px]",
						statusDetails.badgeClassName
					)}
				>
					{statusDetails.label}
				</Badge>
			</Card.Header>

			<Card.Content className="flex flex-col gap-1">
				<p className="text-[10px] lg:text-[14px]">Reported Concerns</p>
				<p className="text-[14px] font-medium text-crediblis-grey-dark-hover lg:text-[16px]">
					{concern}
				</p>
			</Card.Content>

			<Card.Footer
				className="border-t border-crediblis-grey-light pt-4 text-[14px]/5 lg:pt-5 lg:text-[16px]/6.5"
			>
				{statusDetails.message}
			</Card.Footer>
		</Card.Root>
	);
}
