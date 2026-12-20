import { DocContent, Heading, Languages, LinkTarget, TranslationConfig } from "../../content-model"
import { LegalContext } from "./legal-context"

export interface InformationPageProps {
  id: string
  /** La ruta de la página en la web, con la barra inicial. */
  redirect: string
  eyebrow: TranslationConfig
  title: TranslationConfig
  description: TranslationConfig
}

export abstract class InformationPage implements LinkTarget {
  readonly id: string
  readonly redirect: string
  readonly eyebrow: TranslationConfig
  readonly title: TranslationConfig
  readonly description: TranslationConfig

  constructor({ id, redirect, eyebrow, title, description }: InformationPageProps) {
    this.id = id
    this.redirect = redirect
    this.eyebrow = eyebrow
    this.title = title
    this.description = description
  }

  titleSeo(language: Languages): string {
    return `${this.title[language]} | Chaca`
  }

  headings(context: LegalContext): Heading[] {
    return this.content(context).headings()
  }

  /** Se construye al pedirlo, no al crear la página: así dos páginas pueden enlazarse entre sí. */
  abstract content(context: LegalContext): DocContent
}
