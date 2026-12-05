"use client";

import { Separator as SeparatorPrimitive } from "@base-ui/react";
import { cnMerge } from "@/lib/utils/cn";

function Separator(props: React.ComponentProps<typeof SeparatorPrimitive>) {
	const { className, orientation = "horizontal", ...restOfProps } = props;

	return (
		<SeparatorPrimitive
			data-slot="separator"
			orientation={orientation}
			className={cnMerge(
				`shrink-0 bg-shadcn-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px
				data-vertical:self-stretch`,
				className as string
			)}
			{...restOfProps}
		/>
	);
}

export { Separator };
