type DashboardHeaderProps = {
	description: string;
	title: string;
};

function DashboardHeader(props: DashboardHeaderProps) {
	const { description, title } = props;

	return (
		<header className="rounded-[12px] bg-crediblis-white px-6 py-2 lg:px-12 lg:py-6.5">
			<h1 className="text-[22px] font-semibold lg:text-[32px]">{title}</h1>
			<p className="text-[14px] lg:text-[16px]">{description}</p>
		</header>
	);
}

export { DashboardHeader };
