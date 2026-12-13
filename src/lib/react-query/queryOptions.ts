import { queryOptions } from "@tanstack/react-query";
import { mockApi } from "../api/mockApi";

export const patientsQuery = () => {
	return queryOptions({
		queryFn: () => mockApi.getPatients(),
		queryKey: ["users", "patients"],
		select: (data) => data.data,
	});
};

export type PatientsQueryResultType = Awaited<
	ReturnType<NonNullable<ReturnType<typeof patientsQuery>["select"]>>
>;

export const adminsQuery = () => {
	return queryOptions({
		queryFn: () => mockApi.getAdmins(),
		queryKey: ["users", "admins"],
		select: (data) => data.data,
	});
};

export type AdminsQueryResultType = Awaited<
	ReturnType<NonNullable<ReturnType<typeof adminsQuery>["select"]>>
>;

export const professionalsQuery = () => {
	return queryOptions({
		queryFn: () => mockApi.getProfessionals(),
		queryKey: ["users", "professionals"],
		select: (data) => data.data,
	});
};

export type ProfessionalsQueryResultType = Awaited<
	ReturnType<NonNullable<ReturnType<typeof professionalsQuery>["select"]>>
>;

export const professionalQuery = (professionalId: string) => {
	return queryOptions({
		queryFn: () => mockApi.getProfessional(professionalId),
		queryKey: ["users", "professionals", professionalId],
		select: (data) => data.data,
	});
};

export type ProfessionalQueryResultType = Awaited<
	ReturnType<NonNullable<ReturnType<typeof professionalQuery>["select"]>>
>;

export const patientRequestsQuery = () => {
	return queryOptions({
		queryFn: () => mockApi.getPatientRequests(),
		queryKey: ["requests"],
		select: (data) => data.data,
	});
};

export type PatientRequestsQueryResultType = Awaited<
	ReturnType<NonNullable<ReturnType<typeof patientRequestsQuery>["select"]>>
>;

export const patientRequestQuery = (requestId: string) => {
	return queryOptions({
		queryFn: () => mockApi.getPatientRequest(requestId),
		queryKey: ["requests", requestId],
		select: (data) => data.data,
	});
};

export const appointmentsQuery = () => {
	return queryOptions({
		queryFn: () => mockApi.getAppointments(),
		queryKey: ["appointments"],
		select: (data) => data.data,
	});
};

export type AppointmentsQueryResultType = Awaited<
	ReturnType<NonNullable<ReturnType<typeof appointmentsQuery>["select"]>>
>;

export const appointmentQuery = (appointmentId: string) => {
	return queryOptions({
		queryFn: () => mockApi.getAppointment(appointmentId),
		queryKey: ["appointments", appointmentId],
		select: (data) => data.data,
	});
};
