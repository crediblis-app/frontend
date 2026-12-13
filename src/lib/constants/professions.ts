export const professions = ["Medical Consultant", "Nurse", "Physiotherapist"] as const;

export type Profession = (typeof professions)[number];

export const professionByService = {
	"Medical Consultation": "Medical Consultant",
	"Nursing Care": "Nurse",
	Physiotherapy: "Physiotherapist",
} satisfies Record<string, Profession>;

export type Service = keyof typeof professionByService;
