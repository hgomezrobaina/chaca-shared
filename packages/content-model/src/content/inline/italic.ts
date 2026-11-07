import { InlineNode } from "./inline-node"

export class Italic extends InlineNode {
  readonly nodes: InlineNode[]

  constructor(nodes: InlineNode[]) {
    super()
    this.nodes = nodes
  }
}
