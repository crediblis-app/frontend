import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/auth/signin/")({
	component: SignInPage,
});

function SignInPage() {
	return <h1>Sign in</h1>;
}
