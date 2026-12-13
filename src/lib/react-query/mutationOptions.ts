import { mutationOptions } from "@tanstack/react-query";
import { mockApi } from "../api/mockApi";

export const inviteAdminMutation = () => {
	return mutationOptions({
		mutationFn: (body: Parameters<typeof mockApi.inviteAdmin>[0]) => mockApi.inviteAdmin(body),
		mutationKey: ["users", "admins", "invite"],
	});
};

export const removeAdminMutation = () => {
	return mutationOptions({
		mutationFn: (adminId: string) => mockApi.removeAdmin(adminId),
		mutationKey: ["users", "admins", "remove"],
		onSuccess: (_data, _variables, _onMutateResult, context) => {
			void context.client.invalidateQueries({ queryKey: ["users", "admins"] });
		},
	});
};

export const approveProfessionalMutation = () => {
	return mutationOptions({
		mutationFn: (professionalId: string) => mockApi.approveProfessional(professionalId),
		mutationKey: ["users", "professionals", "approve"],
		onSuccess: (_data, _variables, _onMutateResult, context) => {
			void context.client.invalidateQueries({ queryKey: ["users", "professionals"] });
		},
	});
};

export const deactivateProfessionalMutation = () => {
	return mutationOptions({
		mutationFn: (professionalId: string) => mockApi.deactivateProfessional(professionalId),
		mutationKey: ["users", "professionals", "deactivate"],
		onSuccess: (_data, _variables, _onMutateResult, context) => {
			void context.client.invalidateQueries({ queryKey: ["users", "professionals"] });
		},
	});
};

export const rejectProfessionalMutation = () => {
	return mutationOptions({
		mutationFn: (professionalId: string) => mockApi.rejectProfessional(professionalId),
		mutationKey: ["users", "professionals", "reject"],
		onSuccess: (_data, professionalId, _onMutateResult, context) => {
			context.client.removeQueries({ queryKey: ["users", "professionals", professionalId] });
			void context.client.invalidateQueries({ queryKey: ["users", "professionals"] });
		},
	});
};

export const removeProfessionalMutation = () => {
	return mutationOptions({
		mutationFn: (professionalId: string) => mockApi.removeProfessional(professionalId),
		mutationKey: ["users", "professionals", "remove"],
		onSuccess: (_data, professionalId, _onMutateResult, context) => {
			context.client.removeQueries({ queryKey: ["users", "professionals", professionalId] });
			void context.client.invalidateQueries({ queryKey: ["users", "professionals"] });
		},
	});
};

export const acceptPatientRequestMutation = () => {
	return mutationOptions({
		mutationFn: (requestId: string) => mockApi.acceptPatientRequest(requestId),
		mutationKey: ["requests", "accept"],
		onSuccess: (_data, _variables, _onMutateResult, context) => {
			void context.client.invalidateQueries({ queryKey: ["requests"] });
		},
	});
};

export const acceptAppointmentMutation = () => {
	return mutationOptions({
		mutationFn: (appointmentId: string) => mockApi.acceptAppointment(appointmentId),
		mutationKey: ["appointments", "accept"],
		onSuccess: (_data, _variables, _onMutateResult, context) => {
			void context.client.invalidateQueries({ queryKey: ["appointments"] });
		},
	});
};

export const declineAppointmentMutation = () => {
	return mutationOptions({
		mutationFn: (body: Parameters<typeof mockApi.declineAppointment>[0]) =>
			mockApi.declineAppointment(body),
		mutationKey: ["appointments", "decline"],
		onSuccess: (_data, _variables, _onMutateResult, context) => {
			void context.client.invalidateQueries({ queryKey: ["appointments"] });
		},
	});
};

export const uploadPaymentReceiptMutation = () => {
	return mutationOptions({
		mutationFn: (body: Parameters<typeof mockApi.uploadPaymentReceipt>[0]) =>
			mockApi.uploadPaymentReceipt(body),
		mutationKey: ["requests", "receipt", "upload"],
	});
};
