import { tw } from "@zayne-labs/toolkit-core";
import { REQUEST_STATUS, type RequestStatus } from "@/lib/constants/requestStatus";

export const requestStatusDetails = {
	[REQUEST_STATUS.ASSIGNED]: {
		className: tw`text-crediblis-green-normal`,
		label: "Assigned",
		tabLabel: "Assigned",
	},
	[REQUEST_STATUS.PENDING_APPROVAL]: {
		className: tw`text-crediblis-yellow-500`,
		label: "Pending Approval",
		tabLabel: "Pending approval",
	},
	[REQUEST_STATUS.PENDING_PAYMENT]: {
		className: tw`text-crediblis-teal-normal`,
		label: "Pending Payment",
		tabLabel: "Pending payment records",
	},
} satisfies Record<RequestStatus, { className: string; label: string; tabLabel: string }>;
