import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Number extends Module {
  constructor() {
    super({
      name: "Number",
      id: "number",
      method: "number",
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
        new ModuleArgument({
          name: "precision",
          label: { en: "precision", es: "precisión" },
          description: {
            en: "Number of values found after the decimal point. For example, setting 4 as the precision would generate a value shaped like X.XXXX",
            es: "Cantidad de valores que se encontrarán después del punto flotante. Por ejemplo: definir 4 como precisión generaría un valor de forma X.XXXX",
          },
          config: { type: ArgumentType.Number },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.datatype.number({
      min: args.number("min"),
      max: args.number("max"),
      precision: args.number("precision"),
    })
  }
}
