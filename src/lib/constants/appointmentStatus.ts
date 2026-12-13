import { defineEnum } from "@zayne-labs/toolkit-type-helpers";

export const APPOINTMENT_STATUS = defineEnum(
	{
		ACCEPTED: "accepted",
		PENDING: "pending",
	},
	{ inferredUnionVariant: "values" }
);

export type AppointmentStatus = typeof APPOINTMENT_STATUS.$inferUnion;
