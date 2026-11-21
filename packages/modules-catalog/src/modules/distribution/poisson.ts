import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Poisson extends Module {
  constructor() {
    super({
      name: "Poisson",
      id: "poisson",
      method: "poisson",
      args: [
        new ModuleArgument({
          name: "lambda",
          label: { en: "lambda", es: "lambda" },
          description: {
            en: "Average number of events (λ). Must be greater than 0",
            es: "Número promedio de eventos (λ). Debe ser mayor que 0",
          },
          config: { type: ArgumentType.Number, min: 0, exclusiveMin: true, default: "1" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.distribution.poisson({ lambda: args.number("lambda") })
  }
}
