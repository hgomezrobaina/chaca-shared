import { InlineNode } from "../inline/inline-node"

export class TableCell {
  readonly nodes: InlineNode[]

  constructor(nodes: InlineNode[]) {
    this.nodes = nodes
  }
}
