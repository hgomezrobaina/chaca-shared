import { TranslationConfig } from "../../i18n/languages"
import { ContentIcon } from "./content-icon"

interface ContentCardProps {
  icon: ContentIcon
  title: TranslationConfig
  description: TranslationConfig
}

export class ContentCard {
  readonly icon: ContentIcon
  readonly title: TranslationConfig
  readonly description: TranslationConfig

  constructor({ icon, title, description }: ContentCardProps) {
    this.icon = icon
    this.title = title
    this.description = description
  }
}
