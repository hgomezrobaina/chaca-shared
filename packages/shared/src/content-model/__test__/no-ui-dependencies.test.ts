import { describe, expect, it } from "vitest"
import { readFileSync } from "fs"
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

const PACKAGE_JSON = resolve(__dirname, "../../../package.json")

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

describe("the package depends on no UI framework", () => {
  it("@chacajs/shared does not declare react, router, tailwind or an editor", () => {
    const dependencies = dependencyNames(PACKAGE_JSON)
    const found = dependencies.filter((dependency) => FORBIDDEN.includes(dependency))

    expect(found).toEqual([])
  })
})
