import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui";
import { Form } from "@/components/ui/form";
import { InputField } from "./FormPartsShared";

// TODO - Derive from the backend API schema once it exists
const VerifyEmailSchema = z.object({
	code: z
		.string()
		.trim()
		.regex(/^\d{6}$/, "Enter the 6-digit code"),
});

type VerifyEmailFormProps = {
	email: string;
	onVerified: () => void;
};

function VerifyEmailForm(props: VerifyEmailFormProps) {
	const { email, onVerified } = props;

	const form = useForm({
		defaultValues: { code: "" },
		resolver: zodResolver(VerifyEmailSchema),
	});

	// TODO - Call the verify-email endpoint once the backend exists
	const onSubmit = form.handleSubmit(() => onVerified());

	// TODO - Call the resend-code endpoint once the backend exists
	const handleResendCode = () => {
		toast.success(`A new code has been sent to ${email}`);
	};

	return (
		<Form.Root form={form} onSubmit={(event) => void onSubmit(event)} className="mt-6 gap-0">
			<InputField
				control={form.control}
				name="code"
				label="Verification code"
				placeholder="Enter the 6-digit code"
				inputMode="numeric"
				autoComplete="one-time-code"
			/>

			<button
				type="button"
				className="mt-6 w-fit text-[14px] text-crediblis-grey-dark-hover hover:underline
					lg:text-[16px]"
				onClick={handleResendCode}
			>
				Resend Code
			</button>

			<Button
				type="submit"
				size="full-width"
				className="mt-12 self-center font-normal lg:mt-11 lg:w-fit"
			>
				Verify email
			</Button>
		</Form.Root>
	);
}

export { VerifyEmailForm };
