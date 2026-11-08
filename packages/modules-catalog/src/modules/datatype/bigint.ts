import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Bigint extends Module {
  constructor() {
    super({
      name: "Bigint",
      id: "bigint",
      method: "bigint",
      args: [
        new ModuleArgument({
          name: "min",
          label: { en: "min", es: "mín" },
          description: {
            en: "Lower bound the value to generate can take",
            es: "Límite inferior que puede tomar el valor a generar",
          },
          config: { type: ArgumentType.Number },
        }),
        new ModuleArgument({
          name: "max",
          label: { en: "max", es: "máx" },
          description: {
            en: "Upper bound the value to generate can take",
            es: "Límite superior que puede tomar el valor a generar",
          },
          config: { type: ArgumentType.Number },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.datatype.bigint({ min: args.bigInt("min"), max: args.bigInt("max") })
  }
}
