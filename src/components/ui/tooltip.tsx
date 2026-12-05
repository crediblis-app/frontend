"use client";

import { Tooltip as TooltipPrimitive } from "@base-ui/react";
import { cnMerge } from "@/lib/utils/cn";

export function TooltipContextProvider(props: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
	const { delay = 0, ...restOfProps } = props;

	const TooltipPrimitiveContextProvider = TooltipPrimitive.Provider;

	return <TooltipPrimitiveContextProvider data-slot="tooltip-provider" delay={delay} {...restOfProps} />;
}

function TooltipRoot(props: React.ComponentProps<typeof TooltipPrimitive.Root>) {
	return (
		<TooltipContextProvider>
			<TooltipPrimitive.Root data-slot="tooltip" {...props} />
		</TooltipContextProvider>
	);
}

function TooltipTrigger(props: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
	return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

function TooltipContent(
	props: Pick<
		React.ComponentProps<typeof TooltipPrimitive.Positioner>,
		"align" | "alignOffset" | "side" | "sideOffset"
	>
		& React.ComponentProps<typeof TooltipPrimitive.Popup> & {
			classNames?: { arrow?: string; base?: string };
		}
) {
	const {
		align = "center",
		alignOffset = 0,
		children,
		className,
		classNames,
		side = "top",
		sideOffset = 4,
		...restOfProps
	} = props;

	return (
		<TooltipPrimitive.Portal>
			<TooltipPrimitive.Positioner
				align={align}
				alignOffset={alignOffset}
				side={side}
				sideOffset={sideOffset}
				className="isolate z-50"
			>
				<TooltipPrimitive.Popup
					data-slot="tooltip-content"
					className={cnMerge(
						`z-50 w-fit origin-(--transform-origin) rounded-md bg-shadcn-primary px-3 py-1.5 text-xs
						text-balance text-shadcn-primary-foreground data-[side=bottom]:slide-in-from-top-2
						data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2
						data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0
						data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0
						data-closed:zoom-out-95`,
						className as string,
						classNames?.base
					)}
					{...restOfProps}
				>
					{children}
					<TooltipPrimitive.Arrow
						className={cnMerge(
							`z-50 size-2.5 translate-y-[calc(-50%-2px)] rotate-45 rounded-[2px] bg-shadcn-primary
							fill-shadcn-primary data-[side=bottom]:top-1 data-[side=left]:top-1/2!
							data-[side=left]:-right-1 data-[side=left]:-translate-y-1/2 data-[side=right]:top-1/2!
							data-[side=right]:-left-1 data-[side=right]:-translate-y-1/2
							data-[side=top]:-bottom-2.5`,
							classNames?.arrow
						)}
					/>
				</TooltipPrimitive.Popup>
			</TooltipPrimitive.Positioner>
		</TooltipPrimitive.Portal>
	);
}

export {
	TooltipRoot as Root,
	TooltipTrigger as Trigger,
	TooltipContent as Content,
	TooltipContextProvider as ContextProvider,
};
