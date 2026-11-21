import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Nanoid extends Module {
  constructor() {
    super({
      name: "Nanoid",
      id: "nanoid",
      method: "nanoid",
      args: [
        new ModuleArgument({
          name: "length",
          label: { en: "length", es: "longitud" },
          description: {
            en: "Length of the id to generate. Must be a non-negative integer",
            es: "Longitud del id a generar. Debe ser un entero no negativo",
          },
          config: { type: ArgumentType.Number, min: 0, integer: true, default: "20" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.id.nanoid({ length: args.number("length") })
  }
}
