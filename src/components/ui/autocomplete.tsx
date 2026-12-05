"use client";

import { Autocomplete as AutocompletePrimitive } from "@base-ui/react";
import { cnMerge } from "@/lib/utils/cn";
import { IconBox } from "../common/IconBox";
import { shadcnButtonVariants } from "./constants";
import { Form } from "./form";

function AutocompleteRoot<TItemValue>(props: AutocompletePrimitive.Root.Props<TItemValue>) {
	return (
		<AutocompletePrimitive.Root
			data-slot="autocomplete-root"
			{...(props as Omit<typeof props, "items">)}
		/>
	);
}

function AutocompleteValue(props: React.ComponentProps<typeof AutocompletePrimitive.Value>) {
	return <AutocompletePrimitive.Value data-slot="autocomplete-value" {...props} />;
}

function AutocompleteIcon(props: React.ComponentProps<typeof AutocompletePrimitive.Icon>) {
	const { children, className, ...restOfProps } = props;

	return (
		<AutocompletePrimitive.Icon
			data-slot="autocomplete-icon"
			className={cnMerge(
				`size-4 shrink-0 text-shadcn-muted-foreground transition-transform duration-200
				group-data-popup-open:rotate-180 [&_svg]:pointer-events-none [&_svg]:size-4`,
				className as string
			)}
			{...restOfProps}
		>
			{children ?? <IconBox icon="lucide:chevron-down" />}
		</AutocompletePrimitive.Icon>
	);
}

function AutocompleteTrigger(props: React.ComponentProps<typeof AutocompletePrimitive.Trigger>) {
	const { children, className, ...restOfProps } = props;

	return (
		<AutocompletePrimitive.Trigger
			data-slot="autocomplete-trigger"
			className={cnMerge("group [&_svg:not([class*='size-'])]:size-4", className as string)}
			{...restOfProps}
		>
			{children}
			<AutocompleteIcon />
		</AutocompletePrimitive.Trigger>
	);
}

function AutocompleteClear(props: React.ComponentProps<typeof AutocompletePrimitive.Clear>) {
	const { className, ...restOfProps } = props;

	return (
		<AutocompletePrimitive.Clear
			data-slot="autocomplete-clear"
			render={
				<button
					type="button"
					className={shadcnButtonVariants({ size: "icon-xs", variant: "ghost" })}
				/>
			}
			className={className}
			{...restOfProps}
		>
			<IconBox icon="lucide:x" className="pointer-events-none" />
		</AutocompletePrimitive.Clear>
	);
}

function AutocompleteInput(
	props: React.ComponentProps<typeof AutocompletePrimitive.Input> & {
		startAddon?: React.ReactNode;
		withClear?: boolean;
		withTrigger?: boolean;
	}
) {
	const {
		children,
		className,
		disabled = false,
		startAddon,
		withClear = false,
		withTrigger = false,
		...restOfProps
	} = props;

	return (
		<Form.InputGroup
			className={cnMerge(
				`h-9 w-auto rounded-md border border-shadcn-input bg-transparent px-3
				transition-[color,box-shadow] focus-within:border-shadcn-ring focus-within:ring-[3px]
				focus-within:ring-shadcn-ring/50 has-aria-invalid:border-shadcn-destructive
				has-aria-invalid:ring-[3px] has-aria-invalid:ring-shadcn-destructive/20`,
				className as string
			)}
		>
			{Boolean(startAddon) && (
				<Form.InputGroupAddon
					className="text-shadcn-muted-foreground [&_svg:not([class*='size-'])]:size-4"
				>
					{startAddon}
				</Form.InputGroupAddon>
			)}
			<AutocompletePrimitive.Input
				render={<Form.InputPrimitive disabled={disabled} className="[font-size:inherit]" />}
				{...restOfProps}
			/>
			<Form.InputGroupAddon>
				{withTrigger && (
					<AutocompleteTrigger
						data-slot="input-group-button"
						className="group-has-data-[slot=autocomplete-clear]/input-group:hidden
							data-pressed:bg-transparent"
						disabled={disabled}
						render={
							<button
								type="button"
								className={shadcnButtonVariants({ size: "icon-xs", variant: "ghost" })}
							/>
						}
					/>
				)}
				{withClear && <AutocompleteClear disabled={disabled} />}
			</Form.InputGroupAddon>
			{children}
		</Form.InputGroup>
	);
}

function AutocompleteContent(
	props: Pick<React.ComponentProps<typeof AutocompletePrimitive.Portal>, "container">
		& Pick<
			React.ComponentProps<typeof AutocompletePrimitive.Positioner>,
			"align" | "alignOffset" | "anchor" | "side" | "sideOffset"
		>
		& React.ComponentProps<typeof AutocompletePrimitive.Popup>
) {
	const {
		align = "start",
		alignOffset = 0,
		anchor,
		className,
		container,
		side = "bottom",
		sideOffset = 6,
		...restOfProps
	} = props;

	return (
		<AutocompletePortal container={container}>
			<AutocompletePositioner
				side={side}
				sideOffset={sideOffset}
				align={align}
				alignOffset={alignOffset}
				anchor={anchor}
				className="isolate z-50"
			>
				<AutocompletePrimitive.Popup
					data-slot="autocomplete-content"
					className={cnMerge(
						`group/autocomplete-content relative max-h-(--available-height) w-(--anchor-width)
						max-w-(--available-width) origin-(--transform-origin) overflow-hidden rounded-lg
						bg-shadcn-popover text-shadcn-popover-foreground shadow-md ring-1
						ring-shadcn-foreground/10 duration-100 data-[side=bottom]:slide-in-from-top-2
						data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2
						data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0
						data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0
						data-closed:zoom-out-95`,
						className as string
					)}
					{...restOfProps}
				/>
			</AutocompletePositioner>
		</AutocompletePortal>
	);
}

function AutocompletePortal(props: React.ComponentProps<typeof AutocompletePrimitive.Portal>) {
	return <AutocompletePrimitive.Portal data-slot="autocomplete-portal" {...props} />;
}

function AutocompletePositioner(props: React.ComponentProps<typeof AutocompletePrimitive.Positioner>) {
	return <AutocompletePrimitive.Positioner data-slot="autocomplete-positioner" {...props} />;
}

function AutocompleteBackdrop(props: React.ComponentProps<typeof AutocompletePrimitive.Backdrop>) {
	return <AutocompletePrimitive.Backdrop data-slot="autocomplete-backdrop" {...props} />;
}

function AutocompleteList(props: React.ComponentProps<typeof AutocompletePrimitive.List>) {
	const { className, ...restOfProps } = props;

	return (
		<AutocompletePrimitive.List
			data-slot="autocomplete-list"
			className={cnMerge(
				`no-scrollbar max-h-[min(--spacing(72),var(--available-height))] scroll-py-1 overflow-y-auto
				overscroll-contain p-1 data-empty:p-0`,
				className as string
			)}
			{...restOfProps}
		/>
	);
}

function AutocompleteItem(props: React.ComponentProps<typeof AutocompletePrimitive.Item>) {
	const { className, ...restOfProps } = props;

	return (
		<AutocompletePrimitive.Item
			data-slot="autocomplete-item"
			className={cnMerge(
				`relative flex w-full cursor-default items-center gap-2 rounded-md px-2 py-1.5 text-sm
				outline-hidden select-none data-highlighted:bg-shadcn-accent
				data-highlighted:text-shadcn-accent-foreground data-disabled:pointer-events-none
				data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0
				[&_svg:not([class*='size-'])]:size-4`,
				className as string
			)}
			{...restOfProps}
		/>
	);
}

function AutocompleteRow(props: React.ComponentProps<typeof AutocompletePrimitive.Row>) {
	return <AutocompletePrimitive.Row data-slot="autocomplete-row" {...props} />;
}

function AutocompleteGroup(props: React.ComponentProps<typeof AutocompletePrimitive.Group>) {
	const { className, ...restOfProps } = props;

	return (
		<AutocompletePrimitive.Group data-slot="autocomplete-group" className={className} {...restOfProps} />
	);
}

function AutocompleteLabel(props: React.ComponentProps<typeof AutocompletePrimitive.GroupLabel>) {
	const { className, ...restOfProps } = props;

	return (
		<AutocompletePrimitive.GroupLabel
			data-slot="autocomplete-label"
			className={cnMerge("px-2 py-1.5 text-xs text-shadcn-muted-foreground", className as string)}
			{...restOfProps}
		/>
	);
}

function AutocompleteCollection(props: React.ComponentProps<typeof AutocompletePrimitive.Collection>) {
	return <AutocompletePrimitive.Collection data-slot="autocomplete-collection" {...props} />;
}

function AutocompleteEmpty(props: React.ComponentProps<typeof AutocompletePrimitive.Empty>) {
	const { className, ...restOfProps } = props;

	return (
		<AutocompletePrimitive.Empty
			data-slot="autocomplete-empty"
			className={cnMerge(
				`hidden w-full justify-center py-2 text-center text-sm text-shadcn-muted-foreground
				group-data-empty/autocomplete-content:flex`,
				className as string
			)}
			{...restOfProps}
		/>
	);
}

function AutocompleteStatus(props: React.ComponentProps<typeof AutocompletePrimitive.Status>) {
	const { className, ...restOfProps } = props;

	return (
		<AutocompletePrimitive.Status
			data-slot="autocomplete-status"
			className={cnMerge(
				"flex items-center gap-2 px-2 py-1.5 text-sm text-shadcn-muted-foreground empty:p-0",
				className as string
			)}
			{...restOfProps}
		/>
	);
}

function AutocompleteSeparator(props: React.ComponentProps<typeof AutocompletePrimitive.Separator>) {
	const { className, ...restOfProps } = props;

	return (
		<AutocompletePrimitive.Separator
			data-slot="autocomplete-separator"
			className={cnMerge("-mx-1 my-1 h-px bg-shadcn-border", className as string)}
			{...restOfProps}
		/>
	);
}

const useAutocompleteFilter = AutocompletePrimitive.useFilter;

const useAutocompleteFilteredItems = AutocompletePrimitive.useFilteredItems;

export {
	AutocompleteBackdrop as Backdrop,
	AutocompleteClear as Clear,
	AutocompleteCollection as Collection,
	AutocompleteContent as Content,
	AutocompleteEmpty as Empty,
	AutocompleteGroup as Group,
	AutocompleteIcon as Icon,
	AutocompleteInput as Input,
	AutocompleteItem as Item,
	AutocompleteLabel as Label,
	AutocompleteList as List,
	AutocompletePortal as Portal,
	AutocompletePositioner as Positioner,
	AutocompleteRoot as Root,
	AutocompleteRow as Row,
	AutocompleteSeparator as Separator,
	AutocompleteStatus as Status,
	AutocompleteTrigger as Trigger,
	AutocompleteValue as Value,
	useAutocompleteFilter,
	useAutocompleteFilteredItems,
};
