import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/auth/signup/")({
	component: SignUpPage,
});

function SignUpPage() {
	return <h1>Sign up</h1>;
}
