"use client";

import { Select as SelectPrimitive } from "@base-ui/react";
import { cnMerge } from "@/lib/utils/cn";
import { IconBox } from "../common/IconBox";

function SelectRoot(props: React.ComponentProps<typeof SelectPrimitive.Root>) {
	return <SelectPrimitive.Root data-slot="select-root" {...props} />;
}

function SelectGroup(props: React.ComponentProps<typeof SelectPrimitive.Group>) {
	return <SelectPrimitive.Group data-slot="select-group" {...props} />;
}

function SelectValue(props: React.ComponentProps<typeof SelectPrimitive.Value>) {
	return <SelectPrimitive.Value data-slot="select-value" {...props} />;
}

function SelectTrigger(
	props: React.ComponentProps<typeof SelectPrimitive.Trigger> & {
		classNames?: { base?: string; icon?: string };
		icon?: string;
		size?: "default" | "sm";
	}
) {
	const { children, className, classNames, icon, size = "default", ...restOfProps } = props;

	return (
		<SelectPrimitive.Trigger
			data-slot="select-trigger"
			className={cnMerge(
				`flex w-full items-center justify-between gap-2 rounded-md border border-transparent
				bg-shadcn-background px-3 py-2 text-sm whitespace-nowrap shadow-sm
				transition-[color,box-shadow] outline-none hover:shadow-md focus-visible:border-shadcn-ring
				focus-visible:ring-[3px] focus-visible:ring-shadcn-ring/50 disabled:cursor-not-allowed
				disabled:opacity-50 aria-invalid:border-shadcn-destructive
				aria-invalid:ring-shadcn-destructive/20 data-placeholder:text-shadcn-muted-foreground
				*:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex
				*:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2
				dark:aria-invalid:ring-shadcn-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0
				[&_svg:not([class*='size-'])]:size-4
				[&_svg:not([class*='text-'])]:text-shadcn-muted-foreground`,
				size === "sm" && "h-8",
				size === "default" && "h-9",
				className as string,
				classNames?.base
			)}
			{...restOfProps}
		>
			{children}

			{/* NOTE - IconBox as a child, not `render`: Select.Icon passes its default "▼" child to `render`, which clashes with IconBox's innerHTML */}
			<SelectPrimitive.Icon className="flex">
				<IconBox
					// eslint-disable-next-line ts-eslint/no-unnecessary-condition
					icon={(icon as never) ?? "lucide:chevron-down"}
					className={cnMerge("size-4 opacity-50", classNames?.icon)}
				/>
			</SelectPrimitive.Icon>
		</SelectPrimitive.Trigger>
	);
}

function SelectScrollUpButton(props: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
	const { className, ...restOfProps } = props;

	return (
		<SelectPrimitive.ScrollUpArrow
			data-slot="select-scroll-up-button"
			className={cnMerge(
				"top-0 flex w-full cursor-default items-center justify-center py-1",
				className as string
			)}
			{...restOfProps}
		>
			<IconBox icon="lucide:chevron-up" className="size-4" />
		</SelectPrimitive.ScrollUpArrow>
	);
}

function SelectScrollDownButton(props: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
	const { className, ...restOfProps } = props;

	return (
		<SelectPrimitive.ScrollDownArrow
			data-slot="select-scroll-down-button"
			className={cnMerge(
				"bottom-0 flex w-full cursor-default items-center justify-center py-1",
				className as string
			)}
			{...restOfProps}
		>
			<IconBox icon="lucide:chevron-down" className="size-4" />
		</SelectPrimitive.ScrollDownArrow>
	);
}

function SelectContent(
	props: Pick<
		React.ComponentProps<typeof SelectPrimitive.Positioner>,
		"align" | "alignItemWithTrigger" | "alignOffset" | "side" | "sideOffset"
	>
		& React.ComponentProps<typeof SelectPrimitive.Popup> & {
			classNames?: { base?: string; list?: string };
		}
) {
	const {
		align = "center",
		alignItemWithTrigger = false,
		alignOffset = 0,
		children,
		className,
		classNames,
		side = "bottom",
		sideOffset = 4,
		...restOfProps
	} = props;

	return (
		<SelectPrimitive.Portal>
			<SelectPrimitive.Positioner
				side={side}
				sideOffset={sideOffset}
				align={align}
				alignOffset={alignOffset}
				alignItemWithTrigger={alignItemWithTrigger}
				className="isolate z-50"
			>
				<SelectPrimitive.Popup
					data-slot="select-content"
					data-align-trigger={alignItemWithTrigger}
					className={cnMerge(
						`relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-32
						origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-md border
						border-transparent bg-shadcn-popover text-shadcn-popover-foreground shadow-xl
						shadow-black/20 data-[align-trigger=true]:animate-none
						data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2
						data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2
						data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out
						data-closed:fade-out-0 data-closed:zoom-out-95`,
						className as string,
						classNames?.base
					)}
					{...restOfProps}
				>
					<SelectScrollUpButton />

					<SelectPrimitive.List
						className={cnMerge("flex scroll-my-1 flex-col p-1", classNames?.list)}
					>
						{children}
					</SelectPrimitive.List>

					<SelectScrollDownButton />
				</SelectPrimitive.Popup>
			</SelectPrimitive.Positioner>
		</SelectPrimitive.Portal>
	);
}

function SelectLabel(props: React.ComponentProps<typeof SelectPrimitive.GroupLabel>) {
	const { className, ...restOfProps } = props;

	return (
		<SelectPrimitive.GroupLabel
			data-slot="select-label"
			className={cnMerge("px-2 py-1.5 text-xs text-shadcn-muted-foreground", className as string)}
			{...restOfProps}
		/>
	);
}

function SelectItem(
	props: React.ComponentProps<typeof SelectPrimitive.Item> & { withIndicator?: boolean }
) {
	const { children, className, withIndicator = true, ...restOfProps } = props;

	return (
		<SelectPrimitive.Item
			data-slot="select-item"
			className={cnMerge(
				`relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm
				outline-hidden select-none not-data-selected:data-highlighted:bg-shadcn-accent
				not-data-selected:data-highlighted:text-shadcn-accent-foreground
				data-selected:bg-shadcn-primary/10 data-selected:text-shadcn-primary
				data-selected:data-highlighted:bg-shadcn-primary/15 data-disabled:pointer-events-none
				data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0
				[&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-shadcn-muted-foreground
				*:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2`,
				className as string
			)}
			{...restOfProps}
		>
			{withIndicator && (
				<span className="absolute right-2 flex size-3.5 items-center justify-center">
					<SelectPrimitive.ItemIndicator>
						<IconBox icon="lucide:check" className="size-4" />
					</SelectPrimitive.ItemIndicator>
				</span>
			)}

			<SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
		</SelectPrimitive.Item>
	);
}

function SelectSeparator(props: React.ComponentProps<typeof SelectPrimitive.Separator>) {
	const { className, ...restOfProps } = props;

	return (
		<SelectPrimitive.Separator
			className={cnMerge("pointer-events-none -mx-1 my-1 h-px bg-shadcn-border", className as string)}
			{...restOfProps}
		/>
	);
}

export {
	SelectRoot as Root,
	SelectGroup as Group,
	SelectValue as Value,
	SelectContent as Content,
	SelectItem as Item,
	SelectLabel as Label,
	SelectScrollDownButton as ScrollDownButton,
	SelectScrollUpButton as ScrollUpButton,
	SelectSeparator as Separator,
	SelectTrigger as Trigger,
};
