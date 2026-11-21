import { DocBlock } from "./doc-block"
import { DocImage } from "./doc-image"
import { Heading } from "./heading"

interface FigureProps {
  image: DocImage
  full?: boolean
}

export class Figure extends DocBlock {
  readonly image: DocImage
  readonly full: boolean

  constructor({ image, full = false }: FigureProps) {
    super()
    this.image = image
    this.full = full
  }

  headings(): Heading[] {
    return []
  }
}
