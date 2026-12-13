import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { RadioGroupAnimated } from "@/components/animated/ui";
import { For } from "@/components/common/for";
import { Button } from "@/components/ui";
import { Form } from "@/components/ui/form";
import { declineAppointmentMutation } from "@/lib/react-query/mutationOptions";
import { appointmentQuery } from "@/lib/react-query/queryOptions";
import { cnMerge } from "@/lib/utils/cn";
import { Main } from "@/pages/-components/Main";
import { fieldControlClassName, FormField } from "@/pages/auth/-components/FormPartsShared";

export const Route = createFileRoute("/(protected)/dashboard/pro/requests/$requestId/decline/")({
	component: DeclineAppointmentPage,
	loader: ({ context, params }) =>
		context.queryClient.query({ ...appointmentQuery(params.requestId), staleTime: "static" }),
});

const declineReasons = [
	"I'm not available",
	"I won't be available",
	"Personal emergency",
	"I am fully booked",
	"Other",
] as const;

// TODO - Derive from the backend API schema once it exists
const DeclineAppointmentSchema = z
	.object({
		otherReason: z.string().trim(),
		reason: z.enum(declineReasons, "Select a reason"),
	})
	.refine((values) => values.reason !== "Other" || values.otherReason.length > 0, {
		error: "Tell us why you declined",
		path: ["otherReason"],
	});

function DeclineAppointmentPage() {
	const { requestId } = Route.useParams();
	const appointmentQueryResult = useSuspenseQuery(appointmentQuery(requestId));
	const declineAppointmentMutationResult = useMutation(declineAppointmentMutation());
	const navigate = Route.useNavigate();

	const form = useForm({
		defaultValues: {
			otherReason: "",
			reason: undefined,
		},
		resolver: zodResolver(DeclineAppointmentSchema),
	});

	const onSubmit = form.handleSubmit((values) => {
		const { patientName } = appointmentQueryResult.data;

		declineAppointmentMutationResult.mutate(
			{
				appointmentId: requestId,
				reason: values.reason === "Other" ? values.otherReason : values.reason,
			},
			{
				onSuccess: () => {
					toast.success("Appointment declined", {
						description: `We've let the team know about ${patientName}'s request.`,
					});

					void navigate({ replace: true, to: "/dashboard/pro/requests" });
				},
			}
		);
	});

	return (
		<Main>
			<Form.Root
				form={form}
				onSubmit={(event) => void onSubmit(event)}
				className="rounded-[24px] bg-crediblis-white px-7 py-10 lg:px-11 lg:py-12"
			>
				<Form.Field control={form.control} name="reason" className="gap-0">
					<Form.Label
						id="decline-reason-label"
						className="text-[14px]/5 font-medium text-crediblis-grey-dark-hover lg:text-[20px]/7"
					>
						Tell us why you declined this appointment
					</Form.Label>

					<Form.FieldBoundController
						render={({ field }) => (
							<RadioGroupAnimated.Root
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

				<Form.Watch control={form.control} name="reason">
					{(reason) =>
						reason === "Other" && (
							<FormField
								control={form.control}
								name="otherReason"
								label="Your reason"
								className="mt-6"
							>
								<Form.TextArea
									placeholder="Tell us why you declined this appointment"
									classNames={{
										base: cnMerge(
											fieldControlClassName,
											"h-auto min-h-[120px] resize-none py-3 lg:h-auto lg:py-4"
										),
									}}
								/>
							</FormField>
						)
					}
				</Form.Watch>

				<Button
					type="submit"
					size="full-width"
					isLoading={declineAppointmentMutationResult.isPending}
					className="mt-10 text-[14px] font-normal lg:mt-8 lg:w-fit lg:text-[16px]"
				>
					Submit
				</Button>
			</Form.Root>
		</Main>
	);
}
