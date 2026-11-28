import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { tw } from "@zayne-labs/toolkit-core";
import { IconBox } from "@/components/common/IconBox";
import { Button } from "@/components/ui/button";
import { cnJoin } from "@/lib/utils/cn";
import { Main } from "./Main";

// == Same messages TanStack Router checks before its own one-time reload (Chrome, Firefox, Safari)
const isChunkLoadError = (error: unknown) =>
	error instanceof Error
	&& (error.message.startsWith("Failed to fetch dynamically imported module")
		|| error.message.startsWith("error loading dynamically imported module")
		|| error.message.startsWith("Importing a module script failed"));

const updateErrorDetails = {
	actionLabel: "Reload now",
	badge: "Update available",
	icon: "lucide:refresh-cw",
	message: "A newer version is ready. Reload to keep going with the latest improvements.",
	title: "Crediblis has been updated",
	toneClasses: {
		badge: tw`border-crediblis-teal-normal/20 text-crediblis-teal-normal`,
		tile: tw`border-crediblis-teal-normal/15 text-crediblis-teal-normal shadow-[0_18px_40px_-16px_hsl(180,73%,38%,0.35)]`,
	},
} as const;

const generalErrorDetails = {
	actionLabel: "Try again",
	badge: "Something went wrong",
	icon: "material-symbols:error-outline-rounded",
	message:
		"This wasn't your fault. Please try again, and if it keeps happening, head back home and come back shortly.",
	title: "We hit a snag on our end",
	toneClasses: {
		badge: tw`border-crediblis-red/20 text-crediblis-red`,
		tile: tw`border-crediblis-red/15 text-crediblis-red shadow-[0_18px_40px_-16px_hsl(5,82%,51%,0.3)]`,
	},
} as const;

function ErrorPage(props: ErrorComponentProps) {
	const { error, reset } = props;

	const router = useRouter();

	const isUpdateError = isChunkLoadError(error);

	const details = isUpdateError ? updateErrorDetails : generalErrorDetails;

	const handleRetry = () => {
		if (isUpdateError) {
			globalThis.location.reload();
			return;
		}

		void router.invalidate().then(reset);
	};

	return (
		<Main
			className="items-center justify-center gap-8 bg-crediblis-surface-97
				bg-[radial-gradient(55%_45%_at_50%_38%,var(--color-crediblis-teal-light),transparent)] px-6
				py-16 text-center"
		>
			<div
				className={cnJoin(
					"grid size-20 place-items-center rounded-[24px] border bg-crediblis-white",
					details.toneClasses.tile
				)}
			>
				<IconBox icon={details.icon} className="size-9" />
			</div>

			<div className="flex max-w-[440px] flex-col items-center gap-3">
				<span
					className={cnJoin(
						"rounded-full border bg-crediblis-white px-3 py-1 text-[12px] font-medium",
						details.toneClasses.badge
					)}
				>
					{details.badge}
				</span>

				<h1
					className="text-[28px] leading-tight font-semibold tracking-tight text-balance
						md:text-[34px]"
				>
					{details.title}
				</h1>

				<p className="text-[14px]/6 md:text-[15px]">{details.message}</p>
			</div>

			<div className="flex flex-wrap items-center justify-center gap-3">
				<Button onClick={handleRetry}>{details.actionLabel}</Button>

				<Button theme="secondary-outline" asChild={true}>
					<Link to="/">Back to home</Link>
				</Button>
			</div>

			{import.meta.env.DEV && <ErrorDetails error={error} />}
		</Main>
	);
}

function ErrorDetails(props: { error: unknown }) {
	const { error } = props;

	if (!(error instanceof Error)) return null;

	return (
		<details className="w-full max-w-[560px] text-left">
			<summary className="cursor-pointer text-[13px] font-medium text-crediblis-grey-normal">
				Error details (development only)
			</summary>

			<pre
				className="mt-3 overflow-x-auto rounded-[12px] border border-crediblis-grey-light-active
					bg-crediblis-white p-4 text-[12px]/5 whitespace-pre-wrap text-crediblis-red"
			>
				{error.stack ?? error.message}
			</pre>
		</details>
	);
}

export { ErrorPage };
