import type { TanStackDevtoolsReactPlugin } from "@tanstack/react-devtools";
import { ReactQueryDevtoolsPanel } from "@tanstack/react-query-devtools";

export const ReactQueryDevtoolsPlugin = {
	name: "TanStack Query",
	render: <ReactQueryDevtoolsPanel />,
} satisfies TanStackDevtoolsReactPlugin;
