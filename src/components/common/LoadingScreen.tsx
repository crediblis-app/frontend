import { tw } from "@zayne-labs/toolkit-core";
import { useAnimationInterval } from "@zayne-labs/toolkit-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { cnMerge } from "@/lib/utils/cn";

function BrandMark() {
	return (
		<div className="relative grid size-20 place-items-center">
			<span
				aria-hidden="true"
				className="absolute inset-0 animate-ripple rounded-[24px] border
					border-crediblis-teal-normal/40"
			/>
			<span
				aria-hidden="true"
				className="absolute inset-0 animate-ripple rounded-[24px] border
					border-crediblis-teal-normal/40 delay-[1.2s]"
			/>

			<div
				className="relative grid size-20 place-items-center rounded-[24px] bg-crediblis-teal-normal
					shadow-[0_18px_40px_-12px_hsl(180,73%,38%,0.55)]"
			>
				<svg viewBox="0 0 48 48" className="size-11" fill="none" aria-hidden="true">
					<path
						d="M4 26h9l4-9 7 18 5-14 3 5h12"
						pathLength={1}
						stroke="currentColor"
						strokeWidth={3}
						strokeLinecap="round"
						strokeLinejoin="round"
						className="animate-pulse-line text-crediblis-white [stroke-dasharray:1]
							motion-reduce:animate-none"
					/>
				</svg>
			</div>
		</div>
	);
}

function BrandLoader(props: { children: React.ReactNode; className?: string }) {
	const { children, className } = props;

	return (
		<section
			className={cnMerge(
				`fixed inset-0 z-1000 flex flex-col items-center justify-center gap-8 overflow-hidden
				bg-crediblis-surface-97
				bg-[radial-gradient(55%_45%_at_50%_42%,var(--color-crediblis-teal-light),transparent)] px-6
				text-center`,
				className
			)}
		>
			<BrandMark />

			<div className="flex flex-col items-center gap-2">
				<p
					className="text-[28px] leading-none font-semibold tracking-tight
						text-crediblis-grey-dark-hover"
				>
					Crediblis
				</p>
				{children}
			</div>

			<span className="h-1 w-36 overflow-hidden rounded-full bg-crediblis-teal-light-active/60">
				<span
					className="block h-full w-1/3 animate-indeterminate rounded-full bg-crediblis-teal-normal
						motion-reduce:w-full motion-reduce:animate-none"
				/>
			</span>
		</section>
	);
}

const statusTextClasses = tw`text-[13px]/5 font-medium tracking-[0.02em] text-crediblis-grey-normal`;

// == Server-rendered as the `pendingComponent` of `ssr: false` layouts, so it must animate with CSS alone
export function SplashScreen() {
	return (
		<BrandLoader>
			<p role="status" className={statusTextClasses}>
				Trusted home healthcare
			</p>
		</BrandLoader>
	);
}

const defaultLoadingTexts = [
	"Checking your session",
	"Getting your care details ready",
	"Almost there",
] as const;

type LoadingScreenProps = {
	isVisible?: boolean;
	texts?: readonly string[];
};

export function LoadingScreen(props: LoadingScreenProps) {
	const { isVisible = true, texts = defaultLoadingTexts } = props;

	const [activeTextIndex, setActiveTextIndex] = useState(0);

	useAnimationInterval({
		enabled: isVisible && texts.length > 1,
		intervalDuration: 2800,
		onAnimation: () => setActiveTextIndex((currentIndex) => (currentIndex + 1) % texts.length),
	});

	return (
		<AnimatePresence>
			{isVisible && (
				<motion.div
					key="loading-screen"
					exit={{ opacity: 0, scale: 1.02 }}
					transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
					className="fixed inset-0 z-1000"
				>
					<BrandLoader>
						<div role="status" className="grid h-5 place-items-center">
							{texts.map((text, index) => (
								<motion.p
									key={text}
									aria-hidden={index !== activeTextIndex}
									initial={false}
									animate={
										index === activeTextIndex ?
											{ filter: "blur(0px)", opacity: 1, y: 0 }
										:	{ filter: "blur(6px)", opacity: 0, y: 4 }
									}
									transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
									className={cnMerge(
										"col-start-1 row-start-1 whitespace-nowrap",
										statusTextClasses
									)}
								>
									{text}
								</motion.p>
							))}
						</div>
					</BrandLoader>
				</motion.div>
			)}
		</AnimatePresence>
	);
}
