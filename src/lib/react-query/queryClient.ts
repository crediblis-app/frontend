import { QueryClient } from "@tanstack/react-query";

// NOTE - Called once per router instance, so each server request gets its own client
export const createQueryClient = () => {
	return new QueryClient({
		defaultOptions: {
			queries: {
				retry: 0,
				// == Absorbs refetch bursts from focus/remounts; mutations still invalidate what they change
				staleTime: 10_000,
			},
		},
	});
};
