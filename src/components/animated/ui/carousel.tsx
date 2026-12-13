/* eslint-disable react-you-might-not-need-an-effect/no-external-store-subscription */
/* eslint-disable react-you-might-not-need-an-effect/no-pass-data-to-parent */
/* eslint-disable react-you-might-not-need-an-effect/no-event-handler */
"use client";

import useEmblaCarousel, {
	type CarouselOptions,
	type UseEmblaCarouselType,
} from "@animate-ui/react/primitives/carousel";
import { SlidingNumber } from "@animate-ui/react/primitives/texts/sliding-number";
import { createCustomContext, useCallbackRef } from "@zayne-labs/toolkit-react";
import type { DiscriminatedRenderProps } from "@zayne-labs/toolkit-react/utils";
import type { AnyFunction } from "@zayne-labs/toolkit-type-helpers";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { For } from "@/components/common/for";
import { IconBox } from "@/components/common/IconBox";
import { shadcnButtonVariants, type ShadcnButtonProps } from "@/components/ui/constants";
import { cnMerge } from "@/lib/utils/cn";

type CarouselApi = UseEmblaCarouselType[1];

type CarouselProps = {
	/** Embla's options, plus animate-ui's `scale` (neighbours shrink away from the center) and `visible` (how many slides show) */
	options?: CarouselOptions;
	orientation?: "horizontal" | "vertical";
	plugins?: Parameters<typeof useEmblaCarousel>[1];
	setApi?: (api: CarouselApi) => void;
};

type CarouselContextType = Pick<CarouselProps, "options" | "orientation"> & {
	api: CarouselApi;
	canScrollNext: boolean;
	canScrollPrev: boolean;
	carouselRef: UseEmblaCarouselType[0];
	scrollNext: () => void;
	scrollPrev: () => void;
	scrollTo: (index: number) => void;
	selectedIndex: number;
	snapCount: number;
};

const [CarouselContextProvider, useCarouselContext] = createCustomContext<CarouselContextType>({
	hookName: "useCarouselContext",
	name: "CarouselContext",
	providerName: "CarouselRoot",
});

function CarouselRoot(props: CarouselProps & React.ComponentProps<"div">) {
	const {
		children,
		className,
		options,
		orientation = "horizontal",
		plugins,
		setApi,
		...restOfProps
	} = props;

	const [carouselRef, carouselApi] = useEmblaCarousel(
		{ ...options, axis: orientation === "horizontal" ? "x" : "y" },
		plugins
	);
	const [canScrollPrev, setCanScrollPrev] = useState(false);
	const [canScrollNext, setCanScrollNext] = useState(false);
	const [selectedIndex, setSelectedIndex] = useState(options?.startIndex ?? 0);
	const [snapCount, setSnapCount] = useState(0);

	const scrollPrev = useCallbackRef(() => carouselApi?.scrollPrev());

	const scrollNext = useCallbackRef(() => carouselApi?.scrollNext());

	const scrollTo = useCallbackRef((index: number) => {
		if (index === carouselApi?.selectedScrollSnap()) return;

		const autoplay = (carouselApi?.plugins().autoplay ?? {}) as { reset: AnyFunction | undefined };
		autoplay.reset?.();

		carouselApi?.scrollTo(index);
	});

	const handleKeyDown = useCallbackRef((event: React.KeyboardEvent<HTMLDivElement>) => {
		if (event.key === "ArrowLeft") {
			event.preventDefault();
			scrollPrev();
		}

		if (event.key === "ArrowRight") {
			event.preventDefault();
			scrollNext();
		}
	});

	useEffect(() => {
		if (!carouselApi || !setApi) return;

		setApi(carouselApi);
	}, [carouselApi, setApi]);

	useEffect(() => {
		if (!carouselApi) return;

		const onSelect = () => {
			setCanScrollPrev(carouselApi.canScrollPrev());
			setCanScrollNext(carouselApi.canScrollNext());
			setSelectedIndex(carouselApi.selectedScrollSnap());
			setSnapCount(carouselApi.scrollSnapList().length);
		};

		// eslint-disable-next-line react/set-state-in-effect -- Syncs the initial state from Embla once it starts
		onSelect();

		carouselApi.on("reInit", onSelect).on("select", onSelect);

		return () => {
			carouselApi.off("reInit", onSelect).off("select", onSelect);
		};
	}, [carouselApi]);

	const contextValue = useMemo(
		() =>
			({
				api: carouselApi,
				canScrollNext,
				canScrollPrev,
				carouselRef,
				options,
				orientation,
				scrollNext,
				scrollPrev,
				scrollTo,
				selectedIndex,
				snapCount,
			}) satisfies CarouselContextType,
		[
			carouselApi,
			canScrollNext,
			canScrollPrev,
			carouselRef,
			options,
			orientation,
			scrollNext,
			scrollPrev,
			scrollTo,
			selectedIndex,
			snapCount,
		]
	);

	return (
		<CarouselContextProvider value={contextValue}>
			<div
				onKeyDownCapture={handleKeyDown}
				className={cnMerge("relative", className)}
				role="region"
				aria-roledescription="carousel"
				// NOTE - animate-ui finds the carousel, and its arrows among its direct children, by these slots
				data-slot="carousel"
				{...restOfProps}
			>
				{children}
			</div>
		</CarouselContextProvider>
	);
}

function CarouselContent(props: React.ComponentProps<"div">) {
	const { className, ...restOfProps } = props;

	const { carouselRef, orientation } = useCarouselContext();

	return (
		<div ref={carouselRef} data-slot="carousel-content-outer" className="overflow-hidden">
			<div
				data-slot="carousel-content-inner"
				className={cnMerge(
					"flex",
					orientation === "horizontal" && "-ml-4",
					orientation === "vertical" && "-mt-4 flex-col",
					className
				)}
				{...restOfProps}
			/>
		</div>
	);
}

// == Spaced with padding, not `gap`: animate-ui reads each slide's padding as the gap when it sizes and scales them
function CarouselItem(props: React.ComponentProps<"div">) {
	const { className, ...restOfProps } = props;

	const { orientation } = useCarouselContext();

	return (
		<div
			role="group"
			aria-roledescription="slide"
			data-slot="carousel-item"
			className={cnMerge(
				"min-w-0 shrink-0 grow-0 basis-full",
				orientation === "horizontal" && "pl-4",
				orientation === "vertical" && "pt-4",
				className
			)}
			{...restOfProps}
		/>
	);
}

function CarouselPrevious(props: ShadcnButtonProps) {
	const { className, size = "icon", variant = "outline", ...restOfProps } = props;

	const { canScrollPrev, orientation, scrollPrev } = useCarouselContext();

	return (
		<button
			type="button"
			data-slot="carousel-previous"
			className={cnMerge(
				shadcnButtonVariants({ size, variant }),
				"absolute size-8 rounded-full",
				orientation === "horizontal" && "top-1/2 -left-12 -translate-y-1/2",
				orientation === "vertical" && "-top-12 left-1/2 -translate-x-1/2 rotate-90",
				className
			)}
			disabled={!canScrollPrev}
			onClick={scrollPrev}
			{...restOfProps}
		>
			<IconBox icon="lucide:arrow-left" />
			<span className="sr-only">Previous slide</span>
		</button>
	);
}

function CarouselNext(props: ShadcnButtonProps) {
	const { className, size = "icon", variant = "outline", ...restOfProps } = props;

	const { canScrollNext, orientation, scrollNext } = useCarouselContext();

	return (
		<button
			type="button"
			data-slot="carousel-next"
			className={cnMerge(
				shadcnButtonVariants({ size, variant }),
				"absolute size-8 rounded-full",
				orientation === "horizontal" && "top-1/2 -right-12 -translate-y-1/2",
				orientation === "vertical" && "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
				className
			)}
			disabled={!canScrollNext}
			onClick={scrollNext}
			{...restOfProps}
		>
			<IconBox icon="lucide:arrow-right" />
			<span className="sr-only">Next slide</span>
		</button>
	);
}

function CarouselDots(props: React.ComponentProps<"div">) {
	const { children, className, ...restOfProps } = props;

	return (
		<div
			role="group"
			aria-label="Choose slide"
			data-slot="carousel-dots"
			className={cnMerge("relative flex w-fit items-center gap-2", className)}
			{...restOfProps}
		>
			{children ?? (
				<>
					<CarouselDotList />
					<CarouselDotIndicator />
				</>
			)}
		</div>
	);
}

type DotRenderContext = { index: number };

function CarouselDotList(props: { children?: (context: DotRenderContext) => React.ReactNode }) {
	const { children } = props;

	const { snapCount } = useCarouselContext();

	const renderDot = children ?? ((context: DotRenderContext) => <CarouselDot index={context.index} />);

	return (
		<For
			each={snapCount}
			renderItem={(index) => <Fragment key={index}>{renderDot({ index })}</Fragment>}
		/>
	);
}

function CarouselDot(props: React.ComponentProps<"button"> & { index: number }) {
	const { className, index, ...restOfProps } = props;

	const { scrollTo, selectedIndex } = useCarouselContext();

	const isSelected = index === selectedIndex;

	return (
		<button
			type="button"
			data-slot="carousel-dot"
			data-selected={isSelected}
			aria-label={`Go to slide ${index + 1}`}
			aria-current={isSelected || undefined}
			className={cnMerge(
				"size-2 shrink-0 cursor-pointer rounded-full bg-current opacity-20",
				className
			)}
			onClick={() => scrollTo(index)}
			{...restOfProps}
		/>
	);
}

// == Ported from animate-ui's carousel effects, which the package doesn't export: the pill's span over the dots,
// == its front reaching the next dot over the first half of the way and its back catching up over the second
const getPillSpan = (api: NonNullable<CarouselApi>) => {
	const snaps = api.scrollSnapList().length;
	const isLoop = api.internalEngine().options.loop;

	const position =
		isLoop ?
			(((api.scrollProgress() * snaps) % snaps) + snaps) % snaps
		:	Math.max(0, Math.min(api.scrollProgress() * (snaps - 1), snaps - 1));

	const from = Math.min(Math.floor(position), snaps - 1);
	const progress = position - from;

	const getTo = () => {
		if (from !== snaps - 1) {
			return from + 1;
		}

		return isLoop ? 0 : from;
	};

	const to = getTo();
	const lead = from + (to - from) * Math.min(1, progress * 2);
	const trail = from + (to - from) * Math.max(0, (progress - 0.5) * 2);

	return { end: Math.max(lead, trail), start: Math.min(lead, trail) };
};

function CarouselDotIndicator(props: React.ComponentProps<"span">) {
	const { className, ...restOfProps } = props;

	const { api, snapCount } = useCarouselContext();

	const indicatorRef = useRef<HTMLSpanElement>(null);

	useEffect(() => {
		const indicator = indicatorRef.current;

		if (!api || !indicator) return;

		const update = () => {
			const firstDot = indicator.parentElement?.querySelector<HTMLElement>(
				'[data-slot="carousel-dot"]'
			);

			if (!firstDot || snapCount === 0) return;

			const secondDot = firstDot.nextElementSibling as HTMLElement | null;

			const step = secondDot ? secondDot.offsetLeft - firstDot.offsetLeft : 0;
			const { end, start } = getPillSpan(api);

			indicator.style.translate = `${firstDot.offsetLeft + start * step}px -50%`;
			indicator.style.width = `${(end - start) * step + firstDot.offsetWidth}px`;
		};

		update();

		api.on("scroll", update).on("reInit", update).on("select", update);

		return () => {
			api.off("scroll", update).off("reInit", update).off("select", update);
		};
	}, [api, snapCount]);

	return (
		<span
			ref={indicatorRef}
			aria-hidden={true}
			data-slot="carousel-dot-indicator"
			className={cnMerge(
				"pointer-events-none absolute top-1/2 left-0 h-2 rounded-full bg-current",
				className
			)}
			{...restOfProps}
		/>
	);
}

type CarouselCounterProps = Omit<React.ComponentProps<"div">, "children"> & {
	format?: (current: React.ReactNode, count: number) => React.ReactNode;
};

const defaultCounterFormat: NonNullable<CarouselCounterProps["format"]> = (current, count) => (
	<>
		Slide {current} of {count}
	</>
);

function CarouselCounter(props: CarouselCounterProps) {
	const { className, format = defaultCounterFormat, ...restOfProps } = props;

	const { selectedIndex, snapCount } = useCarouselContext();

	return (
		<div
			data-slot="carousel-counter"
			aria-live="polite"
			className={cnMerge("tabular-nums", className)}
			{...restOfProps}
		>
			{format(<SlidingNumber number={selectedIndex + 1} className="inline-flex" />, snapCount)}
		</div>
	);
}

type RenderFn = (context: CarouselContextType) => React.ReactNode;

function CarouselContext(props: DiscriminatedRenderProps<RenderFn>) {
	const { children, render } = props;

	const contextValue = useCarouselContext();

	const selectedRenderFn = typeof children === "function" ? children : render;

	return selectedRenderFn(contextValue);
}

export {
	CarouselContent as Content,
	CarouselContext as Context,
	CarouselCounter as Counter,
	CarouselDot as Dot,
	CarouselDotIndicator as DotIndicator,
	CarouselDotList as DotList,
	CarouselDots as Dots,
	CarouselItem as Item,
	CarouselNext as Next,
	CarouselPrevious as Previous,
	CarouselRoot as Root,
	type CarouselApi,
};
