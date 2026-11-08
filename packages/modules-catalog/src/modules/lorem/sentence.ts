import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Sentence extends Module {
  constructor() {
    super({
      name: "Sentence",
      id: "sentence",
      method: "sentence",
      args: [
        new ModuleArgument({
          name: "wordsMin",
          label: { en: "min words", es: "mín. de palabras" },
          description: {
            en: "Minimum number of words in each sentence",
            es: "Cantidad mínima de palabras en cada oración",
          },
          config: { type: ArgumentType.Number },
        }),
        new ModuleArgument({
          name: "wordsMax",
          label: { en: "max words", es: "máx. de palabras" },
          description: {
            en: "Maximum number of words in each sentence",
            es: "Cantidad máxima de palabras en cada oración",
          },
          config: { type: ArgumentType.Number },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.lorem.sentence({
      wordsMin: args.number("wordsMin"),
      wordsMax: args.number("wordsMax"),
    })
  }
}
