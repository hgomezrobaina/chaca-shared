import { TranslationConfig } from "../../i18n/languages"
import { DocBlock } from "./doc-block"
import { Heading } from "./heading"

interface DangerProps {
  title: TranslationConfig
  blocks: DocBlock[]
  id?: string
}

export class Danger extends DocBlock {
  readonly title: TranslationConfig
  readonly blocks: DocBlock[]
  readonly id: string | null

  constructor({ title, blocks, id }: DangerProps) {
    super()
    this.title = title
    this.blocks = blocks
    this.id = id ?? null
  }

  headings(): Heading[] {
    return this.blocks.flatMap((block) => {
      return block.headings()
    })
  }
}
