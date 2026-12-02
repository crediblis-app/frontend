import { createFileRoute } from "@tanstack/react-router";
import { ForWithWrapper } from "@zayne-labs/ui-react/common/for";
import { consultation, nursing, physiotherapy } from "@/assets/images/patient";
import { IconBox } from "@/components/common/IconBox";
import { ImageResponsive } from "@/components/common/Image";
import { Button, Card } from "@/components/ui";
import { Form } from "@/components/ui/form";
import { Main } from "@/pages/-components/Main";

export const Route = createFileRoute("/(protected)/dashboard/patient/")({
	component: PatientHomePage,
});

const exploreCareData = [
	{
		description: "Pain, injuries, stiffness, mobility issues and post-surgical rehabilitation.",
		image: physiotherapy,
		isAvailableForBooking: false,
		title: "Physiotherapy",
	},
	{
		description: "Wound care, injections, medication administration and post-operative care.",
		image: nursing,
		isAvailableForBooking: false,
		title: "Nursing Care",
	},
	{
		description: "General illness, and health concerns",
		image: consultation,
		isAvailableForBooking: false,
		title: "Medical Consultation",
	},
];

function PatientHomePage() {
	return (
		<Main className="gap-6">
			<header>
				<Form.InputGroup className="rounded-[60px] bg-white px-6 py-3.5">
					<Form.InputGroupAddon>
						<IconBox icon="lucide:search" />
					</Form.InputGroupAddon>
					<Form.InputPrimitive
						type="search"
						placeholder="Search service by name"
						className="text-[14px] placeholder:text-crediblis-grey-light-active"
					/>
				</Form.InputGroup>
			</header>

			<section className="flex flex-col gap-4">
				<h2 className="text-[20px] font-semibold">Explore Care</h2>

				<ForWithWrapper
					className="flex flex-col gap-6"
					each={exploreCareData}
					renderItem={(item) => <ExploreCard key={item.title} {...item} />}
				/>
			</section>
		</Main>
	);
}

function ExploreCard(props: (typeof exploreCareData)[number]) {
	const { description, image, isAvailableForBooking, title } = props;

	return (
		<Card.Root className="flex w-full flex-col gap-7 overflow-hidden rounded-[24px] bg-crediblis-white">
			<Card.Header className="h-[236px] w-full shrink-0">
				<ImageResponsive
					src={image}
					alt={title}
					width={380}
					height={235}
					className="size-full object-cover"
				/>
			</Card.Header>

			<Card.Content className="px-5.5 pb-5">
				<Card.Title className="leading-normal">{title}</Card.Title>
				<Card.Description className="mt-1 text-[14px]">{description}</Card.Description>
				<Button
					theme="primary-outline"
					size="full-width"
					disabled={!isAvailableForBooking}
					className="mt-6"
				>
					Book Appointment
				</Button>
			</Card.Content>
		</Card.Root>
	);
}
