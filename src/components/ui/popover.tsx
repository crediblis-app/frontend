"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react";
import { cnMerge } from "@/lib/utils/cn";

function PopoverRoot(props: React.ComponentProps<typeof PopoverPrimitive.Root>) {
	return <PopoverPrimitive.Root data-slot="popover-root" {...props} />;
}

function PopoverTrigger(props: React.ComponentProps<typeof PopoverPrimitive.Trigger>) {
	return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}

function PopoverContent(
	props: Pick<
		React.ComponentProps<typeof PopoverPrimitive.Positioner>,
		"align" | "alignOffset" | "anchor" | "side" | "sideOffset"
	>
		& React.ComponentProps<typeof PopoverPrimitive.Popup>
) {
	const {
		align = "center",
		alignOffset = 0,
		anchor,
		className,
		side = "bottom",
		sideOffset = 4,
		...restOfProps
	} = props;

	return (
		<PopoverPrimitive.Portal>
			<PopoverPrimitive.Positioner
				align={align}
				alignOffset={alignOffset}
				anchor={anchor}
				side={side}
				sideOffset={sideOffset}
				className="isolate z-50"
			>
				<PopoverPrimitive.Popup
					data-slot="popover-content"
					className={cnMerge(
						`z-50 w-72 origin-(--transform-origin) rounded-md border border-transparent
						bg-shadcn-popover p-4 text-shadcn-popover-foreground shadow-xl shadow-black/20
						outline-hidden data-[side=bottom]:slide-in-from-top-2
						data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2
						data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0
						data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0
						data-closed:zoom-out-95`,
						className as string
					)}
					{...restOfProps}
				/>
			</PopoverPrimitive.Positioner>
		</PopoverPrimitive.Portal>
	);
}

export { PopoverRoot as Root, PopoverContent as Content, PopoverTrigger as Trigger };
