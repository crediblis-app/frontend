import { createFileRoute } from "@tanstack/react-router";
import { ForWithWrapper } from "@/components/common/for";
import { Card } from "@/components/ui";
import { formatDate } from "@/lib/utils/formatters";
import { Main } from "@/pages/-components/Main";

export const Route = createFileRoute("/(protected)/dashboard/patient/notifications/")({
	component: PatientNotificationsPage,
});

const notifications = [
	{
		date: "2026-11-20",
		message:
			"Your request has been approved. An admin will contact you shortly to discuss your health concern and guide you through the next steps.",
		title: "Request Approved",
	},
	{
		date: "2026-11-18",
		message:
			"A healthcare professional has been assigned to assist you. Your care journey has officially begun.",
		title: "Professional Assigned",
	},
];

function PatientNotificationsPage() {
	return (
		<Main>
			<section className="flex w-full max-w-[742px] flex-col gap-5 self-center lg:gap-8">
				<h2 className="text-[20px] font-semibold lg:text-[24px]">Notifications</h2>

				<ForWithWrapper
					as="ul"
					className="flex flex-col gap-6 lg:gap-8"
					each={notifications}
					renderItem={(notification) => (
						<li key={notification.title} className="flex flex-col gap-4">
							<time dateTime={notification.date} className="text-[12px] lg:text-[16px]">
								{formatDate(notification.date)}
							</time>

							<Card.Root className="rounded-[16px] bg-crediblis-white px-4 py-5 lg:p-7.5">
								<Card.Title className="text-[16px] font-semibold lg:text-[20px] lg:font-medium">
									{notification.title}
								</Card.Title>
								<Card.Description className="mt-1 text-[14px]/5 lg:mt-2 lg:text-[16px]/6.5">
									{notification.message}
								</Card.Description>
							</Card.Root>
						</li>
					)}
				/>
			</section>
		</Main>
	);
}
