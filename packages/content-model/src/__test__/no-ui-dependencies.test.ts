import { describe, expect, it } from "vitest"
import { readFileSync, readdirSync } from "fs"
import { resolve } from "path"

/** chaca-web, pero no este repo, conoce react, un router, tailwind o un editor de código (HU-2 c2). */
const FORBIDDEN = [
  "react",
  "react-dom",
  "react-router-dom",
  "tailwindcss",
  "@monaco-editor/react",
  "prism-react-renderer",
]

const PACKAGES_DIR = resolve(__dirname, "../../../")

function packageNames(): string[] {
  return readdirSync(PACKAGES_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
}

function dependencyNames(packageJsonPath: string): string[] {
  const content = JSON.parse(readFileSync(packageJsonPath, "utf8")) as {
    dependencies?: Record<string, string>
    devDependencies?: Record<string, string>
    peerDependencies?: Record<string, string>
  }

  return [
    ...Object.keys(content.dependencies ?? {}),
    ...Object.keys(content.devDependencies ?? {}),
    ...Object.keys(content.peerDependencies ?? {}),
  ]
}

describe("ningún paquete depende de un framework de UI", () => {
  for (const name of packageNames()) {
    it(`@chacajs/${name} no declara react, router, tailwind ni editor`, () => {
      const dependencies = dependencyNames(resolve(PACKAGES_DIR, name, "package.json"))
      const found = dependencies.filter((dependency) => FORBIDDEN.includes(dependency))

      expect(found).toEqual([])
    })
  }
})
