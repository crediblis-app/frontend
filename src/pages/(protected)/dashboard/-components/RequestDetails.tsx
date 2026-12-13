import { For, ForWithWrapper } from "@/components/common/for";
import { cnJoin } from "@/lib/utils/cn";
import { formatDate } from "@/lib/utils/formatters";

type RequestDetailsProps = {
	children?: React.ReactNode;
	hideSexAndAgeOnMobile?: boolean;
	phoneNumber?: string;
	request: {
		age: number;
		concern: string;
		date: string;
		location: string;
		patientName: string;
		phoneNumber: string;
		preferredWorker: string;
		service: string;
		sex: string;
	};
};

function RequestDetails(props: RequestDetailsProps) {
	const { children, hideSexAndAgeOnMobile = false, phoneNumber, request } = props;

	const summaryDetails = [
		{ label: "Phone number", value: phoneNumber ?? request.phoneNumber },
		{ label: "Location", value: request.location },
		{
			className: cnJoin(hideSexAndAgeOnMobile && "max-lg:hidden"),
			label: "Sex and Age",
			value: `${request.sex}, ${request.age}`,
		},
	];

	const requestDetails = [
		{ label: "Request", value: request.service },
		{ label: "Preferred healthcare worker", value: request.preferredWorker },
		{ label: "Reported Concern", value: request.concern },
	];

	return (
		<section className="flex flex-col rounded-[24px] bg-crediblis-white px-7 py-10 lg:px-13 lg:py-12">
			<header className="flex items-center justify-between gap-4">
				<h2 className="text-[16px] font-semibold lg:text-[24px]">{request.patientName}</h2>
				<time dateTime={request.date} className="shrink-0 text-[12px] lg:text-[16px]">
					{formatDate(request.date, "d MMM yyyy")}
				</time>
			</header>

			<div className="mt-6 flex flex-col gap-4 lg:mt-8 lg:gap-6">
				<ForWithWrapper
					as="div"
					className="flex flex-wrap justify-between gap-4"
					each={summaryDetails}
					renderItem={(detail) => <RequestDetail key={detail.label} {...detail} />}
				/>

				<For
					each={requestDetails}
					renderItem={(detail) => <RequestDetail key={detail.label} {...detail} />}
				/>
			</div>

			{children}
		</section>
	);
}

function RequestDetail(props: { className?: string; label: string; value: string }) {
	const { className, label, value } = props;

	return (
		<div className={cnJoin("flex flex-col gap-1 lg:gap-2", className)}>
			<p className="text-[12px] lg:text-[16px]">{label}</p>
			<p className="text-[14px]/5.5 font-medium text-crediblis-grey-dark-hover lg:text-[20px]/7">
				{value}
			</p>
		</div>
	);
}

export { RequestDetails };
