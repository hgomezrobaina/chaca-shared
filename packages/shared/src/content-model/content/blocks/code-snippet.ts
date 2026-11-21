import { CodeLanguage } from "./code-language"
import { DocBlock } from "./doc-block"
import { Heading } from "./heading"

interface CodeSnippetProps {
  code: string
  language: CodeLanguage
}

/** Código resaltado sin la cabecera con título ni el botón de copiar de `CodeExample`. */
export class CodeSnippet extends DocBlock {
  readonly code: string
  readonly language: CodeLanguage

  constructor({ code, language }: CodeSnippetProps) {
    super()
    this.code = code
    this.language = language
  }

  headings(): Heading[] {
    return []
  }
}
