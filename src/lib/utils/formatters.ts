import { format, parseISO } from "date-fns";

export const formatDate = (date: string | Date) => {
	return format(typeof date === "string" ? parseISO(date) : date, "do MMM, yyyy");
};
