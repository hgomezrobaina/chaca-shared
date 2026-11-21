import { ArgumentConfig } from "./argument-config"
import { ArgumentType } from "./argument-type"
import { Module } from "./module"
import { ModuleArgumentValues } from "./module-argument-value"
import { ModuleArguments } from "./module-arguments"
import { ArgumentsValidation } from "./arguments-validation"
import { InvalidModuleArgumentError } from "./errors/invalid-module-argument-error"

interface Props {
  module: Module
  values?: ModuleArgumentValues
}

/**
 * Valida los argumentos `TEXT`, `DATE`, `BOOLEAN` y `SELECT` de un módulo contra lo que declara su
 * catálogo. Excluye a propósito `NUMBER`: ese tipo y su rango los valida `ModuleArgumentValidator`,
 * en `chaca-web-server`, para no arbitrar con él sobre el mismo argumento con dos códigos
 * distintos (P-20 de pendientes.md).
 *
 * Un argumento ausente no se valida: el método de `chaca` aplica su propio valor por defecto. Lo
 * mismo vale si la bolsa entera de argumentos no llega — un borde HTTP real puede omitirla.
 */
export class ModuleArgumentsValidator {
  execute({ module, values = {} }: Props): ArgumentsValidation {
    const errors: InvalidModuleArgumentError[] = []

    for (const argument of module.args) {
      const value = values[argument.name]

      if (value === undefined) {
        continue
      }

      if (!this.matches(argument.config, value)) {
        errors.push(
          new InvalidModuleArgumentError({
            argument: argument.name,
            expected: argument.config.type,
          }),
        )
      }
    }

    if (errors.length > 0) {
      return { errors: errors, arguments: null }
    }

    return { errors: null, arguments: new ModuleArguments({ values: values }) }
  }

  private matches(config: ArgumentConfig, value: unknown): boolean {
    if (config.type === ArgumentType.Number) {
      return true
    }

    if (config.type === ArgumentType.Text) {
      return typeof value === "string"
    }

    if (config.type === ArgumentType.Boolean) {
      return typeof value === "boolean"
    }

    if (config.type === ArgumentType.Date) {
      if (value instanceof Date) {
        return !isNaN(value.getTime())
      }

      return typeof value === "string" && !isNaN(new Date(value).getTime())
    }

    return typeof value === "string" && config.values.includes(value)
  }
}
