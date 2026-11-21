import { DocBlock } from "./blocks/doc-block"
import { Heading } from "./blocks/heading"

export class DocContent {
  readonly blocks: DocBlock[]

  constructor(blocks: DocBlock[]) {
    this.blocks = blocks
  }

  headings(): Heading[] {
    return this.blocks.flatMap((block) => {
      return block.headings()
    })
  }
}
