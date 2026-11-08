import { describe, expect, it } from "vitest"
import { Heading, HeadingLevel } from "@chacajs/content-model"
import { DOCS } from "../../constants/docs"
import { DocSection } from "../../core/base/doc-section"
import { BuildDocSearchIndex } from "../../use-cases/build-doc-search-index"
import { FAKE_DOC_CONTEXT, StubPage } from "../../testing/doc-fixtures"

describe("BuildDocSearchIndex", () => {
  it("emits an entry for a page with no headings", () => {
    const section = new DocSection({
      url: "guides",
      title: { en: "Section guides", es: "Sección guides" },
      pages: [new StubPage("intro")],
    })
    const useCase = new BuildDocSearchIndex()

    expect(
      useCase.execute({ sections: [section], context: FAKE_DOC_CONTEXT, language: "en" }),
    ).toEqual([
      { title: "Page intro", location: "Section guides > Page intro", url: "/docs/guides/intro" },
    ])
  })

  it("emits an entry per heading, located under its page and linked by anchor", () => {
    const firstName = new Heading({
      level: HeadingLevel.Two,
      id: "first_name",
      title: { en: "Title first_name", es: "Título first_name" },
    })
    const lastName = new Heading({
      level: HeadingLevel.Two,
      id: "last_name",
      title: { en: "Title last_name", es: "Título last_name" },
    })
    const page = new StubPage("person", [firstName, lastName])
    const section = new DocSection({
      url: "modules",
      title: { en: "Section modules", es: "Sección modules" },
      pages: [page],
    })
    const useCase = new BuildDocSearchIndex()

    const items = useCase.execute({
      sections: [section],
      context: FAKE_DOC_CONTEXT,
      language: "en",
    })

    expect(items).toHaveLength(3)
    expect(items[1]).toEqual({
      title: "Title first_name",
      location: "Section modules > Page person > Title first_name",
      url: "/docs/modules/person#first_name",
    })
  })

  it("answers in the requested language", () => {
    const section = new DocSection({
      url: "modules",
      title: { en: "Section modules", es: "Sección modules" },
      pages: [
        new StubPage("person", [
          new Heading({
            level: HeadingLevel.Two,
            id: "first_name",
            title: { en: "Title first_name", es: "Título first_name" },
          }),
        ]),
      ],
    })
    const useCase = new BuildDocSearchIndex()

    const items = useCase.execute({
      sections: [section],
      context: FAKE_DOC_CONTEXT,
      language: "es",
    })

    expect(items[0].location).toBe("Sección modules > Página person")
    expect(items[1].title).toBe("Título first_name")
  })

  it("indexes every real page of the documentation", () => {
    const useCase = new BuildDocSearchIndex()

    const items = useCase.execute({ sections: DOCS, context: FAKE_DOC_CONTEXT, language: "en" })
    const pageUrls = items.filter((item) => {
      return !item.url.includes("#")
    })

    expect(pageUrls).toHaveLength(53)
  })
})
