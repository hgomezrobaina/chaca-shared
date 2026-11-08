import { describe, expect, it } from "vitest"
import { DOCS } from "../../constants/docs"
import { buildDocContext } from "../../testing/doc-builders"

describe("page headings", () => {
  it("never repeat an anchor id inside the same page", () => {
    for (const section of DOCS) {
      for (const page of section.pages) {
        const ids = page.headings(buildDocContext()).map((heading) => {
          return heading.id
        })

        expect(new Set(ids).size, `${page.url} repite un ancla`).toBe(ids.length)
      }
    }
  })

  it("gives every heading a title in both languages", () => {
    for (const section of DOCS) {
      for (const page of section.pages) {
        for (const heading of page.headings(buildDocContext())) {
          expect(heading.title.en.trim(), `${page.url}#${heading.id}`).not.toBe("")
          expect(heading.title.es.trim(), `${page.url}#${heading.id}`).not.toBe("")
        }
      }
    }
  })
})
