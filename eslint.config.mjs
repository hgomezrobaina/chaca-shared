import js from "@eslint/js"
import tseslint from "typescript-eslint"
import importPlugin from "eslint-plugin-import"
import prettierRecommended from "eslint-plugin-prettier/recommended"
import { fileURLToPath, URL } from "node:url"

// Las cinco áreas de `packages/shared/src` y quién puede importar de quién. Antes lo garantizaban
// los `package.json` de cinco paquetes separados; ahora lo garantiza esta regla (requirements.md,
// regla 3). La dirección de cada área es la de las dependencias de entonces.
const AREAS = [
  "content-model",
  "param-definitions",
  "modules-catalog",
  "docs-content",
  "blog-content",
]
const BARREL = ["./index.ts"]

const FORBIDDEN_DIRECTIONS = [
  {
    target: "./content-model",
    from: ["./param-definitions", "./modules-catalog", "./docs-content", "./blog-content"],
  },
  {
    target: "./param-definitions",
    from: ["./modules-catalog", "./docs-content", "./blog-content"],
  },
  {
    target: "./modules-catalog",
    from: ["./param-definitions", "./docs-content", "./blog-content"],
  },
  { target: "./docs-content", from: ["./blog-content"] },
  { target: "./blog-content", from: ["./modules-catalog"] },
]

// Lo que cada área sí puede consumir de otra, pero solo por su barrel (`index.ts`), nunca por un
// archivo interno.
const BARREL_ONLY_DIRECTIONS = [
  { target: "./param-definitions", from: "./content-model" },
  { target: "./modules-catalog", from: "./content-model" },
  { target: "./docs-content", from: "./content-model" },
  { target: "./docs-content", from: "./param-definitions" },
  { target: "./docs-content", from: "./modules-catalog" },
  { target: "./blog-content", from: "./content-model" },
  { target: "./blog-content", from: "./docs-content" },
  { target: "./blog-content", from: "./param-definitions" },
]

// Ningún área importa la entrada única (`src/index.ts`): por ahí se llega a cualquier otra área sin
// pasar por las zonas de arriba.
const ROOT_ENTRY_ZONES = AREAS.map((area) => {
  return {
    target: `./${area}`,
    from: "./index.ts",
    message: "Un área no importa la entrada única del paquete (`src/index.ts`).",
  }
})

const AREA_BOUNDARIES = {
  basePath: fileURLToPath(new URL("./packages/shared/src", import.meta.url)),
  zones: [
    ...FORBIDDEN_DIRECTIONS.map((zone) => {
      return {
        ...zone,
        message: `Esta dirección entre áreas no está permitida (áreas: ${AREAS.join(", ")}).`,
      }
    }),
    ...ROOT_ENTRY_ZONES,
    ...BARREL_ONLY_DIRECTIONS.map((zone) => {
      return {
        ...zone,
        except: BARREL,
        message: "Un área se importa solo por su barrel (`index.ts`).",
      }
    }),
  ],
}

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
      "import/no-restricted-paths": ["error", AREA_BOUNDARIES],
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
