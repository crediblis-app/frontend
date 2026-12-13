import { zodResolver } from "@hookform/resolvers/zod";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import * as DropZoneInput from "@/components/common/DropZoneInput";
import { IconBox } from "@/components/common/IconBox";
import { Button } from "@/components/ui";
import { DropZone } from "@/components/ui/drop-zone";
import { Form } from "@/components/ui/form";
import { nigeriaLgasByState, nigeriaStates, type NigeriaState } from "@/lib/constants/nigeria";
import { professions } from "@/lib/constants/professions";
import { cnMerge } from "@/lib/utils/cn";
import { AuthCard } from "../../-components/AuthCard";
import { AuthHeader } from "../../-components/AuthHeader";
import {
	ComboboxField,
	fieldControlClassName,
	FormField,
	InputField,
	SelectField,
} from "../../-components/FormPartsShared";

/* eslint-disable perfectionist/sort-objects -- TanStack Router infers types from option order */
export const Route = createFileRoute("/auth/pro/details/")({
	component: ProfessionalDetailsPage,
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

const isNigeriaState = (value: string): value is NigeriaState => Object.hasOwn(nigeriaLgasByState, value);

const phoneNumberSchema = z
	.string()
	.trim()
	.regex(/^\+?[\d\s]{10,16}$/, "Enter a valid phone number");

// TODO - Derive from the backend API schema once it exists
const ProfessionalDetailsSchema = z
	.object({
		address: z.string().trim().min(1, "Enter your resident address"),
		certificate: z.instanceof(File, { error: "Upload your registration certificate" }),
		lgaOfResidence: z.string().min(1, "Select your LGA of residence"),
		licenseNumber: z.string().trim().min(1, "Enter your license number"),
		phoneNumber: phoneNumberSchema,
		profession: z.enum(professions, "Select your profession"),
		stateOfOrigin: z.string().refine(isNigeriaState, "Select your state of origin"),
		stateOfResidence: z.string().refine(isNigeriaState, "Select your state of residence"),
		workplace: z.string().trim().min(1, "Enter your current place of work"),
	})
	.refine(
		(data) =>
			(nigeriaLgasByState[data.stateOfResidence] as readonly string[]).includes(data.lgaOfResidence),
		{ error: "Select an LGA in your state of residence", path: ["lgaOfResidence"] }
	);

function ProfessionalDetailsPage() {
	const { email } = Route.useRouteContext();
	const navigate = Route.useNavigate();

	const form = useForm({
		defaultValues: {
			address: "",
			certificate: undefined,
			lgaOfResidence: "",
			licenseNumber: "",
			phoneNumber: "",
			profession: undefined,
			stateOfOrigin: "",
			stateOfResidence: "",
			workplace: "",
		},
		resolver: zodResolver(ProfessionalDetailsSchema),
	});

	const stateOfResidence = useWatch({ control: form.control, name: "stateOfResidence" });

	// TODO - Submit the application once the backend endpoint exists
	const onSubmit = form.handleSubmit(() => {
		void navigate({ search: { email }, to: "/auth/pro/submitted" });
	});

	return (
		<AuthCard>
			<AuthHeader
				title="Professional details"
				description="Email verified. Tell us about you and your work."
				step={{ count: 2, index: 1 }}
			/>

			<Form.Root form={form} onSubmit={(event) => void onSubmit(event)} className="mt-6 gap-0">
				<div className="grid gap-4 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-6">
					<ComboboxField
						control={form.control}
						name="stateOfOrigin"
						label="State of origin"
						placeholder="Select state"
						type="state"
						options={nigeriaStates}
					/>
					<ComboboxField
						control={form.control}
						name="stateOfResidence"
						label="State of residence"
						placeholder="Select state"
						type="state"
						options={nigeriaStates}
						onValueChange={() => form.resetField("lgaOfResidence")}
					/>
					<ComboboxField
						control={form.control}
						name="lgaOfResidence"
						label="L.G.A of residence"
						placeholder="Select LGA"
						type="LGA"
						options={isNigeriaState(stateOfResidence) ? nigeriaLgasByState[stateOfResidence] : []}
						disabled={!isNigeriaState(stateOfResidence)}
					/>
					<InputField
						control={form.control}
						name="phoneNumber"
						label="Phone number"
						placeholder="000 000 000 00"
						type="tel"
						inputMode="tel"
						autoComplete="tel"
					/>
					<InputField
						className="lg:col-span-2"
						control={form.control}
						name="address"
						label="Resident address"
						placeholder="Enter your resident address"
						autoComplete="street-address"
					/>
					<SelectField
						control={form.control}
						name="profession"
						label="Profession"
						placeholder="Select profession"
						options={professions}
					/>
					<InputField
						control={form.control}
						name="licenseNumber"
						label="License number"
						placeholder="000 000 000 00"
					/>
					<InputField
						className="lg:col-span-2"
						control={form.control}
						name="workplace"
						label="Current place of work"
						placeholder="Enter workplace"
						autoComplete="organization"
					/>
					<FormField
						className="lg:col-span-2"
						control={form.control}
						name="certificate"
						label="Professional registration certificate"
						render={({ field, fieldState }) => (
							<DropZoneInput.Root
								unstyled={true}
								allowedFileTypes={["application/pdf", "image/jpeg", "image/png"]}
								maxFileSize={{ mb: 5 }}
								onChange={field.onChange}
							>
								<DropZone.Input />

								<DropZone.Trigger
									ref={field.ref}
									aria-invalid={fieldState.invalid}
									className={cnMerge(
										fieldControlClassName,
										"flex items-center gap-2 text-left text-[14px] lg:gap-3 lg:text-[16px]"
									)}
								>
									<IconBox icon="lucide:upload" className="size-4 shrink-0 lg:size-6" />
									<span className="truncate">
										{/* eslint-disable-next-line ts-eslint/no-unnecessary-condition -- Unset until a file is uploaded */}
										{field.value?.name ?? "Upload certificate"}
									</span>
								</DropZone.Trigger>
							</DropZoneInput.Root>
						)}
					/>
				</div>

				<Button
					type="submit"
					size="full-width"
					className="mt-12 self-center font-normal lg:mt-14 lg:w-fit"
				>
					Submit application
				</Button>
			</Form.Root>
		</AuthCard>
	);
}
