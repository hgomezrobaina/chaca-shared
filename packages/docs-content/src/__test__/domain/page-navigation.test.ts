import { describe, expect, it } from "vitest"
import { DOCS } from "../../constants/docs"
import { DocSection } from "../../core/base/doc-section"
import { StubPage } from "../../testing/doc-fixtures"

describe("DocPage navigation", () => {
  it("links every page to the next and the previous one of its section", () => {
    for (const section of DOCS) {
      section.pages.forEach((page, index) => {
        expect(page.next, page.url).toBe(section.pages[index + 1] ?? null)
        expect(page.back, page.url).toBe(section.pages[index - 1] ?? null)
      })
    }
  })

  it("has no previous page on the first page and no next page on the last", () => {
    for (const section of DOCS) {
      expect(section.pages[0].back).toBeNull()
      expect(section.pages[section.pages.length - 1].next).toBeNull()
    }
  })

  it("never crosses into another section", () => {
    for (const section of DOCS) {
      const last = section.pages[section.pages.length - 1]

      expect(last.next).toBeNull()
    }
  })

  it("builds the url from the section and the slug", () => {
    const page = new StubPage("person")
    new DocSection({
      url: "modules",
      title: { en: "Section modules", es: "Sección modules" },
      pages: [page],
    })

    expect(page.url).toBe("modules/person")
    expect(page.redirect).toBe("/docs/modules/person")
  })

  it("locates a page by its section and its title in the requested language", () => {
    const page = new StubPage("person")
    new DocSection({
      url: "modules",
      title: { en: "Section modules", es: "Sección modules" },
      pages: [page],
    })

    expect(page.location("en")).toEqual(["Section modules", "Page person"])
    expect(page.location("es")).toEqual(["Sección modules", "Página person"])
  })

  it("fails loudly when a page is used before it belongs to a section", () => {
    const page = new StubPage("orphan")

    expect(() => page.url).toThrow('"orphan"')
  })
})
