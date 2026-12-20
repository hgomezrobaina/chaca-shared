import { DocBlock } from "./doc-block"
import { ContentCard } from "./content-card"
import { Heading } from "./heading"

interface CardGridProps {
  /** Para localizarla desde una prueba o un enlace, cuando hay más de una rejilla en la página. */
  id: string
  cards: ContentCard[]
}

export class CardGrid extends DocBlock {
  readonly id: string
  readonly cards: ContentCard[]

  constructor({ id, cards }: CardGridProps) {
    super()
    this.id = id
    this.cards = cards
  }

  headings(): Heading[] {
    return []
  }
}
