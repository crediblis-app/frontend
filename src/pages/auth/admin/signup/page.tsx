import { zodResolver } from "@hookform/resolvers/zod";
import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui";
import { Form } from "@/components/ui/form";
import { AuthCard } from "../../-components/AuthCard";
import { AuthHeader } from "../../-components/AuthHeader";
import { InputField } from "../../-components/FormPartsShared";

export const Route = createFileRoute("/auth/admin/signup/")({
	component: AdminSignUpPage,
});

// TODO - Derive from the backend API schema once it exists
const AdminSignUpSchema = z.object({
	email: z.email("Enter a valid email address"),
	fullName: z.string().trim().min(1, "Enter your full name"),
	phoneNumber: z
		.string()
		.trim()
		.regex(/^\+?[\d\s]{10,16}$/, "Enter a valid phone number"),
});

function AdminSignUpPage() {
	const navigate = Route.useNavigate();

	const form = useForm({
		defaultValues: { email: "", fullName: "", phoneNumber: "" },
		resolver: zodResolver(AdminSignUpSchema),
	});

	// TODO - Call the admin sign-up endpoint once the backend exists
	const onSubmit = form.handleSubmit((data) => {
		void navigate({ search: { email: data.email }, to: "/auth/admin/verify-email" });
	});

	return (
		<AuthCard>
			<AuthHeader title="Join Crediblis" description="Create account to get started as an admin" />

			<Form.Root form={form} onSubmit={(event) => void onSubmit(event)} className="mt-6 gap-0">
				<div className="flex flex-col gap-4 lg:gap-6">
					<InputField
						control={form.control}
						name="fullName"
						label="Full name"
						placeholder="Enter your full name"
						autoComplete="name"
					/>
					<InputField
						control={form.control}
						name="email"
						label="Email address"
						placeholder="Enter email address"
						type="email"
						autoComplete="email"
					/>
					<InputField
						control={form.control}
						name="phoneNumber"
						label="Phone Number"
						placeholder="000 000 000 00"
						type="tel"
						inputMode="tel"
						autoComplete="tel"
					/>
				</div>

				<Button
					type="submit"
					size="full-width"
					className="mt-12 self-center font-normal lg:mt-14 lg:w-fit"
				>
					Continue
				</Button>
			</Form.Root>
		</AuthCard>
	);
}
