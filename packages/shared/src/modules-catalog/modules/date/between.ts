import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Between extends Module {
  constructor() {
    super({
      name: "Between",
      id: "between",
      method: "between",
      args: [
        new ModuleArgument({
          name: "from",
          label: { en: "from", es: "desde" },
          description: {
            en: "Lower bound of the date to generate",
            es: "Límite inferior de la fecha a generar",
          },
          config: { type: ArgumentType.Date },
        }),
        new ModuleArgument({
          name: "to",
          label: { en: "to", es: "hasta" },
          description: {
            en: "Upper bound of the date to generate",
            es: "Límite superior de la fecha a generar",
          },
          config: { type: ArgumentType.Date },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.date.between({ from: args.date("from"), to: args.date("to") })
  }
}
