import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Amount extends Module {
  constructor() {
    super({
      name: "Amount",
      id: "amount",
      method: "amount",
      args: [
        new ModuleArgument({
          name: "min",
          label: { en: "min", es: "mín" },
          description: {
            en: "Lower bound for the amount to generate",
            es: "Límite inferior para la cantidad a generar",
          },
          config: { type: ArgumentType.Number },
        }),
        new ModuleArgument({
          name: "max",
          label: { en: "max", es: "máx" },
          description: {
            en: "Upper bound for the amount to generate",
            es: "Límite superior para la cantidad a generar",
          },
          config: { type: ArgumentType.Number },
        }),
        new ModuleArgument({
          name: "precision",
          label: { en: "precision", es: "precisión" },
          description: {
            en: "Number of values after the decimal point",
            es: "Cantidad de valores después del punto flotante",
          },
          config: { type: ArgumentType.Number },
        }),
        new ModuleArgument({
          name: "symbol",
          label: { en: "symbol", es: "símbolo" },
          description: {
            en: "Currency symbol that appears before the amount",
            es: "Símbolo monetario que aparece delante de la cantidad de dinero",
          },
          config: { type: ArgumentType.Text, default: "$" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.finance.amount({
      min: args.number("min"),
      max: args.number("max"),
      precision: args.number("precision"),
      symbol: args.text("symbol"),
    })
  }
}
