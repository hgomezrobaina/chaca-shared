import { describe, expect, it } from "vitest"
import { DOCS } from "../../constants/docs"
import { buildDocContext } from "../../testing/doc-builders"
import { EXPECTED_DOC_ANCHORS } from "../doubles/expected-doc-anchors"

describe("doc urls and anchors", () => {
  it("keeps the url and the anchors of every page exactly as they were", () => {
    const context = buildDocContext()

    const found = DOCS.flatMap((section) => {
      return section.pages.map((page) => {
        return {
          section: section.url,
          slug: page.slug,
          redirect: page.redirect,
          anchors: page.headings(context).map((heading) => {
            return heading.id
          }),
        }
      })
    })

    expect(found).toEqual(EXPECTED_DOC_ANCHORS)
  })
})
