import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Geometric extends Module {
  constructor() {
    super({
      name: "Geometric",
      id: "geometric",
      method: "geometric",
      args: [
        new ModuleArgument({
          name: "probability",
          label: { en: "probability", es: "probabilidad" },
          description: {
            en: "Probability of success on each trial. Must be greater than 0 and at most 1",
            es: "Probabilidad de éxito de cada intento. Debe ser mayor que 0 y como máximo 1",
          },
          config: { type: ArgumentType.Number, min: 0, max: 1, exclusiveMin: true, default: "0.5" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.distribution.geometric({ probability: args.number("probability") })
  }
}
