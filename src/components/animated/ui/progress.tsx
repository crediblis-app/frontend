import { Progress as ProgressPrimitive } from "@animate-ui/react/primitives/base-ui";
import { cnMerge } from "@/lib/utils/cn";

function ProgressRoot(
	props: React.ComponentProps<typeof ProgressPrimitive.Root> & {
		classNames?: {
			base?: string;
			indicator?: string;
			track?: string;
		};
	}
) {
	const { children, className, classNames, ...restOfProps } = props;

	return (
		<ProgressPrimitive.Root
			data-slot="progress"
			className={cnMerge("flex flex-wrap gap-3", className as string, classNames?.base)}
			{...restOfProps}
		>
			{children}

			<ProgressPrimitive.Track
				data-slot="progress-track"
				className={cnMerge(
					"relative flex h-2 w-full items-center overflow-hidden rounded-full bg-neutral-900/20",
					classNames?.track
				)}
			>
				<ProgressPrimitive.Indicator
					data-slot="progress-indicator"
					className={cnMerge("h-full rounded-full bg-neutral-900", classNames?.indicator)}
				/>
			</ProgressPrimitive.Track>
		</ProgressPrimitive.Root>
	);
}

export { ProgressRoot as Root };
