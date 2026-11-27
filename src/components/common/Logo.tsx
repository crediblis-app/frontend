import { cnMerge } from "@/lib/utils/cn";
import { NavLink } from "./NavLink";

// TODO - Swap the text wordmark for the logo asset once the design has one
function Logo(props: { as?: "div" | "link"; children?: React.ReactNode; className?: string }) {
	const { as = "link", children, className } = props;

	const classes = cnMerge("text-[18px] font-semibold text-crediblis-grey-dark-hover", className);

	if (as === "div") {
		return (
			<div className={classes}>
				Crediblis
				{children}
			</div>
		);
	}

	return (
		<NavLink to="/" className={classes}>
			Crediblis
			{children}
		</NavLink>
	);
}

export { Logo };
