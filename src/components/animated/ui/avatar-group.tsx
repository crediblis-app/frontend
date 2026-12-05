"use client";

import {
	AvatarGroup as AvatarGroupPrimitive,
	AvatarGroupTooltipArrow,
	AvatarGroupTooltip as AvatarGroupTooltipPrimitive,
} from "@animate-ui/react/primitives/avatar-group";
import { motion } from "motion/react";
import { cnMerge } from "@/lib/utils/cn";

function AvatarGroupRoot(props: React.ComponentProps<typeof AvatarGroupPrimitive>) {
	const { className, invertOverlap = true, ...restOfProps } = props;

	return (
		<AvatarGroupPrimitive
			className={cnMerge("-space-x-3", className)}
			invertOverlap={invertOverlap}
			{...restOfProps}
		/>
	);
}

// == Place it inside the avatar it labels; the group pairs them through context
function AvatarGroupTooltip(
	props: Omit<React.ComponentProps<typeof AvatarGroupTooltipPrimitive>, "asChild" | "children"> & {
		children: React.ReactNode;
		classNames?: {
			arrow?: string;
			base?: string;
		};
		layout?: "position" | "preserve-aspect" | "size" | boolean;
	}
) {
	const { children, className, classNames, layout = "preserve-aspect", ...restOfProps } = props;

	return (
		<AvatarGroupTooltipPrimitive
			className={cnMerge(
				"z-50 w-fit rounded-md bg-neutral-900 px-3 py-1.5 text-xs text-balance text-neutral-50",
				className,
				classNames?.base
			)}
			{...restOfProps}
		>
			<AvatarGroupTooltipArrow className={cnMerge("size-2.5 fill-neutral-900", classNames?.arrow)} />
			<motion.p layout={layout} className="whitespace-nowrap">
				{children}
			</motion.p>
		</AvatarGroupTooltipPrimitive>
	);
}

export { AvatarGroupRoot as Root, AvatarGroupTooltip as Tooltip };
