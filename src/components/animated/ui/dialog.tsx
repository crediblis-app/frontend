"use client";

import { Dialog as DialogPrimitive } from "@animate-ui/react/primitives/base-ui";
import { createCustomContext, useControllableState } from "@zayne-labs/toolkit-react";
import type { DiscriminatedRenderProps } from "@zayne-labs/toolkit-react/utils";
import { useCallback, useMemo, useState } from "react";
import { IconBox } from "@/components/common/IconBox";
import { cnMerge } from "@/lib/utils/cn";

type ContextType = {
	isOpen: boolean;
	setIsOpen: (open: boolean) => void;
};

const [DialogStateContextProvider, useDialogStateContext] = createCustomContext<ContextType>();

function DialogRoot(props: React.ComponentProps<typeof DialogPrimitive.Root>) {
	const {
		defaultOpen: defaultOpenProp = false,
		handle: handleProp,
		onOpenChange: onOpenChangeProp,
		open: openProp,
		...restOfProps
	} = props;

	const [isOpen, setIsOpen] = useControllableState({
		defaultProp: defaultOpenProp,
		onChange: onOpenChangeProp,
		prop: openProp,
	});

	const [localHandle] = useState(() => DialogPrimitive.createHandle());

	const handle = handleProp ?? localHandle;

	const setIsOpenViaHandle = useCallback(
		(open: boolean) => {
			if (open) {
				handle.open(null);
				return;
			}

			handle.close();
		},
		[handle]
	);

	const contextValue = useMemo(
		() => ({ isOpen, setIsOpen: setIsOpenViaHandle }) satisfies ContextType,
		[isOpen, setIsOpenViaHandle]
	);

	return (
		<DialogStateContextProvider value={contextValue}>
			<DialogPrimitive.Root
				data-slot="dialog-root"
				{...restOfProps}
				handle={handle}
				open={isOpen}
				onOpenChange={setIsOpen}
			/>
		</DialogStateContextProvider>
	);
}

type RenderFn = (props: ContextType) => React.ReactNode;

function DialogContext(props: DiscriminatedRenderProps<RenderFn>) {
	const { children, render } = props;

	const dialogCtx = useDialogStateContext();

	const selectedRenderFn = typeof children === "function" ? children : render;

	return selectedRenderFn(dialogCtx);
}

function DialogOverlay(props: React.ComponentProps<typeof DialogPrimitive.Backdrop>) {
	const { className, ...restOfProps } = props;

	return (
		<DialogPrimitive.Backdrop
			className={cnMerge("fixed inset-0 z-50 bg-black/80", className as string)}
			{...restOfProps}
		/>
	);
}

function DialogContent(
	props: React.ComponentProps<typeof DialogPrimitive.Popup> & { withCloseButton?: boolean }
) {
	const { children, className, withCloseButton = true, ...restOfProps } = props;

	return (
		<DialogPrimitive.Portal>
			<DialogOverlay />

			<DialogPrimitive.Popup
				className={cnMerge(
					`fixed inset-0 z-50 m-auto grid h-fit w-full max-w-lg gap-4 border bg-shadcn-background p-6
					shadow-lg`,
					className as string
				)}
				{...restOfProps}
			>
				{children}

				{withCloseButton && (
					<DialogPrimitive.Close
						className="absolute top-4 right-4 rounded-xs opacity-70 ring-offset-shadcn-background
							hover:opacity-100 focus:ring-2 focus:ring-shadcn-ring focus:ring-offset-2
							focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none
							[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
					>
						<IconBox icon="lucide:x" />
						<span className="sr-only">Close</span>
					</DialogPrimitive.Close>
				)}
			</DialogPrimitive.Popup>
		</DialogPrimitive.Portal>
	);
}

function DialogHeader(props: React.ComponentProps<"div">) {
	const { className, ...restOfProps } = props;

	return (
		<div
			className={cnMerge("flex flex-col gap-1.5 text-center sm:text-left", className)}
			{...restOfProps}
		/>
	);
}

function DialogFooter(props: React.ComponentProps<"div">) {
	const { className, ...restOfProps } = props;

	return <div className={cnMerge("flex flex-col", className)} {...restOfProps} />;
}

function DialogTitle(props: React.ComponentProps<typeof DialogPrimitive.Title>) {
	const { className, ...restOfProps } = props;

	return (
		<DialogPrimitive.Title
			className={cnMerge("text-lg leading-none font-semibold tracking-tight", className as string)}
			{...restOfProps}
		/>
	);
}

function DialogDescription(props: React.ComponentProps<typeof DialogPrimitive.Description>) {
	const { className, ...restOfProps } = props;

	return (
		<DialogPrimitive.Description
			className={cnMerge("text-sm text-shadcn-muted-foreground", className as string)}
			{...restOfProps}
		/>
	);
}

export const Close = DialogPrimitive.Close;

export const Portal = DialogPrimitive.Portal;

export const Trigger = DialogPrimitive.Trigger;

export {
	DialogContent as Content,
	DialogContext as Context,
	DialogDescription as Description,
	DialogFooter as Footer,
	DialogHeader as Header,
	DialogOverlay as Overlay,
	DialogRoot as Root,
	DialogTitle as Title,
	useDialogStateContext,
};
