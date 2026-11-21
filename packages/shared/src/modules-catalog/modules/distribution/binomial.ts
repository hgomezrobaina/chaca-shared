import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Binomial extends Module {
  constructor() {
    super({
      name: "Binomial",
      id: "binomial",
      method: "binomial",
      args: [
        new ModuleArgument({
          name: "trials",
          label: { en: "trials", es: "intentos" },
          description: {
            en: "Number of trials. Must be a non-negative integer",
            es: "Número de intentos. Debe ser un entero no negativo",
          },
          config: { type: ArgumentType.Number, min: 0, integer: true, default: "1" },
        }),
        new ModuleArgument({
          name: "probability",
          label: { en: "probability", es: "probabilidad" },
          description: {
            en: "Probability of success on each trial. Must be between 0 and 1",
            es: "Probabilidad de éxito de cada intento. Debe estar entre 0 y 1",
          },
          config: { type: ArgumentType.Number, min: 0, max: 1, default: "0.5" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.distribution.binomial({
      trials: args.number("trials"),
      probability: args.number("probability"),
    })
  }
}
