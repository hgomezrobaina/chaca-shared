import { TranslationConfig } from "../../i18n/languages"
import { InlineNode } from "./inline-node"

interface ExternalUrlProps {
  url: string
  text: TranslationConfig
}

export class ExternalUrl extends InlineNode {
  readonly url: string
  readonly text: TranslationConfig

  constructor({ url, text }: ExternalUrlProps) {
    super()
    this.url = url
    this.text = text
  }
}
