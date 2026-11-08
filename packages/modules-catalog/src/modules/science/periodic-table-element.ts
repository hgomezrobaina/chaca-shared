import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class PeriodicTableElement extends Module {
  constructor() {
    super({
      name: "Periodic Table Element",
      id: "periodic_table_element",
      method: "periodicTableElement",
      args: [
        new ModuleArgument({
          name: "type",
          label: { en: "type", es: "tipo" },
          description: { en: "Format of the element", es: "Formato del elemento" },
          config: { type: ArgumentType.Select, values: ["symbol", "name"] },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.science.periodicTableElement({
      type: args.select("type") as "symbol" | "name" | undefined,
    })
  }
}
