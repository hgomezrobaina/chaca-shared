/**
 * Genera lo que `@chacajs/brand` commitea, a partir del repo hermano `chaca-brand`:
 * `src/generated/`, `css/` y `assets/`.
 *
 * Uso:
 *   npm run generate --workspace=packages/brand
 *   node scripts/generate.mjs --out <carpeta>   (genera en otra carpeta; lo usa check-generated)
 */
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { BrandSource } from "./lib/brand-source.mjs"
import { buildData } from "./lib/build-data.mjs"
import { emitAssets } from "./lib/emit-assets.mjs"
import { emitCss } from "./lib/emit-css.mjs"
import { emitData, formatFile } from "./lib/emit-data.mjs"

const packageDir = resolve(dirname(fileURLToPath(import.meta.url)), "..")

export async function generate({ outDir = packageDir } = {}) {
  const source = new BrandSource({ dir: resolve(packageDir, "..", "..", "..", "chaca-brand") })
  const data = buildData({ source })

  await emitData({ data, outDir })
  await emitCss({ data, outDir, format: formatFile })
  emitAssets({ source, outDir })
}

const isMain = process.argv[1] === fileURLToPath(import.meta.url)

if (isMain) {
  const outFlag = process.argv.indexOf("--out")
  const outDir = outFlag === -1 ? packageDir : resolve(process.argv[outFlag + 1])

  await generate({ outDir })
  console.log(`Generado en ${outDir}`)
}
