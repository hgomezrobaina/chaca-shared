import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Normal extends Module {
  constructor() {
    super({
      name: "Normal",
      id: "normal",
      method: "normal",
      args: [
        new ModuleArgument({
          name: "mean",
          label: { en: "mean", es: "media" },
          description: { en: "Mean of the distribution", es: "Media de la distribución" },
          config: { type: ArgumentType.Number, default: "0" },
        }),
        new ModuleArgument({
          name: "standardDeviation",
          label: { en: "standardDeviation", es: "desviación estándar" },
          description: {
            en: "Standard deviation of the distribution. Must be greater than 0",
            es: "Desviación estándar de la distribución. Debe ser mayor que 0",
          },
          config: { type: ArgumentType.Number, min: 0, exclusiveMin: true, default: "1" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.distribution.normal({
      mean: args.number("mean"),
      standardDeviation: args.number("standardDeviation"),
    })
  }
}
