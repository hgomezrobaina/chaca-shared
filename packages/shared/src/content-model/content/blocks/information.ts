import { TranslationConfig } from "../../i18n/languages"
import { DocBlock } from "./doc-block"
import { Heading } from "./heading"
import { InformationType } from "./information-type"

interface InformationProps {
  type: InformationType
  title: TranslationConfig
  blocks: DocBlock[]
  id?: string
}

export class Information extends DocBlock {
  readonly type: InformationType
  readonly title: TranslationConfig
  readonly blocks: DocBlock[]
  readonly id: string | null

  constructor({ type, title, blocks, id }: InformationProps) {
    super()
    this.type = type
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
