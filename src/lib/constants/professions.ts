export const professions = ["Medical Consultant", "Nurse", "Physiotherapist"] as const;

export type Profession = (typeof professions)[number];
