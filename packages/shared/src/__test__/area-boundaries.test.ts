import { describe, expect, it } from "vitest"
import { resolve } from "path"
import { ESLint } from "eslint"

/**
 * Las cinco áreas de `packages/shared/src` y la dirección de sus dependencias. Antes la garantizaban los
 * `package.json` de cinco paquetes; ahora la garantiza `import/no-restricted-paths` en
 * `eslint.config.mjs`. Este test le pasa a ESLint, con la config real del repo, un import de cada
 * tipo y comprueba que lo rechace o lo acepte: así la regla no puede apagarse en silencio.
 */
const RULE = "import/no-restricted-paths"
const SRC = resolve(__dirname, "..")
const REPO_ROOT = resolve(SRC, "../../..")

enum Area {
  ContentModel = "content-model",
  ParamDefinitions = "param-definitions",
  ModulesCatalog = "modules-catalog",
  DocsContent = "docs-content",
  BlogContent = "blog-content",
}

interface Direction {
  from: Area
  to: Area
}

// Un archivo real dentro de cada área, para probar el import "por dentro".
const INNER_FILE: Record<Area, string> = {
  [Area.ContentModel]: "content/blocks/bar-chart-group",
  [Area.ParamDefinitions]: "core/web-param",
  [Area.ModulesCatalog]: "module",
  [Area.DocsContent]: "constants/http-method",
  [Area.BlogContent]: "core/blog-post",
}

const FORBIDDEN: Direction[] = [
  { from: Area.ContentModel, to: Area.ParamDefinitions },
  { from: Area.ContentModel, to: Area.ModulesCatalog },
  { from: Area.ContentModel, to: Area.DocsContent },
  { from: Area.ContentModel, to: Area.BlogContent },
  { from: Area.ParamDefinitions, to: Area.ModulesCatalog },
  { from: Area.ParamDefinitions, to: Area.DocsContent },
  { from: Area.ParamDefinitions, to: Area.BlogContent },
  { from: Area.ModulesCatalog, to: Area.ParamDefinitions },
  { from: Area.ModulesCatalog, to: Area.DocsContent },
  { from: Area.ModulesCatalog, to: Area.BlogContent },
  { from: Area.DocsContent, to: Area.BlogContent },
  { from: Area.BlogContent, to: Area.ModulesCatalog },
]

const ALLOWED: Direction[] = [
  { from: Area.ParamDefinitions, to: Area.ContentModel },
  { from: Area.ModulesCatalog, to: Area.ContentModel },
  { from: Area.DocsContent, to: Area.ContentModel },
  { from: Area.DocsContent, to: Area.ParamDefinitions },
  { from: Area.DocsContent, to: Area.ModulesCatalog },
  { from: Area.BlogContent, to: Area.ContentModel },
  { from: Area.BlogContent, to: Area.DocsContent },
  { from: Area.BlogContent, to: Area.ParamDefinitions },
]

const eslint = new ESLint({ cwd: REPO_ROOT })

async function boundaryErrors(direction: Direction, specifier: string): Promise<string[]> {
  const filePath = resolve(SRC, direction.from, "boundary-probe.ts")
  const [result] = await eslint.lintText(`import "${specifier}"\n`, { filePath })

  return result.messages
    .filter((message) => message.ruleId === RULE)
    .map((message) => message.message)
}

describe("the direction between the areas of @chacajs/shared", () => {
  describe("an area that must not depend on another", () => {
    for (const direction of FORBIDDEN) {
      it(`${direction.from} cannot import ${direction.to}`, async () => {
        const errors = await boundaryErrors(direction, `../${direction.to}`)

        expect(errors).toHaveLength(1)
      })
    }
  })

  describe("an area that depends on another", () => {
    for (const direction of ALLOWED) {
      it(`${direction.from} can import the barrel of ${direction.to}`, async () => {
        const errors = await boundaryErrors(direction, `../${direction.to}`)

        expect(errors).toEqual([])
      })

      it(`${direction.from} cannot import a file inside ${direction.to}`, async () => {
        const inner = `../${direction.to}/${INNER_FILE[direction.to]}`
        const errors = await boundaryErrors(direction, inner)

        expect(errors).toHaveLength(1)
      })
    }
  })
})
