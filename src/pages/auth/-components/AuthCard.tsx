function AuthCard(props: { children: React.ReactNode }) {
	const { children } = props;

	return (
		<div
			className="flex w-full max-w-[854px] flex-col rounded-[24px] bg-crediblis-white px-6 pt-11 pb-20
				lg:px-20 lg:py-[71px]"
		>
			{children}
		</div>
	);
}

export { AuthCard };
