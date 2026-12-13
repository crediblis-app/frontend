import { professional } from "@/assets/images/admin";
import type { Profession } from "@/lib/constants/professions";

// TODO - Replace with the professionals query once the backend exists
export const professionals = [
	{
		experienceYears: 4,
		id: "1",
		image: professional,
		location: "Ikeja, Lagos",
		name: "Sandra Blessing Ikechukwu",
		phoneNumber: "081 000 000 00",
		profession: "Physiotherapist",
		workplace: "Lagos State University Teaching Hospital (LASUTH)",
	},
	{
		experienceYears: 2,
		id: "2",
		image: professional,
		location: "Abuja, FCT",
		name: "David Okafor",
		phoneNumber: "081 000 000 00",
		profession: "Physiotherapist",
		workplace: "National Hospital Abuja",
	},
	{
		experienceYears: 4,
		id: "3",
		image: professional,
		location: "Ikeja, Lagos",
		name: "Sandra Blessing Ikechukwu",
		phoneNumber: "081 000 000 00",
		profession: "Nurse",
		workplace: "Lagos State University Teaching Hospital (LASUTH)",
	},
	{
		experienceYears: 2,
		id: "4",
		image: professional,
		location: "Abuja, FCT",
		name: "David Okafor",
		phoneNumber: "081 000 000 00",
		profession: "Nurse",
		workplace: "National Hospital Abuja",
	},
	{
		experienceYears: 4,
		id: "5",
		image: professional,
		location: "Ikeja, Lagos",
		name: "Sandra Blessing Ikechukwu",
		phoneNumber: "081 000 000 00",
		profession: "Medical Consultant",
		workplace: "Lagos State University Teaching Hospital (LASUTH)",
	},
	{
		experienceYears: 4,
		id: "6",
		image: professional,
		location: "Ikeja, Lagos",
		name: "Sandra Blessing Ikechukwu",
		phoneNumber: "081 000 000 00",
		profession: "Physiotherapist",
		workplace: "Lagos State University Teaching Hospital (LASUTH)",
	},
];

export type Professional = (typeof professionals)[number];

export const professionByService = {
	"Medical Consultation": "Medical Consultant",
	"Nursing Care": "Nurse",
	Physiotherapy: "Physiotherapist",
} satisfies Record<string, Profession>;
