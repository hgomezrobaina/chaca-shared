import { describe, expect, it } from "vitest"
import { BulletList } from "../../content/blocks/bullet-list"
import { Information } from "../../content/blocks/information"
import { InformationType } from "../../content/blocks/information-type"
import { Heading } from "../../content/blocks/heading"
import { HeadingLevel } from "../../content/blocks/heading-level"
import { ListEntry } from "../../content/blocks/list-entry"
import { NumberedList } from "../../content/blocks/numbered-list"
import { Paragraph } from "../../content/blocks/paragraph"
import { DocContent } from "../../content/doc-content"
import { Text } from "../../content/inline/text"

function buildHeading(id: string, level = HeadingLevel.Two): Heading {
  return new Heading({ level: level, id: id, title: { en: id, es: id } })
}

function buildParagraph(): Paragraph {
  return new Paragraph([new Text({ en: "text", es: "texto" })])
}

describe("DocContent.headings", () => {
  it("returns no headings for a page without them", () => {
    const content = new DocContent([buildParagraph(), buildParagraph()])

    expect(content.headings()).toEqual([])
  })

  it("returns the headings in order of appearance, whatever their level", () => {
    const first = buildHeading("first")
    const second = buildHeading("second", HeadingLevel.Three)
    const third = buildHeading("third")
    const content = new DocContent([first, buildParagraph(), second, third])

    expect(content.headings()).toEqual([first, second, third])
  })

  it("finds the headings nested inside callouts", () => {
    const info = buildHeading("info")
    const tip = buildHeading("tip")
    const warning = buildHeading("warning")
    const danger = buildHeading("danger")

    const content = new DocContent([
      new Information({
        type: InformationType.Info,
        title: { en: "Info", es: "Información" },
        blocks: [info],
      }),
      new Information({
        type: InformationType.Tip,
        title: { en: "Tip", es: "Consejo" },
        blocks: [tip],
      }),
      new Information({
        type: InformationType.Warning,
        title: { en: "Warning", es: "Aviso" },
        blocks: [warning],
      }),
      new Information({
        type: InformationType.Danger,
        title: { en: "Danger", es: "Peligro" },
        blocks: [danger],
      }),
    ])

    expect(content.headings()).toEqual([info, tip, warning, danger])
  })

  it("finds the headings nested inside list entries", () => {
    const bullet = buildHeading("bullet")
    const numbered = buildHeading("numbered")

    const content = new DocContent([
      new BulletList([new ListEntry({ nodes: [], blocks: [bullet] })]),
      new NumberedList([
        new ListEntry({ nodes: [] }),
        new ListEntry({ nodes: [], blocks: [numbered] }),
      ]),
    ])

    expect(content.headings()).toEqual([bullet, numbered])
  })

  it("keeps the order when headings are nested at several depths", () => {
    const before = buildHeading("before")
    const nested = buildHeading("nested")
    const after = buildHeading("after")

    const content = new DocContent([
      before,
      new Information({
        type: InformationType.Info,
        title: { en: "Info", es: "Información" },
        blocks: [new BulletList([new ListEntry({ nodes: [], blocks: [nested] })])],
      }),
      after,
    ])

    expect(content.headings()).toEqual([before, nested, after])
  })
})
