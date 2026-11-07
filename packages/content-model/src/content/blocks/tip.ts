import { TranslationConfig } from "../../i18n/languages"
import { DocBlock } from "./doc-block"
import { Heading } from "./heading"

interface TipProps {
  title: TranslationConfig
  blocks: DocBlock[]
}

export class Tip extends DocBlock {
  readonly title: TranslationConfig
  readonly blocks: DocBlock[]

  constructor({ title, blocks }: TipProps) {
    super()
    this.title = title
    this.blocks = blocks
  }

  headings(): Heading[] {
    return this.blocks.flatMap((block) => {
      return block.headings()
    })
  }
}
