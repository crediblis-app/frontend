import { Link, type LinkComponentProps } from "@tanstack/react-router";
import { cnMerge } from "@/lib/utils/cn";

export function NavLink(props: LinkComponentProps) {
	return <Link {...props} />;
}

export function NavLinkEphemeral(props: LinkComponentProps) {
	const { className, ...restOfProps } = props;

	return <NavLink className={cnMerge("contents", className)} {...restOfProps} />;
}
