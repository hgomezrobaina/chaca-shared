import { Language, modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Sentences extends Module {
  constructor() {
    super({
      name: "Sentences",
      id: "sentences",
      method: "sentences",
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
          name: "sentencesCount",
          label: { en: "sentences count", es: "cantidad de oraciones" },
          description: {
            en: "Number of sentences to generate",
            es: "Cantidad de oraciones a generar",
          },
          config: { type: ArgumentType.Number },
        }),
        new ModuleArgument({
          name: "separator",
          label: { en: "separator", es: "separador" },
          description: { en: "Separator between sentences", es: "Separador entre oraciones" },
          config: { type: ArgumentType.Text },
        }),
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
    return modules.lorem.sentences({
      language: args.select("language") as Language | undefined,
      sentencesCount: args.number("sentencesCount"),
      separator: args.text("separator"),
      wordsMin: args.number("wordsMin"),
      wordsMax: args.number("wordsMax"),
    })
  }
}
