import { TranslationConfig } from "../../i18n/languages"
import { InlineNode } from "./inline-node"

export class Text extends InlineNode {
  readonly value: TranslationConfig

  constructor(value: TranslationConfig) {
    super()
    this.value = value
  }
}
