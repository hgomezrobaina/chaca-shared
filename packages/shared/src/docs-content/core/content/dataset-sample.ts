import { CodeLanguage, DocBlock, Heading } from "../../../content-model"

interface DatasetSampleProps {
  format: string
  language: CodeLanguage
}

export class DatasetSample extends DocBlock {
  readonly format: string
  readonly language: CodeLanguage

  constructor({ format, language }: DatasetSampleProps) {
    super()
    this.format = format
    this.language = language
  }

  headings(): Heading[] {
    return []
  }
}
