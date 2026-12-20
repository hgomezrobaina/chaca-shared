import { describe, expect, it } from "vitest"
import { CardGrid } from "../../content/blocks/card-grid"
import { ContentCard } from "../../content/blocks/content-card"
import { ContentIcon } from "../../content/blocks/content-icon"
import { ContentWalker } from "../../testing/content-walker"

const CARD = new ContentCard({
  icon: ContentIcon.Lock,
  title: { en: "Private", es: "Privado" },
  description: { en: "Your data stays yours.", es: "Tus datos siguen siendo tuyos." },
})

describe("CardGrid", () => {
  it("keeps its id and cards, and contributes no headings", () => {
    const grid = new CardGrid({ id: "values", cards: [CARD] })

    expect(grid.id).toBe("values")
    expect(grid.cards).toEqual([CARD])
    expect(grid.headings()).toEqual([])
  })

  it("lets the content walker reach the title and description of every card", () => {
    const walker = new ContentWalker()

    walker.walkBlocks([new CardGrid({ id: "values", cards: [CARD, CARD] })])

    expect(walker.texts.map((text) => text.value.en)).toEqual([
      "Private",
      "Your data stays yours.",
      "Private",
      "Your data stays yours.",
    ])
  })
})
