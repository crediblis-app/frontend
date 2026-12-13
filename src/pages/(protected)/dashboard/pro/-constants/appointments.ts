import { notFound } from "@tanstack/react-router";
import { defineEnum } from "@zayne-labs/toolkit-type-helpers";
import type { NigeriaState } from "@/lib/constants/nigeria";
import type { Profession } from "@/lib/constants/professions";

export const APPOINTMENT_STATUS = defineEnum(
	{
		ACCEPTED: "accepted",
		PENDING: "pending",
	},
	{ inferredUnionVariant: "values" }
);

export type AppointmentStatus = typeof APPOINTMENT_STATUS.$inferUnion;

export const appointmentStatusDetails = {
	[APPOINTMENT_STATUS.ACCEPTED]: { tabLabel: "Accepted" },
	[APPOINTMENT_STATUS.PENDING]: { tabLabel: "New appointment" },
} satisfies Record<AppointmentStatus, { tabLabel: string }>;

// TODO - Replace with the professional's appointments query once the backend exists
export const appointments = [
	{
		age: 32,
		concern: "My back aches, and I cannot stand upright.",
		date: "2026-11-15",
		id: "1",
		location: "Ikeja, Lagos",
		patientName: "Williams Christopher",
		phoneNumber: "000 000 000 00",
		preferredWorker: "None",
		service: "Nursing Care",
		sex: "Female",
		status: APPOINTMENT_STATUS.PENDING,
	},
	{
		age: 32,
		concern: "My back aches, and I cannot stand upright.",
		date: "2026-11-15",
		id: "2",
		location: "Ikeja, Lagos",
		patientName: "Williams Christopher",
		phoneNumber: "000 000 000 00",
		preferredWorker: "None",
		service: "Nursing Care",
		sex: "Female",
		status: APPOINTMENT_STATUS.ACCEPTED,
	},
] satisfies Array<Record<string, unknown> & { status: AppointmentStatus }>;

export type Appointment = (typeof appointments)[number];

export const getAppointment = (appointmentId: string) => {
	const appointment = appointments.find((item) => item.id === appointmentId);

	if (!appointment) {
		// eslint-disable-next-line ts-eslint/only-throw-error -- TanStack Router not-found errors are thrown
		throw notFound();
	}

	return appointment;
};

// TODO - Replace with the session professional's profile once the backend exists
export const professionalProfile = {
	address: "24, Afolabi Ogunleye Street, Ikeja, Lagos",
	dateOfBirth: "1990-04-12",
	email: "tundebello@gmail.com",
	fullName: "Tunde Bello",
	lgaOfResidence: "Ikeja",
	licenseNumber: "000 000 000 00",
	phoneNumber: "081 000 000 00",
	profession: "Medical Consultant",
	stateOfOrigin: "Kwara",
	stateOfResidence: "Lagos",
} satisfies Record<string, string> & {
	profession: Profession;
	stateOfOrigin: NigeriaState;
	stateOfResidence: NigeriaState;
};
