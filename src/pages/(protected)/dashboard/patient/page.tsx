import { createFileRoute } from "@tanstack/react-router";
import {
	consultation,
	maternity,
	nursing,
	paediatric,
	physiotherapy,
	surgical,
} from "@/assets/images/patient";
import { ForWithWrapper } from "@/components/common/for";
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
		isAvailableForBooking: true,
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
	{
		description: "Children's illnesses, growth and development, immunisation and routine health checks.",
		image: paediatric,
		isAvailableForBooking: false,
		title: "Paediatric Care",
	},
	{
		description: "Antenatal care, and postnatal care.",
		image: maternity,
		isAvailableForBooking: false,
		title: "Maternity Care",
	},
	{
		description: "Surgical consultations, pre-operative assessments and post-operative follow-up.",
		image: surgical,
		isAvailableForBooking: false,
		title: "Surgical Care",
	},
];

function PatientHomePage() {
	return (
		<Main className="gap-6">
			<header>
				<Form.InputGroup className="rounded-[60px] bg-crediblis-white px-6 py-3.5">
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
				<h2 className="text-[20px] font-semibold lg:text-[24px]">Explore Care</h2>

				<ForWithWrapper
					className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-8"
					each={exploreCareData}
					renderItem={(item) => <ExploreCard key={item.title} {...item} />}
				/>

				<Button theme="secondary-outline" className="mt-4 self-center">
					Load more service
				</Button>
			</section>
		</Main>
	);
}

function ExploreCard(props: (typeof exploreCareData)[number]) {
	const { description, image, isAvailableForBooking, title } = props;

	return (
		<Card.Root
			as="li"
			className="flex w-full flex-col gap-7 overflow-hidden rounded-[24px] bg-crediblis-white lg:gap-5"
		>
			<Card.Header className="h-[236px] w-full shrink-0 lg:h-[172px]">
				<ImageResponsive
					src={image}
					alt={title}
					width={380}
					height={235}
					className="size-full object-cover"
				/>
			</Card.Header>

			<Card.Content className="flex grow flex-col gap-6 px-6 pb-5">
				<header className="flex flex-col gap-1">
					<Card.Title className="leading-normal lg:text-[24px]">{title}</Card.Title>
					<Card.Description className="text-[14px] lg:text-[16px]/7">{description}</Card.Description>
				</header>

				<Button
					theme={isAvailableForBooking ? "primary-outline" : "secondary-outline"}
					size="full-width"
					disabled={!isAvailableForBooking}
					className="mt-auto"
				>
					Book Appointment
				</Button>
			</Card.Content>
		</Card.Root>
	);
}
