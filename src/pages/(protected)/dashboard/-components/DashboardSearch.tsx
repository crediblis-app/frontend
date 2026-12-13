import { IconBox } from "@/components/common/IconBox";
import { Form } from "@/components/ui/form";

type DashboardSearchProps = {
	onValueChange: (value: string) => void;
	placeholder: string;
	value: string;
};

function DashboardSearch(props: DashboardSearchProps) {
	const { onValueChange, placeholder, value } = props;

	return (
		<Form.InputGroup className="h-12 gap-2 rounded-[60px] bg-crediblis-white px-6 lg:h-16 lg:px-5">
			<Form.InputGroupAddon>
				<IconBox icon="lucide:search" className="size-4 lg:size-6" />
			</Form.InputGroupAddon>
			<Form.InputPrimitive
				type="search"
				placeholder={placeholder}
				value={value}
				onChange={(event) => onValueChange(event.target.value)}
				className="text-[14px] placeholder:text-crediblis-grey-light-active lg:text-[16px]"
			/>
		</Form.InputGroup>
	);
}

export { DashboardSearch };
