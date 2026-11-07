import { TranslationConfig } from "../../i18n/languages"
import { InlineNode } from "./inline-node"

/**
 * Una frase cuya estructura cambia de un idioma a otro (por ejemplo, dos enlaces en distinto orden),
 * así que no se puede escribir fragmento a fragmento con `Text`. Cada idioma lleva su lista de nodos.
 */
export class Localized extends InlineNode {
  readonly nodes: TranslationConfig<InlineNode[]>

  constructor(nodes: TranslationConfig<InlineNode[]>) {
    super()
    this.nodes = nodes
  }
}
