import {
	RadioGroup as RadioGroupPrimitive,
	Radio as RadioPrimitive,
} from "@animate-ui/react/primitives/base-ui";
import { IconBox } from "@/components/common/IconBox";
import { cnMerge } from "@/lib/utils/cn";

function RadioGroupRoot(props: React.ComponentProps<typeof RadioGroupPrimitive>) {
	const { className, ...restOfProps } = props;

	return (
		<RadioGroupPrimitive
			data-slot="radio-group"
			className={cnMerge("grid gap-3", className as string)}
			{...restOfProps}
		/>
	);
}

function RadioGroupItem(props: React.ComponentProps<typeof RadioPrimitive.Root>) {
	const { children, className, ...restOfProps } = props;

	return (
		<RadioPrimitive.Root
			data-slot="radio-group-item"
			className={cnMerge(
				`aspect-square size-4 shrink-0 rounded-full border border-neutral-200 text-neutral-900
				shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-neutral-950
				focus-visible:ring-[3px] focus-visible:ring-neutral-950/50 disabled:cursor-not-allowed
				disabled:opacity-50 aria-invalid:border-red-500 aria-invalid:ring-red-500/20`,
				className as string
			)}
			{...restOfProps}
		>
			{children ?? (
				<RadioPrimitive.Indicator
					data-slot="radio-group-indicator"
					className="relative flex items-center justify-center"
				>
					<IconBox
						icon="lucide:circle"
						className="absolute top-1/2 left-1/2 size-2 -translate-1/2 fill-shadcn-primary"
					/>
				</RadioPrimitive.Indicator>
			)}
		</RadioPrimitive.Root>
	);
}

export const Indicator = RadioPrimitive.Indicator;

export { RadioGroupRoot as Root, RadioGroupItem as Item };
