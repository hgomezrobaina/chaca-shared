import { InlineNode } from "../inline/inline-node"
import { DocBlock } from "./doc-block"
import { Heading } from "./heading"

export class Quote extends DocBlock {
  readonly nodes: InlineNode[]

  constructor(nodes: InlineNode[]) {
    super()
    this.nodes = nodes
  }

  headings(): Heading[] {
    return []
  }
}
