import { TranslationConfig } from "@chacajs/content-model"
import { ModulesSearchError } from "./modules-search-error"

export class SectionNotFoundError extends ModulesSearchError {
  private readonly sectionId: string

  constructor(sectionId: string) {
    super()
    this.sectionId = sectionId
  }

  id(): string {
    return "section-not-found"
  }

  msg(): TranslationConfig {
    return {
      en: `No section was found with id '${this.sectionId}'`,
      es: `No se encontró ninguna sección con id '${this.sectionId}'`,
    }
  }
}
