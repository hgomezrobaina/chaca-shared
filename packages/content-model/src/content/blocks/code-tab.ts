import { TranslationConfig } from "../../i18n/languages"
import { CodeLanguage } from "./code-language"

interface CodeTabProps {
  code: string
  language: CodeLanguage
  title: TranslationConfig
}

export class CodeTab {
  readonly code: string
  readonly language: CodeLanguage
  readonly title: TranslationConfig

  constructor({ code, language, title }: CodeTabProps) {
    this.code = code
    this.language = language
    this.title = title
  }
}
