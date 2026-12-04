import { describe, expect, it } from "vitest"
import { DOCS } from "../../constants/docs"
import { EXPECTED_DOC_ROUTES, EXPECTED_SECTION_URLS } from "../doubles/expected-doc-routes"

describe("DOCS", () => {
  it("has the six sections in the order they are shown", () => {
    expect(
      DOCS.map((section) => {
        return section.url
      }),
    ).toEqual(EXPECTED_SECTION_URLS)
  })

  it("keeps the 54 public documentation URLs (the 53 that existed plus the seed page)", () => {
    const routes = DOCS.map((section) => {
      return section.pages.map((page) => {
        return page.redirect
      })
    })

    expect(routes).toEqual(EXPECTED_DOC_ROUTES)
    expect(routes.flat()).toHaveLength(54)
  })

  it("never repeats a URL", () => {
    const routes = DOCS.flatMap((section) => {
      return section.pages.map((page) => {
        return page.redirect
      })
    })

    expect(new Set(routes).size).toBe(routes.length)
  })

  it("gives every page a title and a description in both languages", () => {
    for (const section of DOCS) {
      for (const page of section.pages) {
        expect(page.title.en.trim(), page.url).not.toBe("")
        expect(page.title.es.trim(), page.url).not.toBe("")
        expect(page.description.en.trim(), page.url).not.toBe("")
        expect(page.description.es.trim(), page.url).not.toBe("")
      }
    }
  })
})
