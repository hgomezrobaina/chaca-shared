import { ModuleArgument } from "./module-argument"
import { ModuleArguments } from "./module-arguments"
import { ModuleValue } from "./module-value"

interface Props {
  name: string
  id: string
  method: string | null
  args?: ModuleArgument[]
}

/**
 * Un módulo del catálogo: metadatos y generador juntos — imita
 * `chaca-web-server/src/modules/modules/domain/core/entities/module-section.entity.ts:9-25`, pero
 * sin la pareja `ModuleDefinition` → `build()` → `Module` del server: con una fuente única el paso
 * intermedio solo duplicaba cada campo.
 */
export abstract class Module {
  readonly name: string
  readonly id: string
  readonly method: string | null
  readonly args: ModuleArgument[]

  constructor({ name, id, method, args }: Props) {
    this.name = name
    this.id = id
    this.method = method
    this.args = args ?? []
  }

  equal(id: string): boolean {
    return this.id === id
  }

  abstract generate(args: ModuleArguments): ModuleValue
}
