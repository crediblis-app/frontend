import { createRouter } from "@tanstack/react-router";
import { setupRouterSsrQueryIntegration } from "@tanstack/react-router-ssr-query";
import { createQueryClient } from "./lib/react-query/queryClient";
import { ErrorPage } from "./pages/-components/ErrorPage";
import { NotFoundPage } from "./pages/-components/NotFound";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
	const queryClient = createQueryClient();

	const router = createRouter({
		context: { queryClient },
		defaultErrorComponent: ErrorPage,
		defaultNotFoundComponent: NotFoundPage,
		defaultPreload: "intent",
		// == Let TanStack Query's staleTime decide freshness instead of a second router-level cache
		defaultPreloadStaleTime: 0,
		routeTree,
		scrollRestoration: true,
	});

	setupRouterSsrQueryIntegration({ queryClient, router });

	return router;
};

declare module "@tanstack/react-router" {
	// eslint-disable-next-line ts-eslint/consistent-type-definitions
	interface Register {
		router: ReturnType<typeof getRouter>;
	}
}
