import { describe, expect, it } from "vitest"
import { DOCS } from "../../constants/docs"
import { BuildDocSearchIndex } from "../../use-cases/build-doc-search-index"
import { buildDocContext, buildHeading, buildPage, buildSection } from "../../testing/doc-builders"

describe("BuildDocSearchIndex", () => {
  it("emits an entry for a page with no headings", () => {
    const section = buildSection({ url: "guides", pages: [buildPage("intro")] })
    const useCase = new BuildDocSearchIndex()

    expect(
      useCase.execute({ sections: [section], context: buildDocContext(), language: "en" }),
    ).toEqual([
      { title: "Page intro", location: "Section guides > Page intro", url: "/docs/guides/intro" },
    ])
  })

  it("emits an entry per heading, located under its page and linked by anchor", () => {
    const page = buildPage("person", [buildHeading("first_name"), buildHeading("last_name")])
    const section = buildSection({ url: "modules", pages: [page] })
    const useCase = new BuildDocSearchIndex()

    const items = useCase.execute({
      sections: [section],
      context: buildDocContext(),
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
    const section = buildSection({
      url: "modules",
      pages: [buildPage("person", [buildHeading("first_name")])],
    })
    const useCase = new BuildDocSearchIndex()

    const items = useCase.execute({
      sections: [section],
      context: buildDocContext(),
      language: "es",
    })

    expect(items[0].location).toBe("Sección modules > Página person")
    expect(items[1].title).toBe("Título first_name")
  })

  it("indexes every real page of the documentation", () => {
    const useCase = new BuildDocSearchIndex()

    const items = useCase.execute({ sections: DOCS, context: buildDocContext(), language: "en" })
    const pageUrls = items.filter((item) => {
      return !item.url.includes("#")
    })

    expect(pageUrls).toHaveLength(53)
  })
})
