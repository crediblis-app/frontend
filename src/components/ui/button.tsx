"use client";

import type { InferProps, PolymorphicPropsStrict } from "@zayne-labs/toolkit-react/utils";
import type { Prettify } from "@zayne-labs/toolkit-type-helpers";
import { tv, type VariantProps } from "tailwind-variants";
import { Slot } from "@/components/common/slot";
import { cnJoin } from "@/lib/utils/cn";
import { SpinnerIcon } from "../icons/SpinnerIcon";

export type ButtonProps = InferProps<"button">
	& Prettify<
		VariantProps<typeof buttonVariants> & {
			asChild?: boolean;
			unstyled?: boolean;
		}
	>;

const buttonVariants = tv({
	base: `flex w-fit items-center justify-center gap-2 rounded-full border border-transparent text-[14px]
	font-medium select-none focus-visible:outline-2 focus-visible:outline-offset-2
	focus-visible:outline-crediblis-teal-normal lg:text-[16px]`,

	compoundVariants: [
		{
			className: "relative",
			isLoading: true,
			loadingStyle: "replace-content",
		},
		{
			className: "gap-1.5",
			isLoading: true,
			loadingStyle: "side-by-side",
		},
		{
			className: "active:scale-[0.97]",
			disabled: false,
			isDisabled: false,
			isLoading: false,
			withInteractions: true,
		},
		{
			className: `hover:bg-crediblis-teal-normal-hover
			hover:shadow-[0_4px_12px_-2px_hsl(180,73%,38%,0.35)] active:bg-crediblis-teal-normal-active
			active:shadow-none`,
			disabled: false,
			isDisabled: false,
			isLoading: false,
			theme: "primary",
			withInteractions: true,
		},
		{
			className: "hover:bg-crediblis-teal-light-hover active:bg-crediblis-teal-light-active",
			disabled: false,
			isDisabled: false,
			isLoading: false,
			theme: ["primary-light", "primary-outline"],
			withInteractions: true,
		},
		{
			className: "hover:bg-crediblis-teal-light active:bg-crediblis-teal-light-hover",
			disabled: false,
			isDisabled: false,
			isLoading: false,
			theme: "primary-ghost",
			withInteractions: true,
		},
		{
			// == Hover previews the selected (primary-outline) state, since these pick a service, worker or reason
			className: `hover:border-crediblis-teal-normal/60 hover:text-crediblis-teal-normal
			active:bg-crediblis-teal-light`,
			disabled: false,
			isDisabled: false,
			isLoading: false,
			theme: "secondary-outline",
			withInteractions: true,
		},
		{
			className: "hover:bg-crediblis-red/10 active:bg-crediblis-red/15",
			disabled: false,
			isDisabled: false,
			isLoading: false,
			theme: "destructive",
			withInteractions: true,
		},
	],

	defaultVariants: {
		size: "medium",
		theme: "primary",
	},

	variants: {
		disabled: {
			true: "cursor-not-allowed opacity-60",
		},

		isDisabled: {
			true: "cursor-not-allowed",
		},

		isLoading: {
			true: "",
		},

		loadingStyle: {
			"replace-content": "",
			"side-by-side": "",
		},

		size: {
			"full-width": "h-[56px] w-full px-6",

			medium: "h-12 shrink-0 px-6",

			none: "",

			small: "h-9 shrink-0 px-5 text-[12px]",
		},

		theme: {
			destructive: "text-crediblis-red",

			none: "",

			primary: "bg-crediblis-teal-normal text-crediblis-white",

			"primary-ghost": "bg-transparent text-crediblis-teal-normal",

			"primary-light": "bg-crediblis-teal-light text-crediblis-teal-normal",

			"primary-outline":
				"border-crediblis-teal-normal bg-crediblis-teal-light text-crediblis-teal-normal",

			"secondary-outline":
				"border-crediblis-grey-light-active bg-crediblis-white text-crediblis-grey-normal",
		},

		withInteractions: {
			true: "transition-[background-color,border-color,color,box-shadow,scale] duration-200 ease-out",
		},
	},
});

function Button<TElement extends React.ElementType = "button">(
	props: PolymorphicPropsStrict<TElement, ButtonProps>
) {
	const {
		as: Element = "button",
		asChild,
		children,
		className,
		isDisabled = false,
		disabled = isDisabled,
		isLoading = false,
		loadingStyle = "replace-content",
		size,
		theme,
		type = "button",
		unstyled,
		withInteractions = true,
		...restOfProps
	} = props;

	const Component = asChild ? Slot.Root : Element;

	const BTN_CLASSES =
		!unstyled ?
			buttonVariants({
				className,
				disabled,
				isDisabled,
				isLoading,
				loadingStyle,
				size,
				theme,
				withInteractions,
			})
		:	className;

	const withIcon = (
		<>
			<Slot.Slottable>
				{loadingStyle === "replace-content" ?
					<div className="invisible contents">{children}</div>
				:	children}
			</Slot.Slottable>
			<span
				className={cnJoin(
					loadingStyle === "replace-content" && "absolute inset-0 inline-grid place-content-center",
					loadingStyle === "side-by-side" && "size-4"
				)}
			>
				<SpinnerIcon
					className={cnJoin(
						loadingStyle === "replace-content" && "size-5",
						loadingStyle === "side-by-side" && "size-full"
					)}
				/>
			</span>
		</>
	);

	// == This technique helps prevents content shift when replacing children with spinner icon
	return (
		<Component type={type} className={BTN_CLASSES} disabled={disabled || isDisabled} {...restOfProps}>
			{isLoading ? withIcon : children}
		</Component>
	);
}

export { Button };
