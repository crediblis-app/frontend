import { tw } from "@zayne-labs/toolkit-core";
import type { InferProps } from "@zayne-labs/toolkit-react/utils";
import type { DistributivePick, UnionDiscriminator } from "@zayne-labs/toolkit-type-helpers";
import { defaultFilter } from "cmdk";
import { useRef, useState } from "react";
import type { FieldPath, FieldValues } from "react-hook-form";
import { For } from "@/components/common/for";
import { IconBox } from "@/components/common/IconBox";
import { ComboboxBase, Select } from "@/components/ui";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { cnMerge } from "@/lib/utils/cn";

type SharedFieldProps<
	TFieldValues extends FieldValues,
	TTransformedValues = TFieldValues,
> = DistributivePick<
	InferProps<typeof Form.Field<unknown, TFieldValues, TTransformedValues>>,
	"control" | "name"
>;

export const fieldControlClassName = tw`h-12 w-full rounded-[8px] border border-crediblis-grey-light
bg-crediblis-surface-98 px-3 text-[16px] text-crediblis-grey-dark-hover outline-none
placeholder:text-crediblis-grey-light-active focus-visible:border-crediblis-teal-normal
aria-invalid:border-crediblis-red lg:h-14 lg:rounded-[12px] lg:px-4`;

const triggerClassName = tw`justify-between gap-2 text-left text-[14px] font-normal
data-placeholder:text-crediblis-grey-dark-hover lg:text-[16px]`;

const itemClassName = tw`min-h-9 rounded-[8px] pl-3 text-[14px] data-highlighted:bg-crediblis-teal-light
data-highlighted:text-crediblis-teal-normal`;

type FormFieldProps<
	TFieldValues extends FieldValues,
	TName extends FieldPath<TFieldValues>,
	TTransformedValues,
> = UnionDiscriminator<
	[
		{
			children: React.ReactNode;
			control?: Form.FormFieldBoundControllerProps<TFieldValues, TName, TTransformedValues>["control"];
		},
		{
			control: Form.FormFieldBoundControllerProps<TFieldValues, TName, TTransformedValues>["control"];
			render: Form.FormFieldBoundControllerProps<TFieldValues, TName, TTransformedValues>["render"];
		},
	]
> & {
	className?: string;
	label: string;
	name: TName;
};

export function FormField<
	TFieldValues extends FieldValues,
	TName extends FieldPath<TFieldValues>,
	TTransformedValues = TFieldValues,
>(props: FormFieldProps<TFieldValues, TName, TTransformedValues>) {
	const { children, className, control, label, name, render } = props;

	return (
		<Form.Field control={control} name={name} className={cnMerge("gap-3", className)}>
			<Form.Label className="text-[14px] font-normal text-crediblis-grey-dark-hover lg:text-[16px]">
				{label}
			</Form.Label>

			{render ?
				<Form.FieldBoundController control={control} name={name} render={render} />
			:	children}

			<Form.ErrorMessage className="text-[12px] text-crediblis-red lg:text-[14px]" />
		</Form.Field>
	);
}

type InputFieldProps<TFieldValues extends FieldValues> = Pick<
	InferProps<typeof Form.InputPrimitive>,
	"autoComplete" | "inputMode" | "placeholder" | "type"
>
	& SharedFieldProps<TFieldValues> & {
		className?: string;
		label: string;
	};

export function InputField<TFieldValues extends FieldValues>(props: InputFieldProps<TFieldValues>) {
	const { autoComplete, className, control, inputMode, label, name, placeholder, type } = props;

	return (
		<FormField className={className} control={control} name={name} label={label}>
			<Form.Input
				type={type}
				autoComplete={autoComplete}
				inputMode={inputMode}
				placeholder={placeholder}
				classNames={{ input: fieldControlClassName }}
			/>
		</FormField>
	);
}

type SelectFieldProps<TFieldValues extends FieldValues> = SharedFieldProps<TFieldValues> & {
	className?: string;
	label: string;
	options: readonly string[];
	placeholder: string;
};

export function SelectField<TFieldValues extends FieldValues>(props: SelectFieldProps<TFieldValues>) {
	const { className, control, label, name, options, placeholder } = props;

	return (
		<FormField
			className={className}
			control={control}
			name={name}
			label={label}
			render={({ field, fieldState }) => (
				<Select.Root value={field.value} onValueChange={field.onChange}>
					<Select.Trigger
						ref={field.ref}
						aria-invalid={fieldState.invalid}
						className={cnMerge(
							fieldControlClassName,
							triggerClassName,
							"shadow-none hover:shadow-none"
						)}
						classNames={{ icon: "size-6 text-crediblis-grey-dark-hover opacity-100" }}
					>
						<Select.Value placeholder={placeholder} />
					</Select.Trigger>

					<Select.Content>
						<For
							each={options}
							renderItem={(option) => (
								<Select.Item key={option} value={option} className={itemClassName}>
									{option}
								</Select.Item>
							)}
						/>
					</Select.Content>
				</Select.Root>
			)}
		/>
	);
}

const rankOptions = (options: readonly string[], query: string) => {
	if (!query) {
		return options;
	}

	return options
		.map((option) => ({ option, score: defaultFilter(option, query) }))
		.filter((rankedOption) => rankedOption.score > 0)
		.toSorted((rankedOptionA, rankedOptionB) => rankedOptionB.score - rankedOptionA.score)
		.map((rankedOption) => rankedOption.option);
};

type ComboboxFieldProps<TFieldValues extends FieldValues> = SelectFieldProps<TFieldValues> & {
	disabled?: boolean;
	onValueChange?: (value: string) => void;
	type: string;
};

export function ComboboxField<TFieldValues extends FieldValues>(props: ComboboxFieldProps<TFieldValues>) {
	const { className, control, disabled, label, name, onValueChange, options, placeholder, type } = props;

	const [inputValue, setInputValue] = useState("");

	// == Keeps the popup inside the field's DOM so it stays inside any modal focus trap
	const popupContainerRef = useRef<HTMLDivElement>(null);

	return (
		<FormField className={className} control={control} name={name} label={label}>
			<Form.FieldBoundController
				render={({ field, fieldState }) => (
					<ComboboxBase.Root
						items={options}
						filteredItems={rankOptions(options, inputValue)}
						disabled={disabled}
						autoHighlight={true}
						value={options.find((option) => option === field.value) ?? null}
						inputValue={inputValue}
						onInputValueChange={setInputValue}
						onValueChange={(value) => {
							if (!value) return;

							field.onChange(value);
							onValueChange?.(value);
						}}
					>
						<ComboboxBase.Trigger
							ref={field.ref}
							aria-invalid={fieldState.invalid}
							render={<Button theme="none" size="none" />}
							icon={<IconBox icon="lucide:chevron-down" />}
							className={cnMerge(
								fieldControlClassName,
								triggerClassName,
								`disabled:cursor-not-allowed disabled:opacity-60 *:data-[slot=combobox-icon]:size-6
								*:data-[slot=combobox-icon]:text-crediblis-grey-dark-hover
								*:data-[slot=combobox-icon]:[&_svg]:size-6`
							)}
						>
							<ComboboxBase.Value placeholder={placeholder} />
						</ComboboxBase.Trigger>

						<ComboboxBase.Content
							container={popupContainerRef}
							className="min-w-(--anchor-width) rounded-[12px] bg-crediblis-white"
						>
							<ComboboxBase.Input
								withTrigger={false}
								placeholder={`Search ${type}...`}
								className="h-10 text-[16px] lg:text-[14px]"
							/>
							<ComboboxBase.Empty className="p-3 text-[14px]">No {type} found.</ComboboxBase.Empty>
							<ComboboxBase.List className="max-h-64 p-1.5">
								{(option: string) => (
									<ComboboxBase.Item key={option} value={option} className={itemClassName}>
										{option}
									</ComboboxBase.Item>
								)}
							</ComboboxBase.List>
						</ComboboxBase.Content>
					</ComboboxBase.Root>
				)}
			/>

			<div ref={popupContainerRef} className="contents" />
		</FormField>
	);
}
