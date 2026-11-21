import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Pareto extends Module {
  constructor() {
    super({
      name: "Pareto",
      id: "pareto",
      method: "pareto",
      args: [
        new ModuleArgument({
          name: "scale",
          label: { en: "scale", es: "escala" },
          description: {
            en: "Minimum possible value (xm) of the distribution. Must be greater than 0",
            es: "Valor mínimo posible (xm) de la distribución. Debe ser mayor que 0",
          },
          config: { type: ArgumentType.Number, min: 0, exclusiveMin: true, default: "1" },
        }),
        new ModuleArgument({
          name: "shape",
          label: { en: "shape", es: "forma" },
          description: {
            en: "Shape parameter (α) of the distribution. Must be greater than 0",
            es: "Parámetro de forma (α) de la distribución. Debe ser mayor que 0",
          },
          config: { type: ArgumentType.Number, min: 0, exclusiveMin: true, default: "1" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.distribution.pareto({ scale: args.number("scale"), shape: args.number("shape") })
  }
}
