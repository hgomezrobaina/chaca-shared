import { TranslationConfig } from "../../i18n/languages"
import { DocBlock } from "./doc-block"
import { HeadingLevel } from "./heading-level"

interface HeadingProps {
  level: HeadingLevel
  id: string
  title: TranslationConfig
  code?: boolean
}

export class Heading extends DocBlock {
  readonly level: HeadingLevel
  readonly id: string
  readonly title: TranslationConfig
  readonly code: boolean

  constructor({ level, id, title, code = false }: HeadingProps) {
    super()
    this.level = level
    this.id = id
    this.title = title
    this.code = code
  }

  headings(): Heading[] {
    return [this]
  }
}
