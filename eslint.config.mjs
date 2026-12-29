import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig(
	globalIgnores(["**/node_modules/", "android/", ".expo/", "dist/", "web-build/"]),
	tseslint.configs.recommended,
	{
		plugins: {
			"@typescript-eslint": tseslint.plugin,
			"react-hooks": reactHooks,
		},
		languageOptions: {
			parser: tseslint.parser,
			parserOptions: {
				project: true,
			},
		},
		rules: {
			"@typescript-eslint/no-require-imports": 0,
			"@typescript-eslint/no-explicit-any": 0,
			"react-hooks/rules-of-hooks": "error",
			"react-hooks/exhaustive-deps": "warn",
			"@typescript-eslint/no-unused-vars": [
				"warn",
				{
					varsIgnorePattern: "^_",
					argsIgnorePattern: "^_",
				},
			],
		},
		ignores: ["app.config.js", "babel.config.js", "my-app.d.ts", "eslint.config.mjs"],
	},
	{
		files: ["**/*.[js,jsx]"],
		...tseslint.configs.disableTypeChecked,
	},
);
