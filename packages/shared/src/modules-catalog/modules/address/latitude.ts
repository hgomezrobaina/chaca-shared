import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Latitude extends Module {
  constructor() {
    super({
      name: "Latitude",
      id: "latitude",
      method: "latitude",
      args: [
        new ModuleArgument({
          name: "min",
          label: { en: "min", es: "mín" },
          description: {
            en: "Lower bound of the value to generate",
            es: "Límite inferior del valor a generar",
          },
          config: { type: ArgumentType.Number, default: "-90" },
        }),
        new ModuleArgument({
          name: "max",
          label: { en: "max", es: "máx" },
          description: {
            en: "Upper bound of the value to generate",
            es: "Límite superior del valor a generar",
          },
          config: { type: ArgumentType.Number, default: "90" },
        }),
        new ModuleArgument({
          name: "precision",
          label: { en: "precision", es: "precisión" },
          description: {
            en: "Decimal precision of the value to generate",
            es: "Precisión decimal del valor a generar",
          },
          config: { type: ArgumentType.Number, default: "4" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.address.latitude({
      min: args.number("min"),
      max: args.number("max"),
      precision: args.number("precision"),
    })
  }
}
