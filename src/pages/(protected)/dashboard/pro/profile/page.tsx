import { createFileRoute } from "@tanstack/react-router";
import { IconBox } from "@/components/common/IconBox";
import { Button } from "@/components/ui";
import { Main } from "@/pages/-components/Main";
import { professionalProfile } from "../-constants/appointments";
import { ProfessionalProfileDetails } from "../../-components/ProfessionalProfileDetails";

export const Route = createFileRoute("/(protected)/dashboard/pro/profile/")({
	component: ProfessionalProfilePage,
});

function ProfessionalProfilePage() {
	const navigate = Route.useNavigate();

	// TODO - Clear the session through the logout endpoint once the backend exists
	const handleLogout = () => {
		void navigate({ to: "/" });
	};

	return (
		<Main>
			<section className="flex flex-col rounded-[24px] bg-crediblis-white px-7 py-11 lg:px-13 lg:py-14">
				<h2 className="text-[16px]/6 font-semibold lg:text-[24px]/8">Profile</h2>

				<ProfessionalProfileDetails professional={professionalProfile} className="mt-6 lg:mt-8" />

				<Button
					unstyled
					className="mt-6 flex w-fit items-center gap-2 text-[14px] text-crediblis-red lg:mt-8
						lg:text-[16px]"
					onClick={handleLogout}
				>
					Log out
					<IconBox icon="lucide:log-out" className="size-4 lg:size-5" />
				</Button>
			</section>
		</Main>
	);
}
