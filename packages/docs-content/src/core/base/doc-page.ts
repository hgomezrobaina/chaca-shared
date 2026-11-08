import { DocContent, Heading, Languages, TranslationConfig } from "@chacajs/content-model"
import { PageNotAttachedError } from "../../errors/page-not-attached-error"
import { DocContext } from "./doc-context"
import { DocSection } from "./doc-section"

interface DocPageProps {
  slug: string
  title: TranslationConfig
  description: TranslationConfig
}

export abstract class DocPage {
  readonly slug: string
  readonly title: TranslationConfig
  readonly description: TranslationConfig

  private owner: DocSection | null = null

  constructor({ slug, title, description }: DocPageProps) {
    this.slug = slug
    this.title = title
    this.description = description
  }

  attach(section: DocSection): void {
    this.owner = section
  }

  private get section(): DocSection {
    if (this.owner === null) {
      throw new PageNotAttachedError(this.slug)
    }

    return this.owner
  }

  get url(): string {
    return `${this.section.url}/${this.slug}`
  }

  get redirect(): string {
    return `/docs/${this.url}`
  }

  headings(context: DocContext): Heading[] {
    return this.content(context).headings()
  }

  location(language: Languages): string[] {
    return [this.section.title[language], this.title[language]]
  }

  get next(): DocPage | null {
    const pages = this.section.pages
    const index = pages.indexOf(this)

    if (index !== -1 && index < pages.length - 1) {
      return pages[index + 1]
    }

    return null
  }

  get back(): DocPage | null {
    const pages = this.section.pages
    const index = pages.indexOf(this)

    if (index > 0) {
      return pages[index - 1]
    }

    return null
  }

  /** Se construye al pedirlo, no al crear la página: así dos páginas pueden enlazarse entre sí. */
  abstract content(context: DocContext): DocContent
}
