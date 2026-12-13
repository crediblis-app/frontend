import { notFound } from "@tanstack/react-router";
import { tw } from "@zayne-labs/toolkit-core";
import { defineEnum } from "@zayne-labs/toolkit-type-helpers";
import { professionByService } from "./professionals";

export const REQUEST_STATUS = defineEnum(
	{
		ASSIGNED: "assigned",
		PENDING_APPROVAL: "pending-approval",
		PENDING_PAYMENT: "pending-payment",
	},
	{ inferredUnionVariant: "values" }
);

export type RequestStatus = typeof REQUEST_STATUS.$inferUnion;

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

// TODO - Replace with the patient requests query once the backend exists
export const patientRequests = [
	{
		age: 32,
		concern: "My back aches, and I cannot stand upright.",
		date: "2026-11-17",
		id: "1",
		location: "Ikeja, Lagos",
		patientName: "Chinedu Eze",
		phoneNumber: "000 000 000 00",
		preferredWorker: "None",
		service: "Physiotherapy",
		sex: "Female",
		status: REQUEST_STATUS.PENDING_APPROVAL,
	},
	{
		age: 32,
		concern: "My back aches, and I cannot stand upright.",
		date: "2026-11-15",
		id: "2",
		location: "Ikeja, Lagos",
		patientName: "Ngozi Chikezie",
		phoneNumber: "000 000 000 00",
		preferredWorker: "None",
		service: "Nursing Care",
		sex: "Female",
		status: REQUEST_STATUS.PENDING_APPROVAL,
	},
	{
		age: 32,
		concern: "My back aches, and I cannot stand upright.",
		date: "2026-11-15",
		id: "3",
		location: "Ikeja, Lagos",
		patientName: "Williams Christopher",
		phoneNumber: "000 000 000 00",
		preferredWorker: "None",
		service: "Nursing Care",
		sex: "Female",
		status: REQUEST_STATUS.PENDING_PAYMENT,
	},
	{
		age: 32,
		concern: "My back aches, and I cannot stand upright.",
		date: "2026-11-15",
		id: "4",
		location: "Ikeja, Lagos",
		patientName: "Williams Christopher",
		phoneNumber: "000 000 000 00",
		preferredWorker: "None",
		service: "Nursing Care",
		sex: "Female",
		status: REQUEST_STATUS.PENDING_PAYMENT,
	},
	{
		age: 32,
		concern: "My back aches, and I cannot stand upright.",
		date: "2026-11-15",
		id: "5",
		location: "Ikeja, Lagos",
		patientName: "Williams Christopher",
		phoneNumber: "000 000 000 00",
		preferredWorker: "None",
		service: "Nursing Care",
		sex: "Female",
		status: REQUEST_STATUS.ASSIGNED,
	},
] satisfies Array<
	Record<string, unknown> & { service: keyof typeof professionByService; status: RequestStatus }
>;

export type PatientRequest = (typeof patientRequests)[number];

export const getPatientRequest = (requestId: string) => {
	const request = patientRequests.find((item) => item.id === requestId);

	if (!request) {
		// eslint-disable-next-line ts-eslint/only-throw-error -- TanStack Router not-found errors are thrown
		throw notFound();
	}

	return request;
};
