import { format, parseISO } from "date-fns";

export const formatDate = (date: string | Date, pattern = "do MMM, yyyy") => {
	return format(typeof date === "string" ? parseISO(date) : date, pattern);
};
