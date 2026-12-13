import { notFound } from "@tanstack/react-router";
import type { FileMeta } from "@zayne-labs/toolkit-core";
import type { NigeriaState } from "@/lib/constants/nigeria";
import { PROFESSIONAL_STATUS, type ProfessionalStatus } from "@/lib/constants/professionalStatus";
import type { Profession } from "@/lib/constants/professions";

// TODO - Delete this file once the backend exists: point each `queryFn`/`mutationFn` in
// `@/lib/react-query` at `callBackendApiForQuery` instead. Responses mirror the backend's `{ data }` envelope.

const patients = [
	{
		dateJoined: "2026-11-02",
		email: "clementsarah@gmail.com",
		id: "1",
		location: "Ikeja, Lagos",
		name: "Clement Sarah",
		phoneNumber: "000 000 000 00",
		requestCount: 2,
	},
	{
		dateJoined: "2026-11-02",
		email: "clementchidinma@gmail.com",
		id: "2",
		location: "Ikeja, Lagos",
		name: "Clement Chidinma",
		phoneNumber: "000 000 000 00",
		requestCount: 1,
	},
];

const admins = [
	{
		dateJoined: "2026-11-02",
		email: "clementsarah@gmail.com",
		handledCount: 2,
		id: "1",
		name: "Clement Sarah",
		phoneNumber: "000 000 000 00",
		status: "Active",
	},
	{
		dateJoined: "2026-11-02",
		email: "clementchidinma@gmail.com",
		handledCount: 1,
		id: "2",
		name: "Clement Chidinma",
		phoneNumber: "000 000 000 00",
		status: "Active",
	},
];

const professionals = [
	{
		address: "24, Afolabi Ogunleye Street, Ikeja, Lagos",
		certificate: {
			id: "certificate-1",
			name: "Professional registration certificate.pdf",
			size: 348_160,
			type: "application/pdf",
			url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
		},
		dateJoined: "2026-11-20",
		dateOfBirth: "1990-04-12",
		email: "tundebello@gmail.com",
		fullName: "Tunde Bello",
		id: "1",
		lgaOfResidence: "Ikeja",
		licenseNumber: "000 000 000 00",
		phoneNumber: "081 000 000 00",
		profession: "Physiotherapist",
		stateOfOrigin: "Kwara",
		stateOfResidence: "Lagos",
		status: PROFESSIONAL_STATUS.APPROVED,
		yearsOfExperience: 8,
	},
	{
		address: "24, Afolabi Ogunleye Street, Ikeja, Lagos",
		certificate: {
			id: "certificate-2",
			name: "Professional registration certificate.pdf",
			size: 348_160,
			type: "application/pdf",
			url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
		},
		dateJoined: "2026-11-20",
		dateOfBirth: "1990-04-12",
		email: "tundebello@gmail.com",
		fullName: "Tunde Bello",
		id: "2",
		lgaOfResidence: "Ikeja",
		licenseNumber: "000 000 000 00",
		phoneNumber: "081 000 000 00",
		profession: "Physiotherapist",
		stateOfOrigin: "Kwara",
		stateOfResidence: "Lagos",
		status: PROFESSIONAL_STATUS.PENDING,
		yearsOfExperience: 8,
	},
] satisfies Array<
	Record<string, unknown> & {
		certificate: FileMeta;
		profession: Profession;
		stateOfOrigin: NigeriaState;
		stateOfResidence: NigeriaState;
		status: ProfessionalStatus;
	}
>;

const store = { admins, patients, professionals };

const respond = <TData>(data: TData) => Promise.resolve({ data });

export const mockApi = {
	approveProfessional: (professionalId: string) => {
		store.professionals = store.professionals.map((professional) =>
			professional.id === professionalId ?
				{ ...professional, status: PROFESSIONAL_STATUS.APPROVED }
			:	professional
		);

		return respond(null);
	},

	deactivateProfessional: (_professionalId: string) => respond(null),

	getAdmins: () => respond(store.admins),

	getPatients: () => respond(store.patients),

	getProfessional: (professionalId: string) => {
		const professional = store.professionals.find((item) => item.id === professionalId);

		if (!professional) {
			// eslint-disable-next-line ts-eslint/only-throw-error -- TanStack Router not-found errors are thrown
			throw notFound();
		}

		return respond(professional);
	},

	getProfessionals: () => respond(store.professionals),

	inviteAdmin: (_body: { email: string; fullName: string }) => respond(null),

	rejectProfessional: (professionalId: string) => {
		store.professionals = store.professionals.filter(
			(professional) => professional.id !== professionalId
		);

		return respond(null);
	},

	removeAdmin: (adminId: string) => {
		store.admins = store.admins.filter((admin) => admin.id !== adminId);

		return respond(null);
	},

	removeProfessional: (professionalId: string) => {
		store.professionals = store.professionals.filter(
			(professional) => professional.id !== professionalId
		);

		return respond(null);
	},
};
