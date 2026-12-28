import { Module } from "./module"

interface Props {
  name: string
  id: string
  method: string
  options: Module[]
  constants: string[]
}

/**
 * Una sección del catálogo, con sus módulos en el orden en que se presentan. `options`, no
 * `modules`: es el nombre que ya espera `ModulesLocalRepository`
 * (`chaca-web-server/src/modules/modules/infrastructure/local/repository/modules.repository.ts:12-14`),
 * y conservarlo evita tocar ese contrato. `constants` son las claves del `constants` del módulo de chaca,
 * que el editor de código de la web usa para validar `$modules.<módulo>.constants.<clave>`.
 */
export class ModuleSection {
  readonly name: string
  readonly id: string
  readonly method: string
  readonly options: Module[]
  readonly constants: string[]

  constructor({ name, id, method, options, constants }: Props) {
    this.name = name
    this.id = id
    this.method = method
    this.options = options
    this.constants = constants
  }

  equal(id: string): boolean {
    return this.id === id
  }
}
