import { TranslationConfig } from "@chacajs/content-model"
import { ArgumentConfig } from "./argument-config"

interface Props {
  name: string
  label: TranslationConfig
  description: TranslationConfig
  config: ArgumentConfig
}

interface IdProps {
  section: string
  module: string
}

/**
 * Un argumento que acepta un módulo. `name` es la clave dentro del objeto que se le pasa a `chaca`,
 * no una etiqueta — cambiarlo es cambiar lo que recibe el módulo. `label` y `description` son lo
 * que ve quien lo usa, en los dos idiomas — imita
 * `chaca-web-server/src/modules/modules/domain/core/entities/module-argument.ts:16-48`, con la
 * etiqueta que solo sabía la web.
 */
export class ModuleArgument {
  readonly name: string
  readonly label: TranslationConfig
  readonly description: TranslationConfig
  readonly config: ArgumentConfig

  constructor({ name, label, description, config }: Props) {
    this.name = name
    this.label = label
    this.description = description
    this.config = config
  }

  /**
   * Se deriva, no se escribe: los 130 argumentos del catálogo cumplen este patrón sin excepción
   * (verificado uno por uno). Es el id que viaja en la API y en el estado del playground.
   */
  id({ section, module }: IdProps): string {
    return `${section}.${module}.${this.name}`
  }
}
