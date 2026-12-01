/**
 * Regenera en una carpeta temporal y compara con lo commiteado en `src/generated/`, `css/` y
 * `assets/`. Sale con 1 si algo se desvió: hay que correr `npm run generate` y commitear.
 *
 * Solo corre en local: la CI no tiene `chaca-brand` al lado.
 */
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join, relative, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { generate } from "./generate.mjs"

const packageDir = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const GENERATED_DIRS = ["src/generated", "css", "assets"]

function filesOf(dir) {
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(dir, join(entry.parentPath ?? entry.path, entry.name)))
}

function compare({ fresh, committed, dir }) {
  const freshFiles = new Set(filesOf(join(fresh, dir)))
  const committedFiles = new Set(filesOf(join(committed, dir)))
  const problems = []

  for (const file of freshFiles) {
    if (!committedFiles.has(file)) {
      problems.push(`falta en el repo: ${dir}/${file}`)
    } else if (
      !readFileSync(join(fresh, dir, file)).equals(readFileSync(join(committed, dir, file)))
    ) {
      problems.push(`distinto: ${dir}/${file}`)
    }
  }

  for (const file of committedFiles) {
    if (!freshFiles.has(file)) {
      problems.push(`sobra en el repo: ${dir}/${file}`)
    }
  }

  return problems
}

const fresh = mkdtempSync(join(tmpdir(), "chacajs-brand-"))

try {
  await generate({ outDir: fresh })

  const problems = GENERATED_DIRS.flatMap((dir) => compare({ fresh, committed: packageDir, dir }))

  if (problems.length > 0) {
    console.error(
      `Lo generado se desvió de chaca-brand:\n${problems.map((p) => `  - ${p}`).join("\n")}`,
    )
    console.error("\nCorre `npm run generate --workspace=packages/brand` y commitea el resultado.")
    process.exitCode = 1
  } else {
    console.log("Lo generado coincide con chaca-brand.")
  }
} finally {
  rmSync(fresh, { recursive: true, force: true })
}
