import { mkdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const HEADER =
  "/* Generado por scripts/generate.mjs desde el repo chaca-brand. No editar a mano:\n" +
  "   corre `npm run generate --workspace=packages/brand`. */\n"

/**
 * Los ejes variables de cada archivo (chaca-brand/assets/fonts/CREDITS.md). Un archivo nuevo en
 * `brand.json` sin su fila aquí rompe la generación.
 */
const FACES = [
  {
    family: "Bricolage Grotesque",
    file: "BricolageGrotesque",
    weight: "200 800",
    stretch: "75% 100%",
  },
  { family: "Hanken Grotesk", file: "HankenGrotesk", weight: "100 900" },
  { family: "Hanken Grotesk", file: "HankenGrotesk-Italic", weight: "100 900", style: "italic" },
  { family: "JetBrains Mono", file: "JetBrainsMono", weight: "100 800" },
]

/** Entradas de la paleta de `brand.json` que son roles (viven por tema, no en la paleta cruda). */
const INTERFACE_ROLE_IDS = new Set([
  "bg",
  "surface",
  "text",
  "text-muted",
  "link",
  "on-primary",
  "on-accent",
])

const FONT_VARIABLES = { display: "--font-display", body: "--font-body", mono: "--font-mono" }

/** Una longitud en píxeles; el cero va sin unidad. */
function px(value) {
  return value === 0 ? "0" : `${value}px`
}

function declarations({ values, prefix }) {
  return Object.entries(values)
    .map(([name, value]) => `  --${prefix}${name}: ${value};`)
    .join("\n")
}

function tokensCss({ data }) {
  const modeRoles = (mode) =>
    declarations({
      values: Object.fromEntries(
        Object.entries(data.roles).map(([name, pair]) => [name, pair[mode]]),
      ),
      prefix: "brand-",
    })

  return [
    HEADER,
    ":root {",
    "  color-scheme: light;",
    declarations({
      values: Object.fromEntries(
        Object.entries(data.palette).filter(([id]) => !INTERFACE_ROLE_IDS.has(id)),
      ),
      prefix: "brand-palette-",
    }),
    modeRoles("light"),
    declarations({
      values: Object.fromEntries(
        Object.entries(data.chamfer).map(([name, size]) => [name, px(size)]),
      ),
      prefix: "brand-chamfer-",
    }),
    "}",
    "",
    ":root.dark {",
    "  color-scheme: dark;",
    modeRoles("dark"),
    "}",
    "",
  ].join("\n")
}

function fontFaces({ typography }) {
  const known = new Set(typography.families.flatMap((family) => family.files))

  return FACES.map((face) => {
    const file = [...known].find((path) => path.endsWith(`/${face.file}.ttf`))

    if (!file) {
      throw new Error(`brand.json no declara la fuente ${face.file}.ttf`)
    }

    return [
      "@font-face {",
      `  font-family: "${face.family}";`,
      `  src: url("../assets/fonts/${face.file}.woff2") format("woff2");`,
      `  font-weight: ${face.weight};`,
      ...(face.stretch ? [`  font-stretch: ${face.stretch};`] : []),
      `  font-style: ${face.style ?? "normal"};`,
      "  font-display: swap;",
      "}",
    ].join("\n")
  }).join("\n\n")
}

/**
 * Las `@font-face` van aparte de `theme.css`: Tailwind inlina los `@import` sin reescribir
 * las rutas relativas de `url()`, y las fuentes dejarían de encontrarse. La app importa este
 * archivo desde JS (`import "@chacajs/brand/css/fonts.css"`), donde su bundler sí las resuelve.
 */
function fontsCss({ data }) {
  return [HEADER, fontFaces({ typography: data.typography }), ""].join("\n")
}

function fontStacks({ typography }) {
  return typography.families
    .map((family) => {
      const stack = [
        `"${family.family}"`,
        ...family.fallback.map((name) => (name.includes(" ") ? `"${name}"` : name)),
      ]

      return `  ${FONT_VARIABLES[family.id]}: ${stack.join(", ")};`
    })
    .join("\n")
}

/**
 * La esquina de inglete: el chaflán a 45° de la esquina superior izquierda, la del símbolo. Anula
 * el radio porque la marca no los mezcla en un mismo elemento. El recorte también corta las
 * sombras y los contornos exteriores, así que la utilidad mete el contorno de foco hacia dentro;
 * quien quiera otra distancia la cambia con `-outline-offset-*`.
 */
const CHAMFER_FOCUS_INSET_PX = 4

function chamferUtilities({ chamfer }) {
  return Object.keys(chamfer)
    .map((name) => {
      const size = `var(--brand-chamfer-${name})`

      return [
        `@utility chamfer-${name} {`,
        `  clip-path: polygon(${size} 0, 100% 0, 100% 100%, 0 100%, 0 ${size});`,
        "  border-radius: 0;",
        `  outline-offset: -${CHAMFER_FOCUS_INSET_PX}px;`,
        "}",
      ].join("\n")
    })
    .join("\n\n")
}

function themeCss({ data }) {
  const roleNames = Object.keys(data.roles)
  const colors = roleNames.map((name) => `  --color-${name}: var(--brand-${name});`).join("\n")
  const scale = Object.entries(data.typography.scale)
    .map(([name, px]) => `  --text-${name}: ${px / 16}rem;`)
    .join("\n")
  const radii = Object.entries(data.radii)
    .filter(([name]) => name !== "none")
    .map(([name, px]) => `  --radius-${name}: ${px}px;`)
    .join("\n")
  // El color sale del rol `hard`; `shadow-hard-plane` lo cambia sobre el plano.
  const shadows = Object.entries(data.elevation)
    .map(
      ([name, { x, y, blur, spread }]) =>
        `  --shadow-${name}: ${px(x)} ${px(y)} ${px(blur)} ${px(spread)} var(--brand-hard);`,
    )
    .join("\n")
  const { durations, easing } = data.motion
  const motion = [
    ...Object.entries(durations).map(([name, ms]) => `  --duration-${name}: ${ms}ms;`),
    ...Object.entries(easing).map(
      ([name, curve]) => `  --ease-${name}: cubic-bezier(${curve.join(", ")});`,
    ),
  ].join("\n")

  return [
    HEADER,
    '@import "./tokens.css";',
    "",
    "@custom-variant dark (&:where(.dark, .dark *));",
    "",
    "/* Solo roles: la paleta cruda (orchid, amber, night…) no se expone a Tailwind. */",
    "@theme inline {",
    colors,
    "",
    fontStacks({ typography: data.typography }),
    "",
    scale,
    "",
    radii,
    "",
    shadows,
    "",
    motion,
    "}",
    "",
    "@layer base {",
    "  html {",
    "    font-family: var(--font-body);",
    "  }",
    "",
    "  code,",
    "  kbd,",
    "  pre,",
    "  samp {",
    "    font-family: var(--font-mono);",
    "    font-variant-ligatures: none;",
    "  }",
    "}",
    "",
    chamferUtilities({ chamfer: data.chamfer }),
    "",
  ].join("\n")
}

export async function emitCss({ data, outDir, format }) {
  const dir = join(outDir, "css")

  mkdirSync(dir, { recursive: true })

  for (const [name, text] of [
    ["tokens.css", tokensCss({ data })],
    ["theme.css", themeCss({ data })],
    ["fonts.css", fontsCss({ data })],
  ]) {
    const filepath = join(dir, name)

    writeFileSync(filepath, await format({ filepath, text }))
  }
}
