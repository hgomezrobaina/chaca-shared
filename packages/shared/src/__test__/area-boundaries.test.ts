import { describe, expect, it } from "vitest"
import { resolve } from "path"
import { ESLint } from "eslint"

/**
 * Las ocho áreas de `packages/shared/src` y la dirección de sus dependencias. Antes la garantizaban los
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
  InformationContent = "information-content",
  Community = "community",
  Notifications = "notifications",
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
  [Area.InformationContent]: "core/information-page",
  [Area.Community]: "reserved-handles",
  [Area.Notifications]: "constants/notification-type",
}

const FORBIDDEN: Direction[] = [
  { from: Area.ContentModel, to: Area.ParamDefinitions },
  { from: Area.ContentModel, to: Area.ModulesCatalog },
  { from: Area.ContentModel, to: Area.DocsContent },
  { from: Area.ContentModel, to: Area.BlogContent },
  { from: Area.ContentModel, to: Area.InformationContent },
  { from: Area.ParamDefinitions, to: Area.ModulesCatalog },
  { from: Area.ParamDefinitions, to: Area.DocsContent },
  { from: Area.ParamDefinitions, to: Area.BlogContent },
  { from: Area.ParamDefinitions, to: Area.InformationContent },
  { from: Area.ModulesCatalog, to: Area.ParamDefinitions },
  { from: Area.ModulesCatalog, to: Area.DocsContent },
  { from: Area.ModulesCatalog, to: Area.BlogContent },
  { from: Area.ModulesCatalog, to: Area.InformationContent },
  { from: Area.DocsContent, to: Area.BlogContent },
  { from: Area.DocsContent, to: Area.InformationContent },
  { from: Area.BlogContent, to: Area.ModulesCatalog },
  { from: Area.BlogContent, to: Area.InformationContent },
  { from: Area.InformationContent, to: Area.ParamDefinitions },
  { from: Area.InformationContent, to: Area.ModulesCatalog },
  { from: Area.InformationContent, to: Area.DocsContent },
  { from: Area.InformationContent, to: Area.BlogContent },
  { from: Area.ContentModel, to: Area.Community },
  { from: Area.ParamDefinitions, to: Area.Community },
  { from: Area.ModulesCatalog, to: Area.Community },
  { from: Area.DocsContent, to: Area.Community },
  { from: Area.BlogContent, to: Area.Community },
  { from: Area.InformationContent, to: Area.Community },
  { from: Area.Community, to: Area.ContentModel },
  { from: Area.Community, to: Area.ParamDefinitions },
  { from: Area.Community, to: Area.ModulesCatalog },
  { from: Area.Community, to: Area.DocsContent },
  { from: Area.Community, to: Area.BlogContent },
  { from: Area.Community, to: Area.InformationContent },
  { from: Area.ContentModel, to: Area.Notifications },
  { from: Area.ParamDefinitions, to: Area.Notifications },
  { from: Area.ModulesCatalog, to: Area.Notifications },
  { from: Area.DocsContent, to: Area.Notifications },
  { from: Area.BlogContent, to: Area.Notifications },
  { from: Area.InformationContent, to: Area.Notifications },
  { from: Area.Community, to: Area.Notifications },
  { from: Area.Notifications, to: Area.ParamDefinitions },
  { from: Area.Notifications, to: Area.ModulesCatalog },
  { from: Area.Notifications, to: Area.DocsContent },
  { from: Area.Notifications, to: Area.BlogContent },
  { from: Area.Notifications, to: Area.InformationContent },
  { from: Area.Notifications, to: Area.Community },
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
  { from: Area.InformationContent, to: Area.ContentModel },
  { from: Area.Notifications, to: Area.ContentModel },
]

const eslint = new ESLint({ cwd: REPO_ROOT })

interface BoundaryErrorsProps {
  direction: Direction
  specifier: string
}

async function boundaryErrors({ direction, specifier }: BoundaryErrorsProps): Promise<string[]> {
  const filePath = resolve(SRC, direction.from, "boundary-probe.ts")
  const [result] = await eslint.lintText(`import "${specifier}"\n`, { filePath })

  return result.messages
    .filter((message) => {
      return message.ruleId === RULE
    })
    .map((message) => {
      return message.message
    })
}

describe("the direction between the areas of @chacajs/shared", () => {
  describe("an area that must not depend on another", () => {
    for (const direction of FORBIDDEN) {
      it(`${direction.from} cannot import ${direction.to}`, async () => {
        const errors = await boundaryErrors({ direction, specifier: `../${direction.to}` })

        expect(errors).toHaveLength(1)
      })
    }
  })

  describe("the single entry point of the package", () => {
    for (const area of Object.values(Area)) {
      for (const specifier of ["../index", ".."]) {
        it(`${area} cannot import it as "${specifier}"`, async () => {
          const direction = { from: area, to: area }
          const errors = await boundaryErrors({ direction, specifier })

          expect(errors).toHaveLength(1)
        })
      }
    }
  })

  describe("an area that depends on another", () => {
    for (const direction of ALLOWED) {
      it(`${direction.from} can import the barrel of ${direction.to}`, async () => {
        const errors = await boundaryErrors({ direction, specifier: `../${direction.to}` })

        expect(errors).toEqual([])
      })

      it(`${direction.from} cannot import a file inside ${direction.to}`, async () => {
        const inner = `../${direction.to}/${INNER_FILE[direction.to]}`
        const errors = await boundaryErrors({ direction, specifier: inner })

        expect(errors).toHaveLength(1)
      })
    }
  })
})
