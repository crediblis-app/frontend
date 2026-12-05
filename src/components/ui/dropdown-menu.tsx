"use client";

import { Menu as DropdownMenuPrimitive } from "@base-ui/react";
import { cnMerge } from "@/lib/utils/cn";
import { IconBox } from "../common/IconBox";

function DropdownMenuRoot(props: React.ComponentProps<typeof DropdownMenuPrimitive.Root>) {
	return <DropdownMenuPrimitive.Root data-slot="dropdown-menu" {...props} />;
}

function DropdownMenuPortal(props: React.ComponentProps<typeof DropdownMenuPrimitive.Portal>) {
	return <DropdownMenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />;
}

function DropdownMenuTrigger(props: React.ComponentProps<typeof DropdownMenuPrimitive.Trigger>) {
	return <DropdownMenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />;
}

function DropdownMenuContent(
	props: Pick<
		React.ComponentProps<typeof DropdownMenuPrimitive.Positioner>,
		"align" | "alignOffset" | "side" | "sideOffset"
	>
		& React.ComponentProps<typeof DropdownMenuPrimitive.Popup>
) {
	const {
		align = "start",
		alignOffset = 0,
		className,
		side = "bottom",
		sideOffset = 4,
		...restOfProps
	} = props;

	return (
		<DropdownMenuPortal>
			<DropdownMenuPrimitive.Positioner
				align={align}
				alignOffset={alignOffset}
				side={side}
				sideOffset={sideOffset}
				className="isolate z-50 outline-none"
			>
				<DropdownMenuPrimitive.Popup
					data-slot="dropdown-menu-content"
					className={cnMerge(
						`z-50 max-h-(--available-height) min-w-32 origin-(--transform-origin) overflow-x-hidden
						overflow-y-auto rounded-md border border-transparent bg-shadcn-popover p-1
						text-shadcn-popover-foreground shadow-xl shadow-black/20 outline-none
						data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2
						data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2
						data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out
						data-closed:overflow-hidden data-closed:fade-out-0 data-closed:zoom-out-95`,
						className as string
					)}
					{...restOfProps}
				/>
			</DropdownMenuPrimitive.Positioner>
		</DropdownMenuPortal>
	);
}

function DropdownMenuGroup({ ...props }: React.ComponentProps<typeof DropdownMenuPrimitive.Group>) {
	return <DropdownMenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />;
}

function DropdownMenuItem(
	props: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & {
		inset?: boolean;
		variant?: "default" | "destructive";
	}
) {
	const { className, inset, variant, ...restOfProps } = props;

	return (
		<DropdownMenuPrimitive.Item
			data-slot="dropdown-menu-item"
			data-variant={variant}
			className={cnMerge(
				`relative flex items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none
				focus:bg-shadcn-accent focus:text-shadcn-accent-foreground
				data-[variant=destructive]:text-shadcn-destructive
				data-[variant=destructive]:focus:bg-shadcn-destructive/10
				data-[variant=destructive]:focus:text-shadcn-destructive
				dark:data-[variant=destructive]:focus:bg-shadcn-destructive/20
				data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none
				[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4
				[&_svg:not([class*='text-'])]:text-shadcn-muted-foreground
				data-[variant=destructive]:*:[svg]:text-shadcn-destructive!`,
				inset && "pl-8",
				className as string
			)}
			{...restOfProps}
		/>
	);
}

function DropdownMenuCheckboxItem(
	props: React.ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem> & { withIndicator?: boolean }
) {
	const { checked, children, className, withIndicator = true, ...restOfProps } = props;

	return (
		<DropdownMenuPrimitive.CheckboxItem
			data-slot="dropdown-menu-checkbox-item"
			className={cnMerge(
				`relative flex items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden
				select-none focus:bg-shadcn-accent focus:text-shadcn-accent-foreground
				data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none
				[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`,
				className as string
			)}
			checked={checked}
			{...restOfProps}
		>
			{withIndicator && (
				<span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
					<DropdownMenuPrimitive.CheckboxItemIndicator>
						<IconBox icon="radix-icons:check" className="size-4" />
					</DropdownMenuPrimitive.CheckboxItemIndicator>
				</span>
			)}
			{children}
		</DropdownMenuPrimitive.CheckboxItem>
	);
}

function DropdownMenuRadioGroup(props: React.ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>) {
	return <DropdownMenuPrimitive.RadioGroup data-slot="dropdown-menu-radio-group" {...props} />;
}

function DropdownMenuRadioItem(
	props: React.ComponentProps<typeof DropdownMenuPrimitive.RadioItem> & { withIndicator?: boolean }
) {
	const { children, className, withIndicator = true, ...restOfProps } = props;

	return (
		<DropdownMenuPrimitive.RadioItem
			className={cnMerge(
				`relative flex items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden
				select-none focus:bg-shadcn-accent focus:text-shadcn-accent-foreground
				data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none
				[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`,
				className as string
			)}
			{...restOfProps}
		>
			{withIndicator && (
				<span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
					<DropdownMenuPrimitive.RadioItemIndicator>
						<IconBox icon="radix-icons:dot-filled" className="size-4 fill-current" />
					</DropdownMenuPrimitive.RadioItemIndicator>
				</span>
			)}

			{children}
		</DropdownMenuPrimitive.RadioItem>
	);
}

function DropdownMenuLabel(
	props: React.ComponentProps<typeof DropdownMenuPrimitive.GroupLabel> & { inset?: boolean }
) {
	const { className, inset, ...restOfProps } = props;

	return (
		<DropdownMenuPrimitive.GroupLabel
			data-slot="dropdown-menu-label"
			className={cnMerge("px-2 py-1.5 text-sm font-medium", inset && "pl-8", className as string)}
			{...restOfProps}
		/>
	);
}

function DropdownMenuSeparator(props: React.ComponentProps<typeof DropdownMenuPrimitive.Separator>) {
	const { className, ...restOfProps } = props;

	return (
		<DropdownMenuPrimitive.Separator
			data-slot="dropdown-menu-separator"
			className={cnMerge("-mx-1 my-1 h-px bg-shadcn-border", className as string)}
			{...restOfProps}
		/>
	);
}

function DropdownMenuShortcut({ className, ...restOfProps }: React.HTMLAttributes<HTMLSpanElement>) {
	return (
		<span
			data-slot="dropdown-menu-shortcut"
			className={cnMerge("ml-auto text-xs tracking-widest text-shadcn-muted-foreground", className)}
			{...restOfProps}
		/>
	);
}

function DropdownMenuSubRoot(props: React.ComponentProps<typeof DropdownMenuPrimitive.SubmenuRoot>) {
	return <DropdownMenuPrimitive.SubmenuRoot data-slot="dropdown-menu-sub-root" {...props} />;
}

function DropdownMenuSubTrigger(
	props: React.ComponentProps<typeof DropdownMenuPrimitive.SubmenuTrigger> & { inset?: boolean }
) {
	const { children, className, inset, ...restOfProps } = props;

	return (
		<DropdownMenuPrimitive.SubmenuTrigger
			data-slot="dropdown-menu-sub-trigger"
			className={cnMerge(
				`flex items-center rounded-sm px-2 py-1.5 text-sm outline-hidden select-none
				focus:bg-shadcn-accent focus:text-shadcn-accent-foreground data-popup-open:bg-shadcn-accent
				data-popup-open:text-shadcn-accent-foreground`,
				inset && "pl-8",
				className as string
			)}
			{...restOfProps}
		>
			{children}
			<IconBox icon="radix-icons:chevron-right" className="ml-auto size-4" />
		</DropdownMenuPrimitive.SubmenuTrigger>
	);
}

function DropdownMenuSubContent(props: React.ComponentProps<typeof DropdownMenuContent>) {
	const { align = "start", alignOffset = -3, side = "right", sideOffset = 0, ...restOfProps } = props;

	return (
		<DropdownMenuContent
			data-slot="dropdown-menu-sub-content"
			align={align}
			alignOffset={alignOffset}
			side={side}
			sideOffset={sideOffset}
			{...restOfProps}
		/>
	);
}

export {
	DropdownMenuCheckboxItem as CheckboxItem,
	DropdownMenuContent as Content,
	DropdownMenuGroup as Group,
	DropdownMenuItem as Item,
	DropdownMenuLabel as Label,
	DropdownMenuPortal as Portal,
	DropdownMenuRadioGroup as RadioGroup,
	DropdownMenuRadioItem as RadioItem,
	DropdownMenuRoot as Root,
	DropdownMenuSeparator as Separator,
	DropdownMenuShortcut as Shortcut,
	DropdownMenuSubRoot as SubRoot,
	DropdownMenuSubContent as SubContent,
	DropdownMenuSubTrigger as SubTrigger,
	DropdownMenuTrigger as Trigger,
};
