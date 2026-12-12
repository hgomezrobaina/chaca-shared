import { DocBlock } from "./doc-block"
import { Heading } from "./heading"

interface InfoProps {
  blocks: DocBlock[]
  id?: string
}

export class Info extends DocBlock {
  readonly blocks: DocBlock[]
  readonly id: string | null

  constructor({ blocks, id }: InfoProps) {
    super()
    this.blocks = blocks
    this.id = id ?? null
  }

  headings(): Heading[] {
    return this.blocks.flatMap((block) => {
      return block.headings()
    })
  }
}
