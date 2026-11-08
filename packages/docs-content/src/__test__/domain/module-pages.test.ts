import { describe, expect, it } from "vitest"
import { Heading, ParamsTable } from "@chacajs/content-model"
import { MODULES_SECTION } from "../../constants/docs"
import { ModulePage } from "../../core/pages/modules/module-page"
import { ApiPlayground } from "../../core/content/api-playground"
import { TryResult } from "../../core/content/try-result"
import { FAKE_DOC_CONTEXT } from "../../testing/doc-fixtures"

const MODULE_PAGES: ModulePage[] = []

for (const page of MODULES_SECTION.pages) {
  if (page instanceof ModulePage) {
    MODULE_PAGES.push(page)
  }
}

describe("module pages", () => {
  it("are the 17 sections of modules, besides the overview", () => {
    expect(MODULE_PAGES).toHaveLength(17)
    expect(MODULES_SECTION.pages).toHaveLength(18)
  })

  it("give every method a heading and a playground that calls its own route", () => {
    for (const page of MODULE_PAGES) {
      const blocks = page.content().blocks
      const headings = blocks.filter((block) => {
        return block instanceof Heading
      })
      const playgrounds = blocks.filter((block) => {
        return block instanceof ApiPlayground
      })

      expect(playgrounds, page.url).toHaveLength(headings.length)

      headings.forEach((heading, index) => {
        const playground = playgrounds[index]

        expect(playground instanceof ApiPlayground && playground.url, page.url).toBe(
          `api/v1/module/${page.apiId}/${heading.id}`,
        )
      })
    }
  })

  it("only enable the body of the playground when the method has params", () => {
    for (const page of MODULE_PAGES) {
      const blocks = page.content().blocks

      blocks.forEach((block, index) => {
        if (!(block instanceof Heading)) {
          return
        }

        const next = blocks[index + 1]
        const playground = blocks.slice(index + 1).find((b) => {
          return b instanceof ApiPlayground
        })

        expect(playground instanceof ApiPlayground && playground.bodyEnabled, page.url).toBe(
          next instanceof ParamsTable,
        )
      })
    }
  })

  it("show the image responses as images and every other module as json", () => {
    for (const page of MODULE_PAGES) {
      const playground = page.content().blocks.find((block) => {
        return block instanceof ApiPlayground
      })
      const expected = page.slug === "image" ? TryResult.Image : TryResult.Json

      expect(playground instanceof ApiPlayground && playground.result, page.url).toBe(expected)
    }
  })

  it("start the overview with the sections it lists", () => {
    const overview = MODULES_SECTION.pages[0]

    expect(overview.slug).toBe("overview")
    const ids = overview.headings(FAKE_DOC_CONTEXT).map((heading) => {
      return heading.id
    })

    expect(ids).toEqual(["usage", "api-id"])
  })
})
