import { TranslationConfig } from "../../../content-model"
import { DocPage } from "./doc-page"

interface DocSectionProps {
  url: string
  title: TranslationConfig
  pages: DocPage[]
}

export class DocSection {
  readonly url: string
  readonly title: TranslationConfig
  readonly pages: DocPage[]

  constructor({ url, title, pages }: DocSectionProps) {
    this.url = url
    this.title = title
    this.pages = pages

    this.pages.forEach((page) => {
      page.attach(this)
    })
  }
}
