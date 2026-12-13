import { tw } from "@zayne-labs/toolkit-core";
import { ForWithWrapper } from "@/components/common/for";
import type { NigeriaState } from "@/lib/constants/nigeria";
import type { Profession } from "@/lib/constants/professions";
import { cnJoin, cnMerge } from "@/lib/utils/cn";
import { formatDate } from "@/lib/utils/formatters";

type ProfessionalProfileDetailsProps = {
	className?: string;
	hideDateOfBirthOnMobile?: boolean;
	professional: {
		address: string;
		dateOfBirth: string;
		email: string;
		fullName: string;
		lgaOfResidence: string;
		licenseNumber: string;
		phoneNumber: string;
		profession: Profession;
		stateOfOrigin: NigeriaState;
		stateOfResidence: NigeriaState;
		yearsOfExperience?: number;
	};
};

const formatStateName = (state: NigeriaState) => {
	if (state === "Federal Capital Territory") {
		return state;
	}

	return `${state} State`;
};

function ProfessionalProfileDetails(props: ProfessionalProfileDetailsProps) {
	const { className, hideDateOfBirthOnMobile = false, professional } = props;

	const details = [
		{ className: tw`max-lg:col-span-2`, label: "Full Name", value: professional.fullName },
		{ className: tw`max-lg:col-span-2`, label: "Email Address", value: professional.email },
		{
			className: cnJoin("max-lg:col-span-2", hideDateOfBirthOnMobile && "max-lg:hidden"),
			label: "Date of Birth",
			value: formatDate(professional.dateOfBirth, "dd/MM/yyyy"),
		},
		{ label: "State of Origin", value: formatStateName(professional.stateOfOrigin) },
		{ label: "State of Residence", value: formatStateName(professional.stateOfResidence) },
		{ className: tw`max-lg:col-span-2`, label: "LGA of Residence", value: professional.lgaOfResidence },
		{ className: tw`col-span-2 lg:col-span-3`, label: "Resident Address", value: professional.address },
		{ label: "Phone Number", value: professional.phoneNumber },
		{ label: "License Number", value: professional.licenseNumber },
		...(professional.yearsOfExperience === undefined ?
			[]
		:	[
				{
					className: tw`max-lg:col-span-2`,
					label: "Years of Experience",
					value: `${professional.yearsOfExperience} Years`,
				},
			]),
		{
			className: tw`col-span-2 lg:col-span-1 lg:col-start-1`,
			label: "Profession",
			value: professional.profession,
		},
	];

	return (
		<ForWithWrapper
			className={cnMerge("grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-6", className)}
			each={details}
			renderItem={(detail) => (
				<li key={detail.label} className={cnMerge("flex flex-col gap-1 lg:gap-2", detail.className)}>
					<p className="text-[12px] lg:text-[16px]">{detail.label}</p>
					<p className="text-[14px]/5.5 font-medium text-crediblis-grey-dark-hover lg:text-[20px]/7">
						{detail.value}
					</p>
				</li>
			)}
		/>
	);
}

export { ProfessionalProfileDetails };
