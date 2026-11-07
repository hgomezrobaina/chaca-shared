import { TranslationConfig } from "../../i18n/languages"
import { DocBlock } from "./doc-block"
import { Heading } from "./heading"

interface WarningProps {
  title: TranslationConfig
  blocks: DocBlock[]
}

export class Warning extends DocBlock {
  readonly title: TranslationConfig
  readonly blocks: DocBlock[]

  constructor({ title, blocks }: WarningProps) {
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
