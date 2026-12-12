import { describe, expect, it } from "vitest"
import { HeadingLevel } from "../../content/blocks/heading-level"
import { Heading } from "../../content/blocks/heading"
import { Information } from "../../content/blocks/information"
import { InformationType } from "../../content/blocks/information-type"

const TITLE = { en: "Title", es: "Título" }

describe("Information", () => {
  it.each([
    InformationType.Info,
    InformationType.Tip,
    InformationType.Warning,
    InformationType.Danger,
  ])("keeps its %s type, title and blocks", (type) => {
    const information = new Information({ type: type, title: TITLE, blocks: [] })

    expect(information.type).toBe(type)
    expect(information.title).toBe(TITLE)
    expect(information.blocks).toEqual([])
  })

  it("keeps the id it is given", () => {
    const information = new Information({
      type: InformationType.Warning,
      title: TITLE,
      blocks: [],
      id: "limit-warning",
    })

    expect(information.id).toBe("limit-warning")
  })

  it("has a null id when none is given", () => {
    const information = new Information({ type: InformationType.Tip, title: TITLE, blocks: [] })

    expect(information.id).toBeNull()
  })

  it("returns the headings of its blocks", () => {
    const heading = new Heading({ level: HeadingLevel.Two, id: "inside", title: TITLE })
    const information = new Information({
      type: InformationType.Info,
      title: TITLE,
      blocks: [heading],
    })

    expect(information.headings()).toEqual([heading])
  })
})
