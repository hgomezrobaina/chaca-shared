import { TranslationConfig } from "../../i18n/languages"
import { CodeLanguage } from "./code-language"
import { DocBlock } from "./doc-block"
import { Heading } from "./heading"

interface CodeExampleProps {
  code: string
  language: CodeLanguage
  title: TranslationConfig
}

export class CodeExample extends DocBlock {
  readonly code: string
  readonly language: CodeLanguage
  readonly title: TranslationConfig

  constructor({ code, language, title }: CodeExampleProps) {
    super()
    this.code = code
    this.language = language
    this.title = title
  }

  headings(): Heading[] {
    return []
  }
}
