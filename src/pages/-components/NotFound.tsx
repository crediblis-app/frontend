import { Link, useCanGoBack, useRouter } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Main } from "./Main";

function NotFoundPage() {
	const router = useRouter();
	const canGoBack = useCanGoBack();

	return (
		<Main
			className="items-center justify-center gap-8 bg-crediblis-surface-97
				bg-[radial-gradient(55%_45%_at_50%_38%,var(--color-crediblis-teal-light),transparent)] px-6
				py-16 text-center"
		>
			<div
				className="grid size-20 place-items-center rounded-[24px] border
					border-crediblis-teal-normal/15 bg-crediblis-white
					shadow-[0_18px_40px_-16px_hsl(180,73%,38%,0.35)]"
			>
				<svg viewBox="0 0 48 48" className="size-11" fill="none" aria-hidden="true">
					<path
						d="M4 26h7l3-7 5 14 3-7h22"
						pathLength={1}
						stroke="currentColor"
						strokeWidth={3}
						strokeLinecap="round"
						strokeLinejoin="round"
						className="animate-pulse-line text-crediblis-teal-normal [stroke-dasharray:1]
							motion-reduce:animate-none"
					/>
				</svg>
			</div>

			<div className="flex max-w-[420px] flex-col items-center gap-3">
				<span
					className="rounded-full border border-crediblis-teal-normal/20 bg-crediblis-white px-3 py-1
						text-[12px] font-medium text-crediblis-teal-normal"
				>
					Error 404
				</span>

				<h1
					className="text-[28px] leading-tight font-semibold tracking-tight text-balance
						md:text-[34px]"
				>
					We couldn&apos;t find that page
				</h1>

				<p className="text-[14px]/6 md:text-[15px]">
					The link may be broken, or the page may have moved. Let&apos;s get you back to care.
				</p>
			</div>

			<div className="flex flex-wrap items-center justify-center gap-3">
				<Button asChild={true}>
					<Link to="/">Back to home</Link>
				</Button>

				{canGoBack && (
					<Button theme="secondary-outline" onClick={() => router.history.back()}>
						Go back
					</Button>
				)}
			</div>
		</Main>
	);
}

export { NotFoundPage };
