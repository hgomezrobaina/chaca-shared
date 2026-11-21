import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Uniform extends Module {
  constructor() {
    super({
      name: "Uniform",
      id: "uniform",
      method: "uniform",
      args: [
        new ModuleArgument({
          name: "min",
          label: { en: "min", es: "mín" },
          description: {
            en: "Lower bound the value to generate can take",
            es: "Límite inferior que puede tomar el valor a generar",
          },
          config: { type: ArgumentType.Number, default: "0" },
        }),
        new ModuleArgument({
          name: "max",
          label: { en: "max", es: "máx" },
          description: {
            en: "Upper bound the value to generate can take",
            es: "Límite superior que puede tomar el valor a generar",
          },
          config: { type: ArgumentType.Number, default: "1" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.distribution.uniform({ min: args.number("min"), max: args.number("max") })
  }
}
