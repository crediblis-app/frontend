import type { LinkComponentProps } from "@tanstack/react-router";
import { cnMerge } from "@/lib/utils/cn";
import { IconBox } from "./IconBox";
import { NavLink } from "./NavLink";

export function BackLink(props: LinkComponentProps) {
	const { className, ...restOfProps } = props;

	return (
		<NavLink
			className={cnMerge(
				`flex w-fit items-center gap-1 text-[14px] text-crediblis-grey-dark-hover hover:underline
				lg:text-[16px]`,
				className
			)}
			{...restOfProps}
		>
			<IconBox icon="lucide:arrow-left" className="size-4" />
			Back
		</NavLink>
	);
}
