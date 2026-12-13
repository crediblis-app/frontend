import { zodResolver } from "@hookform/resolvers/zod";
import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { RadioGroupAnimated } from "@/components/animated/ui";
import { For } from "@/components/common/for";
import { Button } from "@/components/ui";
import { Form } from "@/components/ui/form";
import { Main } from "@/pages/-components/Main";
import { getAppointment } from "../../../-constants/appointments";

export const Route = createFileRoute("/(protected)/dashboard/pro/requests/$requestId/decline/")({
	component: DeclineAppointmentPage,
	loader: ({ params }) => getAppointment(params.requestId),
});

const declineReasons = [
	"I'm not available",
	"I won't be available",
	"Personal emergency",
	"I am fully booked",
	"Other",
] as const;

// TODO - Derive from the backend API schema once it exists
const DeclineAppointmentSchema = z.object({
	reason: z.enum(declineReasons, "Select a reason"),
});

function DeclineAppointmentPage() {
	const appointment = Route.useLoaderData();
	const navigate = Route.useNavigate();

	const form = useForm({
		defaultValues: { reason: undefined },
		resolver: zodResolver(DeclineAppointmentSchema),
	});

	// TODO - Call the decline-appointment endpoint once the backend exists
	const onSubmit = form.handleSubmit(() => {
		toast.success("Appointment declined", {
			description: `We've let the team know about ${appointment.patientName}'s request.`,
		});

		void navigate({ replace: true, to: "/dashboard/pro/requests" });
	});

	return (
		<Main>
			<Form.Root
				form={form}
				onSubmit={(event) => void onSubmit(event)}
				className="gap-0 rounded-[24px] bg-crediblis-white px-7 py-10 lg:px-11 lg:py-12"
			>
				<Form.Field control={form.control} name="reason" className="gap-0">
					<Form.Label
						id="decline-reason-label"
						className="text-[14px]/5 font-medium text-crediblis-grey-dark-hover lg:text-[20px]/7"
					>
						Tell us why you declined this appointment
					</Form.Label>

					<Form.FieldBoundController
						render={({ field, fieldState }) => (
							<RadioGroupAnimated.Root
								aria-labelledby="decline-reason-label"
								aria-invalid={fieldState.invalid}
								// eslint-disable-next-line ts-eslint/no-unnecessary-condition -- Unset until a reason is picked; null keeps the group controlled
								value={field.value ?? null}
								onValueChange={field.onChange}
								className="mt-6 flex flex-col items-start gap-4 lg:flex-row lg:flex-wrap lg:gap-6"
							>
								<For
									each={declineReasons}
									renderItem={(reason) => (
										<RadioGroupAnimated.Item
											key={reason}
											value={reason}
											className="flex aspect-auto size-auto h-12 items-center rounded-[60px]
												border border-crediblis-grey-light-hover px-6 text-[14px]/5.5
												text-crediblis-grey-dark-hover shadow-none lg:text-[16px]
												lg:text-crediblis-grey-normal data-checked:border-crediblis-teal-normal
												data-checked:bg-crediblis-teal-light
												data-checked:text-crediblis-teal-normal"
										>
											{reason}
										</RadioGroupAnimated.Item>
									)}
								/>
							</RadioGroupAnimated.Root>
						)}
					/>

					<Form.ErrorMessage className="mt-3 text-[12px] text-crediblis-red lg:text-[14px]" />
				</Form.Field>

				<Button
					type="submit"
					size="full-width"
					className="mt-10 text-[14px] font-normal lg:mt-8 lg:w-fit lg:text-[16px]"
				>
					Submit
				</Button>
			</Form.Root>
		</Main>
	);
}
