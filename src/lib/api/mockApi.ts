import { notFound } from "@tanstack/react-router";
import type { FileMeta } from "@zayne-labs/toolkit-core";
import { APPOINTMENT_STATUS, type AppointmentStatus } from "@/lib/constants/appointmentStatus";
import type { NigeriaState } from "@/lib/constants/nigeria";
import { PROFESSIONAL_STATUS, type ProfessionalStatus } from "@/lib/constants/professionalStatus";
import type { Profession, Service } from "@/lib/constants/professions";
import { REQUEST_STATUS, type RequestStatus } from "@/lib/constants/requestStatus";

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

const patientRequests = [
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
] satisfies Array<Record<string, unknown> & { service: Service; status: RequestStatus }>;

const appointments = [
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

const store = {
	admins,
	appointments,
	// == Widened so a request can move to any status, not only the one its seed entry starts with
	patientRequests: patientRequests as Array<
		Omit<(typeof patientRequests)[number], "status"> & { status: RequestStatus }
	>,
	patients,
	professionals,
};

const respond = <TData>(data: TData) => Promise.resolve({ data });

export const mockApi = {
	acceptAppointment: (appointmentId: string) => {
		store.appointments = store.appointments.map((appointment) =>
			appointment.id === appointmentId ?
				{ ...appointment, status: APPOINTMENT_STATUS.ACCEPTED }
			:	appointment
		);

		return respond(null);
	},

	acceptPatientRequest: (requestId: string) => {
		store.patientRequests = store.patientRequests.map((request) =>
			request.id === requestId ? { ...request, status: REQUEST_STATUS.PENDING_PAYMENT } : request
		);

		return respond(null);
	},

	approveProfessional: (professionalId: string) => {
		store.professionals = store.professionals.map((professional) =>
			professional.id === professionalId ?
				{ ...professional, status: PROFESSIONAL_STATUS.APPROVED }
			:	professional
		);

		return respond(null);
	},

	deactivateProfessional: (_professionalId: string) => respond(null),

	// == A declined appointment leaves the professional's list; the request goes back to the admin to reassign
	declineAppointment: (body: { appointmentId: string; reason: string }) => {
		store.appointments = store.appointments.filter(
			(appointment) => appointment.id !== body.appointmentId
		);

		return respond(null);
	},

	getAdmins: () => respond(store.admins),

	getAppointment: (appointmentId: string) => {
		const appointment = store.appointments.find((item) => item.id === appointmentId);

		if (!appointment) {
			// eslint-disable-next-line ts-eslint/only-throw-error -- TanStack Router not-found errors are thrown
			throw notFound();
		}

		return respond(appointment);
	},

	getAppointments: () => respond(store.appointments),

	getPatientRequest: (requestId: string) => {
		const request = store.patientRequests.find((item) => item.id === requestId);

		if (!request) {
			// eslint-disable-next-line ts-eslint/only-throw-error -- TanStack Router not-found errors are thrown
			throw notFound();
		}

		return respond(request);
	},

	getPatientRequests: () => respond(store.patientRequests),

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

	uploadPaymentReceipt: (_body: { receipt: File; requestId: string }) => respond(null),
};
