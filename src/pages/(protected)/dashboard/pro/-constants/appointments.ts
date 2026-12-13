import { APPOINTMENT_STATUS, type AppointmentStatus } from "@/lib/constants/appointmentStatus";
import type { NigeriaState } from "@/lib/constants/nigeria";
import type { Profession } from "@/lib/constants/professions";

export const appointmentStatusDetails = {
	[APPOINTMENT_STATUS.ACCEPTED]: { tabLabel: "Accepted" },
	[APPOINTMENT_STATUS.PENDING]: { tabLabel: "New appointment" },
} satisfies Record<AppointmentStatus, { tabLabel: string }>;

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
