import { monicon } from "@monicon/vite";
import { setupPlugins } from "@responsive-image/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [
		// == Must come first; it also strips the devtools out of production builds
		devtools(),
		tailwindcss(),
		monicon(),
		setupPlugins({
			format: ["webp"],
			include: /^[^?]+\.(png|jpg)\?.*responsive.*$/,
			lqip: { type: "thumbhash" },
			w: [640, 1200],
		}),
		tanstackStart({
			router: {
				indexToken: "page",
				// == Route files live in src/pages (resolved relative to srcDirectory)
				routesDirectory: "pages",
				// == Directory layout files are named `layout.tsx` instead of the default `route.tsx`
				routeToken: "layout",
			},
		}),
		// == Turns Start's fetch handler into a runnable server (.output/server/index.mjs).
		// == Nitro picks a host preset automatically on Vercel/Netlify/Cloudflare builds and falls back to node-server.
		nitro(),
		// == React's plugin must come after Start's plugin
		react(),
	],
	resolve: {
		tsconfigPaths: true,
	},
	server: {
		port: 5173,
	},
});
