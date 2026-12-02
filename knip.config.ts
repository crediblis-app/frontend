import { zayne } from "@zayne-labs/knip-config";

export default zayne({
	extend: {
		entry: [
			// == Loaded by name by the `@monicon/vite` plugin, not imported
			"monicon.config.ts",
			// == Imported with `?url` in __root.tsx, which Knip can't follow
			"tailwind.css!",
			"src/assets/css/fonts.css!",
			// == File-based routes are discovered by the TanStack Start plugin, not imported
			"src/pages/**/*.tsx!",
			// TODO - Remove once screens import the components
			"src/components/**/*.{ts,tsx}!",
		],

		// TODO - Remove once the backend API client is wired up
		ignoreDependencies: [
			"@zayne-labs/callapi",
			"@zayne-labs/callapi-plugins",
			"zod",
			"@hookform/resolvers",
			// == @responsive-image/react uses @responsive-image/core internally for local images
			"@responsive-image/core",
		],

		ignoreExportsUsedInFile: true,

		// == Vendored UI primitives keep their full compound-part surface, used or not
		ignoreIssues: {
			"src/components/animated/**": ["exports", "types"],
			"src/components/common/Image.tsx": ["exports"],
			"src/components/ui/**": ["exports", "types"],
		},

		project: [
			"**/*.{js,cjs,mjs,jsx,ts,cts,mts,tsx,css}!",
			"!.monicon/**",
			"!monicon-config/**",
			"!src/routeTree.gen.ts",
		],
	},
});
