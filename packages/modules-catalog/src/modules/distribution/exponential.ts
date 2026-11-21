import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Exponential extends Module {
  constructor() {
    super({
      name: "Exponential",
      id: "exponential",
      method: "exponential",
      args: [
        new ModuleArgument({
          name: "rate",
          label: { en: "rate", es: "tasa" },
          description: {
            en: "Rate parameter (λ) of the distribution. Must be greater than 0",
            es: "Parámetro de tasa (λ) de la distribución. Debe ser mayor que 0",
          },
          config: { type: ArgumentType.Number, min: 0, exclusiveMin: true, default: "1" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.distribution.exponential({ rate: args.number("rate") })
  }
}
