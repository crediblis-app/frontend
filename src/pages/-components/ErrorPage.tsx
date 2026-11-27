import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect } from "react";
import { IconBox } from "@/components/common/IconBox";
import { Button } from "@/components/ui/button";
import { cnJoin } from "@/lib/utils/cn";
import { Main } from "./Main";

const CHUNK_RELOAD_KEY = "crediblis:chunk-reloaded";

const isChunkLoadError = (error: unknown) =>
	error instanceof Error
	&& (error.name === "ChunkLoadError"
		|| error.message.includes("Failed to fetch dynamically imported module")
		|| error.message.includes("Importing a module script failed"));

function ErrorPage(props: ErrorComponentProps) {
	const { error, reset } = props;

	const router = useRouter();

	const isUpdateError = isChunkLoadError(error);

	// == A stale chunk after a deploy: reload once to pick up the new build, then fall back to this screen
	useEffect(() => {
		if (!isUpdateError || sessionStorage.getItem(CHUNK_RELOAD_KEY)) return;

		sessionStorage.setItem(CHUNK_RELOAD_KEY, "true");
		globalThis.location.reload();
	}, [isUpdateError]);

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
					isUpdateError ?
						`border-crediblis-teal-normal/15 text-crediblis-teal-normal
							shadow-[0_18px_40px_-16px_hsl(180,73%,38%,0.35)]`
					:	`border-crediblis-red/15 text-crediblis-red
							shadow-[0_18px_40px_-16px_hsl(5,82%,51%,0.3)]`
				)}
			>
				<IconBox
					icon={isUpdateError ? "lucide:refresh-cw" : "material-symbols:error-outline-rounded"}
					className="size-9"
				/>
			</div>

			<div className="flex max-w-[440px] flex-col items-center gap-3">
				<span
					className={cnJoin(
						"rounded-full border bg-crediblis-white px-3 py-1 text-[12px] font-medium",
						isUpdateError ?
							"border-crediblis-teal-normal/20 text-crediblis-teal-normal"
						:	"border-crediblis-red/20 text-crediblis-red"
					)}
				>
					{isUpdateError ? "Update available" : "Something went wrong"}
				</span>

				<h1 className="text-[28px] leading-tight font-semibold tracking-tight text-balance md:text-[34px]">
					{isUpdateError ? "Crediblis has been updated" : "We hit a snag on our end"}
				</h1>

				<p className="text-[14px]/6 md:text-[15px]">
					{isUpdateError ?
						"A newer version is ready. Reload to keep going with the latest improvements."
					:	"This wasn't your fault. Please try again, and if it keeps happening, head back home and come back shortly."
					}
				</p>
			</div>

			<div className="flex flex-wrap items-center justify-center gap-3">
				<Button onClick={handleRetry}>{isUpdateError ? "Reload now" : "Try again"}</Button>

				<Button theme="secondary-outline" asChild={true}>
					<Link to="/">Back to home</Link>
				</Button>
			</div>

			{import.meta.env.DEV && error instanceof Error && (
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
			)}
		</Main>
	);
}

export { ErrorPage };
