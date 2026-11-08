import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Unit extends Module {
  constructor() {
    super({
      name: "Unit",
      id: "unit",
      method: "unit",
      args: [
        new ModuleArgument({
          name: "type",
          label: { en: "type", es: "tipo" },
          description: {
            en: "Format of the unit of measurement",
            es: "Formato de la unidad de medida",
          },
          config: { type: ArgumentType.Select, values: ["symbol", "name"] },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.science.unit({ type: args.select("type") as "symbol" | "name" | undefined })
  }
}
