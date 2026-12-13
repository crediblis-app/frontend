import { defineEnum } from "@zayne-labs/toolkit-type-helpers";

export const PROFESSIONAL_STATUS = defineEnum(
	{
		APPROVED: "approved",
		PENDING: "pending",
	},
	{ inferredUnionVariant: "values" }
);

export type ProfessionalStatus = typeof PROFESSIONAL_STATUS.$inferUnion;
