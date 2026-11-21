import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class LogNormal extends Module {
  constructor() {
    super({
      name: "Log-Normal",
      id: "log_normal",
      method: "logNormal",
      args: [
        new ModuleArgument({
          name: "mean",
          label: { en: "mean", es: "media" },
          description: {
            en: "Mean of the normal distribution underlying the logarithm of the result",
            es: "Media de la distribución normal subyacente al logaritmo del resultado",
          },
          config: { type: ArgumentType.Number, default: "0" },
        }),
        new ModuleArgument({
          name: "standardDeviation",
          label: { en: "standardDeviation", es: "desviación estándar" },
          description: {
            en: "Standard deviation of the normal distribution underlying the logarithm of the result. Must be greater than 0",
            es: "Desviación estándar de la distribución normal subyacente al logaritmo del resultado. Debe ser mayor que 0",
          },
          config: { type: ArgumentType.Number, min: 0, exclusiveMin: true, default: "1" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.distribution.logNormal({
      mean: args.number("mean"),
      standardDeviation: args.number("standardDeviation"),
    })
  }
}
