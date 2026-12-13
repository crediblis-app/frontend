import { ForWithWrapper } from "@/components/common/for";
import { cnJoin } from "@/lib/utils/cn";

type AuthHeaderProps = {
	description: React.ReactNode;
	step?: { count: number; index: number };
	title: string;
};

function AuthHeader(props: AuthHeaderProps) {
	const { description, step, title } = props;

	return (
		<header className="flex flex-col gap-2">
			<h1 className="text-[20px] font-semibold lg:text-[32px]">{title}</h1>
			<p className="max-w-[438px] text-[14px] lg:text-[16px]">{description}</p>

			{step && (
				<div className="mt-4 flex flex-col gap-3 lg:mt-6">
					<p
						className="text-[14px] text-crediblis-grey-dark-hover lg:text-[16px]
							lg:text-crediblis-black"
					>
						Step {step.index + 1} of {step.count}
					</p>

					<ForWithWrapper
						as="div"
						aria-hidden={true}
						className="flex gap-2"
						each={step.count}
						renderItem={(index) => (
							<span
								key={index}
								className={cnJoin(
									"h-1.5 w-11 rounded-[60px] lg:h-2 lg:w-[88px] lg:rounded-[24px]",
									index <= step.index ? "bg-crediblis-teal-normal" : "bg-crediblis-grey-light"
								)}
							/>
						)}
					/>
				</div>
			)}
		</header>
	);
}

export { AuthHeader };
