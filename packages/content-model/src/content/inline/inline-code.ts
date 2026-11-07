import { InlineNode } from "./inline-node"

export class InlineCode extends InlineNode {
  readonly value: string

  constructor(value: string) {
    super()
    this.value = value
  }
}
