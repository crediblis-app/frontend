import { createFileRoute, redirect } from "@tanstack/react-router";
import { z } from "zod";
import { IconBox } from "@/components/common/IconBox";
import { NavLinkEphemeral } from "@/components/common/NavLink";
import { Button } from "@/components/ui";

/* eslint-disable perfectionist/sort-objects -- TanStack Router infers types from option order */
export const Route = createFileRoute("/auth/pro/submitted/")({
	component: ApplicationSubmittedPage,
	validateSearch: z.object({ email: z.email().optional().catch(undefined) }),
	beforeLoad: ({ search }) => {
		if (!search.email) {
			// eslint-disable-next-line ts-eslint/only-throw-error -- TanStack Router redirects are thrown
			throw redirect({ replace: true, to: "/auth/pro/signup" });
		}

		return { email: search.email };
	},
});
/* eslint-enable perfectionist/sort-objects */

function ApplicationSubmittedPage() {
	const { email } = Route.useRouteContext();

	return (
		<section
			className="flex w-full max-w-[330px] flex-col items-center rounded-[24px] bg-crediblis-white px-6
				py-12 text-center lg:max-w-[554px] lg:rounded-[36px] lg:px-12 lg:py-[71px]"
		>
			<span className="grid size-24 place-items-center rounded-full bg-crediblis-green-light lg:size-28">
				<span
					className="grid size-18 place-items-center rounded-full bg-crediblis-green-light-active
						lg:size-21"
				>
					<span
						className="grid size-11 place-items-center rounded-full bg-crediblis-green-normal
							text-crediblis-white lg:size-13"
					>
						<IconBox icon="lucide:check" className="size-6 lg:size-7" />
					</span>
				</span>
			</span>

			<h1 className="mt-4 text-[16px]/6 font-semibold lg:mt-5 lg:text-[24px]/8">
				Application Submitted
			</h1>

			<p className="mt-2 max-w-[370px] text-[14px]/5 lg:text-[16px]/6.5">
				Our team is reviewing your application. We will email you at {email} when you are approved.
			</p>

			<NavLinkEphemeral to="/">
				<Button
					theme="primary-light"
					size="none"
					className="mt-8 h-11 px-6 text-[14px] lg:mt-10 lg:h-14 lg:px-9 lg:text-[20px]/7
						lg:font-medium"
				>
					Ok
				</Button>
			</NavLinkEphemeral>
		</section>
	);
}
