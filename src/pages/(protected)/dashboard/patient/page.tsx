import { createFileRoute } from "@tanstack/react-router";
import { IconBox } from "@/components/common/IconBox";
import { Form } from "@/components/ui/form";
import { Main } from "@/pages/-components/Main";

export const Route = createFileRoute("/(protected)/dashboard/patient/")({
	component: PatientHomePage,
});

function PatientHomePage() {
	return (
		<Main>
			<Form.InputGroup className="rounded-[60px] bg-white px-6 py-3.5">
				<Form.InputGroupAddon>
					<IconBox icon="lucide:search" />
				</Form.InputGroupAddon>
				<Form.InputPrimitive
					type="search"
					placeholder="Search service by name"
					className="text-[14px] placeholder:text-crediblis-grey-light-active"
				/>
			</Form.InputGroup>
		</Main>
	);
}
