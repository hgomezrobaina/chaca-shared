import { MODULES } from "./modules"
import { Module } from "./module"
import { ModuleSection } from "./module-section"
import { ModuleNotFoundError } from "./errors/module-not-found-error"
import { SectionNotFoundError } from "./errors/section-not-found-error"
import { ModulesSearchError } from "./errors/modules-search-error"

export type ModulesSearchResult<T> =
  { errors: null; data: T } | { errors: ModulesSearchError[]; data: null }

interface FindModuleProps {
  section: string
  module: string
}

export class ModulesSearcher {
  findModule({ section, module }: FindModuleProps): ModulesSearchResult<Module> {
    const foundSection = this.findSection(section)

    if (foundSection.errors !== null) {
      return { errors: foundSection.errors, data: null }
    }

    const foundModule = foundSection.data.options.find((option) => option.equal(module))

    if (!foundModule) {
      return {
        errors: [new ModuleNotFoundError({ sectionId: section, moduleId: module })],
        data: null,
      }
    }

    return { errors: null, data: foundModule }
  }

  findSection(section: string): ModulesSearchResult<ModuleSection> {
    const foundSection = MODULES.find((option) => option.equal(section))

    if (!foundSection) {
      return { errors: [new SectionNotFoundError(section)], data: null }
    }

    return { errors: null, data: foundSection }
  }
}
