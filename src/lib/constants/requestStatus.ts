import { defineEnum } from "@zayne-labs/toolkit-type-helpers";

export const REQUEST_STATUS = defineEnum(
	{
		ASSIGNED: "assigned",
		PENDING_APPROVAL: "pending-approval",
		PENDING_PAYMENT: "pending-payment",
	},
	{ inferredUnionVariant: "values" }
);

export type RequestStatus = typeof REQUEST_STATUS.$inferUnion;
