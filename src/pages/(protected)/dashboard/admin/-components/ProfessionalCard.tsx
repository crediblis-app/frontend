import { tw } from "@zayne-labs/toolkit-core";
import { For } from "@/components/common/for";
import { ImageResponsive } from "@/components/common/Image";
import { Card } from "@/components/ui";
import type { Professional } from "../-constants/professionals";

type ProfessionalCardProps = {
	action?: React.ReactNode;
	professional: Professional;
};

function ProfessionalCard(props: ProfessionalCardProps) {
	const { action, professional } = props;

	const details = [
		{ className: tw`max-lg:col-span-2`, label: "Workplace", value: professional.workplace },
		{
			className: tw`max-lg:col-span-2`,
			label: "Work Experience",
			value: `${professional.experienceYears} years`,
		},
		{ label: "Location", value: professional.location },
		{ label: "Phone Number", value: professional.phoneNumber },
	];

	return (
		<Card.Root
			as="li"
			className="flex flex-col gap-6 rounded-[24px] bg-crediblis-white px-6 py-8 lg:grid
				lg:grid-cols-[1fr_auto] lg:items-center lg:gap-x-9 lg:px-[22px]"
		>
			<Card.Header className="flex items-center gap-3 lg:gap-4">
				<ImageResponsive
					src={professional.image}
					alt={professional.name}
					width={64}
					height={64}
					className="size-12 shrink-0 rounded-[12px] object-cover lg:size-16 lg:rounded-[16px]"
				/>

				<div className="flex flex-col gap-1">
					<Card.Title
						className="text-[16px] font-semibold text-crediblis-grey-dark-hover lg:text-[20px]
							lg:font-medium"
					>
						{professional.name}
					</Card.Title>
					<Card.Description className="text-[12px] lg:text-[14px]">
						{professional.profession}
					</Card.Description>
				</div>
			</Card.Header>

			{Boolean(action) && <div className="order-last lg:order-0">{action}</div>}

			<Card.Content
				as="div"
				className="grid grid-cols-[1fr_121px] gap-x-3 gap-y-4 border-t
					border-crediblis-grey-light-hover pt-6 lg:col-span-2"
			>
				<For
					each={details}
					renderItem={(detail) => (
						<div key={detail.label} className={detail.className}>
							<p className="text-[12px] lg:text-[14px]/5.5">{detail.label}</p>
							<p
								className="mt-0.5 text-[16px]/6.5 font-medium text-crediblis-grey-dark-hover
									lg:mt-0"
							>
								{detail.value}
							</p>
						</div>
					)}
				/>
			</Card.Content>
		</Card.Root>
	);
}

export { ProfessionalCard };
