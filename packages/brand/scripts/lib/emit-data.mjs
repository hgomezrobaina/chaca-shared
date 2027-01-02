import { mkdirSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { format, resolveConfig } from "prettier"

const HEADER =
  "// Generado por scripts/generate.mjs desde el repo chaca-brand. No editar a mano:\n" +
  "// corre `npm run generate --workspace=packages/brand`.\n"

/** El nombre de cada constante exportada y la clave de `data` de donde sale. */
const EXPORTS = [
  ["BRAND_DATA", "brand"],
  ["PALETTE", "palette"],
  ["ROLES", "roles"],
  ["CODE_THEME", "codeTheme"],
  ["SERIES_COLORS", "seriesColors"],
  ["EMAIL_THEME", "emailTheme"],
  ["LOGO_PATHS", "logoPaths"],
  ["TYPOGRAPHY", "typography"],
  ["RADII", "radii"],
  ["ELEVATION", "elevation"],
  ["CHAMFER", "chamfer"],
  ["MOTION", "motion"],
  ["CONTRAST_PAIRS", "contrastPairs"],
]

/** La configuración de prettier se busca desde el paquete, no desde la carpeta de salida. */
const CONFIG_FROM = fileURLToPath(import.meta.url)

export async function formatFile({ filepath, text }) {
  const options = (await resolveConfig(CONFIG_FROM)) ?? {}

  return format(text, { ...options, filepath })
}

export async function emitData({ data, outDir }) {
  const body = EXPORTS.map(
    ([name, key]) => `export const ${name} = ${JSON.stringify(data[key])} as const\n`,
  ).join("\n")
  const filepath = join(outDir, "src", "generated", "brand-data.ts")

  mkdirSync(dirname(filepath), { recursive: true })
  writeFileSync(filepath, await formatFile({ filepath, text: `${HEADER}\n${body}` }))
}
