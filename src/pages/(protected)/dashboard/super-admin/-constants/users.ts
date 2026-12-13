import { tw } from "@zayne-labs/toolkit-core";
import { PROFESSIONAL_STATUS, type ProfessionalStatus } from "@/lib/constants/professionalStatus";

export const professionalStatusDetails = {
	[PROFESSIONAL_STATUS.APPROVED]: { className: tw`text-crediblis-green-normal`, label: "Approved" },
	[PROFESSIONAL_STATUS.PENDING]: { className: tw`text-crediblis-red`, label: "Pending" },
} satisfies Record<ProfessionalStatus, { className: string; label: string }>;
