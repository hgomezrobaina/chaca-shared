import { DocBlock } from "./doc-block"
import { Heading } from "./heading"

interface InfoProps {
  blocks: DocBlock[]
}

export class Info extends DocBlock {
  readonly blocks: DocBlock[]

  constructor({ blocks }: InfoProps) {
    super()
    this.blocks = blocks
  }

  headings(): Heading[] {
    return this.blocks.flatMap((block) => {
      return block.headings()
    })
  }
}
