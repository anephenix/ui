import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "anephenix-ui",
		compatibilityDate: "2026-05-02",
		compatibilityFlags: ["global_fetch_strictly_public"],
		observability: {
			enabled: true,
		},
		env: {
			SESSION: bindings.kv({
				id: "bf7fba9d619e4fa680b059c8ddba5801",
			}),
		},
	},
});
