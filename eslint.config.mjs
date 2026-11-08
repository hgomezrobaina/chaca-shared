import js from "@eslint/js"
import tseslint from "typescript-eslint"
import importPlugin from "eslint-plugin-import"
import prettierRecommended from "eslint-plugin-prettier/recommended"

// Imita chaca/eslint.config.mjs, con una diferencia a propósito: aquí
// "@typescript-eslint/no-explicit-any" se queda en "error" (la regla de
// diseño de este plan prohíbe `any` en código nuevo; la propia librería lo
// desactiva, pero eso no se imita).
export default tseslint.config(
  {
    ignores: ["node_modules/", "**/dist/", "**/coverage/", "**/test-report/"],
  },

  js.configs.recommended,
  ...tseslint.configs.recommended,
  importPlugin.flatConfigs.recommended,
  importPlugin.flatConfigs.typescript,

  // Debe ir al final: apaga cualquier regla de formato que choque con
  // Prettier y reporta sus diferencias como errores de ESLint.
  prettierRecommended,

  {
    files: ["**/*.mjs", "**/*.js", "**/*.mts", "**/*.cts"],
    rules: {
      "import/no-unresolved": "off",
    },
  },

  {
    files: ["**/*.ts"],
    settings: {
      "import/resolver": {
        typescript: true,
        node: true,
      },
    },
    rules: {
      "no-duplicate-imports": "error",
      "import/no-unresolved": "error",
      "require-yield": "error",
      "no-console": "error",
      "require-await": "error",
      eqeqeq: "error",
      // `Module.generate(args)` es una firma uniforme para los 165 módulos del catálogo; 112 no
      // usan `args` porque no aceptan argumentos, y no son una variable sin usar olvidada.
      "@typescript-eslint/no-unused-vars": ["error", { args: "none" }],
    },
  },
)
