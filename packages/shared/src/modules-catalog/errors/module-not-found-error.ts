import { TranslationConfig } from "@chacajs/content-model"
import { ModulesSearchError } from "./modules-search-error"

interface Props {
  sectionId: string
  moduleId: string
}

export class ModuleNotFoundError extends ModulesSearchError {
  private readonly sectionId: string
  private readonly moduleId: string

  constructor({ sectionId, moduleId }: Props) {
    super()
    this.sectionId = sectionId
    this.moduleId = moduleId
  }

  id(): string {
    return "module-not-found"
  }

  msg(): TranslationConfig {
    return {
      en: `No module was found with id '${this.moduleId}' in section '${this.sectionId}'`,
      es: `No se encontró ningún módulo con id '${this.moduleId}' en la sección '${this.sectionId}'`,
    }
  }
}
