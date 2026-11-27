import { zayne } from "@zayne-labs/eslint-config";

export default zayne({
	ignores: ["eslint.config.js", "src/routeTree.gen.ts", ".monicon/**"],
	type: "app-strict",
	comments: {
		overrides: {
			"eslint-comments/require-description": "off",
		},
	},
	react: {
		refresh: false,
	},
	tailwindcssBetter: {
		settings: { entryPoint: "src/tailwind.css" },
	},
	tanstack: {
		router: true,
		query: true,
	},
	typescript: true,
});
