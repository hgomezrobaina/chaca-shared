import { Language, modules } from "chaca"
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
          name: "language",
          label: { en: "language", es: "idioma" },
          description: {
            en: "Language to draw the vocabulary from",
            es: "Idioma del que se toma el vocabulario",
          },
          config: { type: ArgumentType.Select, values: ["en", "es"], default: "'en'" },
        }),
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
    return modules.lorem.words({
      language: args.select("language") as Language | undefined,
      count: args.number("count"),
    })
  }
}
