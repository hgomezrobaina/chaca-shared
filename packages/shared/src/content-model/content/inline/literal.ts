import { InlineNode } from "./inline-node"

/** Texto que se muestra igual en todos los idiomas; sirve dentro de un `Localized`. */
export class Literal extends InlineNode {
  readonly value: string

  constructor(value: string) {
    super()
    this.value = value
  }
}
