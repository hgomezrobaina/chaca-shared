import { ContentError, TranslationConfig } from "@chacajs/content-model"
import { ArgumentType } from "../argument-type"

interface Props {
  argument: string
  expected: ArgumentType
}

/**
 * Un argumento `TEXT`/`DATE`/`BOOLEAN`/`SELECT` llega con un valor de otro tipo. Los `NUMBER` no
 * pasan por aquí: ese tipo y su rango los valida `ModuleArgumentValidator`, en
 * `chaca-web-server`, sin tocar (P-20 de pendientes.md).
 */
export class InvalidModuleArgumentError extends ContentError {
  private readonly argument: string
  private readonly expected: ArgumentType

  constructor({ argument, expected }: Props) {
    super()
    this.argument = argument
    this.expected = expected
  }

  id(): string {
    return "invalid-module-argument"
  }

  msg(): TranslationConfig {
    return {
      en: `The argument '${this.argument}' must be of type ${this.expected}`,
      es: `El argumento '${this.argument}' debe ser de tipo ${this.expected}`,
    }
  }
}
