/// <reference types="vite/client" />

import { TanStackDevtools } from "@tanstack/react-devtools";
import type { QueryClient } from "@tanstack/react-query";
import { ReactQueryDevtoolsPanel } from "@tanstack/react-query-devtools";
import { createRootRouteWithContext, HeadContent, Scripts } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { Toaster } from "sonner";
import fontsCss from "@/assets/css/fonts.css?url";
import poppinsRegularFont from "@/assets/fonts/poppins_5.3.0_latin-400-normal.woff2?url";
import appCss from "../../tailwind.css?url";
import { ErrorPage } from "./-components/ErrorPage";
import { NotFoundPage } from "./-components/NotFound";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
	errorComponent: ErrorPage,
	head: () => ({
		links: [
			// == Preload the body weight so text doesn't wait on the stylesheet to discover it
			{
				as: "font",
				crossOrigin: "anonymous",
				href: poppinsRegularFont,
				rel: "preload",
				type: "font/woff2",
			},
			{ href: fontsCss, rel: "stylesheet" },
			{ href: appCss, rel: "stylesheet" },
		],
		meta: [
			// eslint-disable-next-line unicorn/text-encoding-identifier-case -- HTML charset label, not a Node encoding
			{ charSet: "utf-8" },
			{ content: "width=device-width, initial-scale=1", name: "viewport" },
			{ title: "Crediblis - Trusted home healthcare" },
		],
	}),
	notFoundComponent: NotFoundPage,
	shellComponent: RootShellPage,
});

function RootShellPage(props: { children: React.ReactNode }) {
	const { children } = props;

	return (
		<html lang="en">
			<head>
				<HeadContent />
			</head>

			<body className="isolate flex min-h-svh flex-col">
				{children}

				<Toaster richColors={true} />
				<TanStackDevtools
					config={{ position: "bottom-right" }}
					plugins={[
						{ name: "TanStack Router", render: <TanStackRouterDevtoolsPanel /> },
						{ name: "TanStack Query", render: <ReactQueryDevtoolsPanel /> },
					]}
				/>
				<Scripts />
			</body>
		</html>
	);
}
