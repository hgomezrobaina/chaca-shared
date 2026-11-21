// Superficie pública del área `modules-catalog`: el resto del paquete la importa siempre por este barrel, nunca por
// un archivo interno (lo vigila `import/no-restricted-paths`).

export { ArgumentType } from "./argument-type"
export type {
  ArgumentConfig,
  ArgumentSelectConfig,
  ArgumentNumberConfig,
  ArgumentTextConfig,
  ArgumentDateConfig,
  ArgumentBooleanConfig,
} from "./argument-config"
export { ModuleArgument } from "./module-argument"
export type { ModuleArgumentValue, ModuleArgumentValues } from "./module-argument-value"
export type { ModuleValue } from "./module-value"
export { ModuleArguments } from "./module-arguments"
export { Module } from "./module"
export { ModuleSection } from "./module-section"
export { MODULES } from "./modules"
export { ModulesSearcher } from "./modules-searcher"
export type { ModulesSearchResult } from "./modules-searcher"
export type { ArgumentsValidation } from "./arguments-validation"
export { ModuleArgumentsValidator } from "./module-arguments-validator"
export { ModulesSearchError } from "./errors/modules-search-error"
export { ModuleNotFoundError } from "./errors/module-not-found-error"
export { SectionNotFoundError } from "./errors/section-not-found-error"
export { InvalidModuleArgumentError } from "./errors/invalid-module-argument-error"
