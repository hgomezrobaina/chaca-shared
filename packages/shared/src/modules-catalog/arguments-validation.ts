import { ModuleArguments } from "./module-arguments"
import { InvalidModuleArgumentError } from "./errors/invalid-module-argument-error"

export type ArgumentsValidation =
  | { errors: null; arguments: ModuleArguments }
  | { errors: InvalidModuleArgumentError[]; arguments: null }
