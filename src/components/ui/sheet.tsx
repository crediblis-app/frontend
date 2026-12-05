"use client";

import { Dialog as SheetPrimitive } from "@base-ui/react";
import { cnMerge } from "@/lib/utils/cn";
import { IconBox } from "../common/IconBox";
import { shadcnButtonVariants } from "./constants";

function SheetRoot(props: React.ComponentProps<typeof SheetPrimitive.Root>) {
	return <SheetPrimitive.Root data-slot="sheet-root" {...props} />;
}

function SheetTrigger(props: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
	return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

function SheetClose(props: React.ComponentProps<typeof SheetPrimitive.Close>) {
	return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
}

function SheetPortal(props: React.ComponentProps<typeof SheetPrimitive.Portal>) {
	return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />;
}

function SheetOverlay(props: React.ComponentProps<typeof SheetPrimitive.Backdrop>) {
	const { className, ...restOfProps } = props;

	return (
		<SheetPrimitive.Backdrop
			data-slot="sheet-overlay"
			className={cnMerge(
				`fixed inset-0 z-50 bg-black/10 transition-opacity duration-150 data-ending-style:opacity-0
				data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs`,
				className as string
			)}
			{...restOfProps}
		/>
	);
}

function SheetContent(
	props: React.ComponentProps<typeof SheetPrimitive.Popup> & {
		side?: "bottom" | "left" | "right" | "top";
		withCloseButton?: boolean;
	}
) {
	const { children, className, side = "right", withCloseButton = true, ...restOfProps } = props;

	return (
		<SheetPortal>
			<SheetOverlay />

			<SheetPrimitive.Popup
				data-slot="sheet-content"
				data-side={side}
				className={cnMerge(
					`fixed z-50 flex flex-col gap-4 bg-shadcn-popover bg-clip-padding text-sm
					text-shadcn-popover-foreground shadow-lg transition duration-200 ease-in-out
					data-ending-style:opacity-0 data-starting-style:opacity-0 data-[side=bottom]:inset-x-0
					data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:border-t
					data-[side=bottom]:data-ending-style:translate-y-10
					data-[side=bottom]:data-starting-style:translate-y-10 data-[side=left]:inset-y-0
					data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4
					data-[side=left]:data-ending-style:-translate-x-10
					data-[side=left]:data-starting-style:-translate-x-10 data-[side=right]:inset-y-0
					data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4
					data-[side=right]:data-ending-style:translate-x-10
					data-[side=right]:data-starting-style:translate-x-10 data-[side=top]:inset-x-0
					data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:border-b
					data-[side=top]:data-ending-style:-translate-y-10
					data-[side=top]:data-starting-style:-translate-y-10 data-[side=left]:sm:max-w-sm
					data-[side=right]:sm:max-w-sm`,
					className as string
				)}
				{...restOfProps}
			>
				{children}

				{withCloseButton && (
					<SheetPrimitive.Close
						className={shadcnButtonVariants({
							className: "absolute top-3 right-3",
							size: "icon-sm",
							variant: "ghost",
						})}
					>
						<IconBox icon="lucide:x" className="size-4" />
						<span className="sr-only">Close</span>
					</SheetPrimitive.Close>
				)}
			</SheetPrimitive.Popup>
		</SheetPortal>
	);
}

function SheetHeader(props: React.ComponentProps<"div">) {
	const { className, ...restOfProps } = props;

	return (
		<div
			data-slot="sheet-header"
			className={cnMerge("flex flex-col gap-0.5 p-4", className)}
			{...restOfProps}
		/>
	);
}

function SheetFooter(props: React.ComponentProps<"div">) {
	const { className, ...restOfProps } = props;

	return (
		<div
			data-slot="sheet-footer"
			className={cnMerge("mt-auto flex flex-col gap-2 p-4", className)}
			{...restOfProps}
		/>
	);
}

function SheetTitle(props: React.ComponentProps<typeof SheetPrimitive.Title>) {
	const { className, ...restOfProps } = props;

	return (
		<SheetPrimitive.Title
			data-slot="sheet-title"
			className={cnMerge("text-base font-medium text-shadcn-foreground", className as string)}
			{...restOfProps}
		/>
	);
}

function SheetDescription(props: React.ComponentProps<typeof SheetPrimitive.Description>) {
	const { className, ...restOfProps } = props;

	return (
		<SheetPrimitive.Description
			data-slot="sheet-description"
			className={cnMerge("text-sm text-shadcn-muted-foreground", className as string)}
			{...restOfProps}
		/>
	);
}

export {
	SheetRoot as Root,
	SheetTrigger as Trigger,
	SheetClose as Close,
	SheetContent as Content,
	SheetHeader as Header,
	SheetFooter as Footer,
	SheetTitle as Title,
	SheetDescription as Description,
};
