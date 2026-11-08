import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Words extends Module {
  constructor() {
    super({
      name: "Words",
      id: "words",
      method: "words",
      args: [
        new ModuleArgument({
          name: "count",
          label: { en: "count", es: "cantidad" },
          description: { en: "Number of words to generate", es: "Cantidad de palabras a generar" },
          config: { type: ArgumentType.Number },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.lorem.words({ count: args.number("count") })
  }
}
