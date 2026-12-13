import { zodResolver } from "@hookform/resolvers/zod";
import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui";
import { DateTimePicker } from "@/components/ui/datetime-picker";
import { Form } from "@/components/ui/form";
import { cnMerge } from "@/lib/utils/cn";
import { AuthCard } from "../../-components/AuthCard";
import { AuthHeader } from "../../-components/AuthHeader";
import { fieldControlClassName, FormField, InputField } from "../../-components/FormPartsShared";

export const Route = createFileRoute("/auth/pro/signup/")({
	component: ProfessionalSignUpPage,
});

// TODO - Derive from the backend API schema once it exists
const ProfessionalSignUpSchema = z.object({
	dateOfBirth: z.string().min(1, "Select your date of birth"),
	email: z.email("Enter a valid email address"),
	fullName: z.string().trim().min(1, "Enter your full name"),
});

const today = new Date();

function ProfessionalSignUpPage() {
	const navigate = Route.useNavigate();

	const form = useForm({
		defaultValues: { dateOfBirth: "", email: "", fullName: "" },
		resolver: zodResolver(ProfessionalSignUpSchema),
	});

	// TODO - Call the professional sign-up endpoint once the backend exists
	const onSubmit = form.handleSubmit((data) => {
		void navigate({ search: { email: data.email }, to: "/auth/pro/verify-email" });
	});

	return (
		<AuthCard>
			<AuthHeader
				title="Join Crediblis"
				description="Create account to get started as a healthcare professional on Crediblis"
				step={{ count: 2, index: 0 }}
			/>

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
					<FormField
						control={form.control}
						name="dateOfBirth"
						label="Date of birth"
						render={({ field }) => (
							<DateTimePicker
								dateString={field.value}
								onDateStringChange={(value = "") => field.onChange(value)}
								placeholder="00/00/0000"
								dateFormats={{ onChangeDate: "yyyy-MM-dd", visibleDate: "dd/MM/yyyy" }}
								datePickerProps={{
									disabled: { after: today },
									endMonth: today,
									startMonth: new Date(1940, 0),
								}}
								className={cnMerge(
									fieldControlClassName,
									`shadow-none hover:bg-crediblis-surface-98 [&>span]:font-normal
									[&>span]:text-crediblis-grey-dark-hover`
								)}
							/>
						)}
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
