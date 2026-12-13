import { createFileRoute, redirect } from "@tanstack/react-router";
import { z } from "zod";
import { BackLink } from "@/components/common/BackLink";
import { AuthCard } from "../../-components/AuthCard";
import { AuthHeader } from "../../-components/AuthHeader";
import { VerifyEmailForm } from "../../-components/VerifyEmailForm";

/* eslint-disable perfectionist/sort-objects -- TanStack Router infers types from option order */
export const Route = createFileRoute("/auth/pro/verify-email/")({
	component: ProfessionalVerifyEmailPage,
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

function ProfessionalVerifyEmailPage() {
	const { email } = Route.useRouteContext();
	const navigate = Route.useNavigate();

	return (
		<AuthCard>
			<AuthHeader
				title="Verify your email"
				description={
					<>
						We sent a 6-digit code to <span className="font-medium">{email}.</span> Enter it below.
					</>
				}
				step={{ count: 2, index: 0 }}
			/>

			<BackLink to="/auth/pro/signup" className="mt-6 lg:mt-8" />

			<VerifyEmailForm
				email={email}
				onVerified={() => void navigate({ search: { email }, to: "/auth/pro/details" })}
			/>
		</AuthCard>
	);
}
