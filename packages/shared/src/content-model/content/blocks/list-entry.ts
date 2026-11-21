import { InlineNode } from "../inline/inline-node"
import { DocBlock } from "./doc-block"
import { Heading } from "./heading"

interface ListEntryProps {
  nodes: InlineNode[]
  blocks?: DocBlock[]
}

export class ListEntry {
  readonly nodes: InlineNode[]
  readonly blocks: DocBlock[]

  constructor({ nodes, blocks = [] }: ListEntryProps) {
    this.nodes = nodes
    this.blocks = blocks
  }

  headings(): Heading[] {
    return this.blocks.flatMap((block) => {
      return block.headings()
    })
  }
}
