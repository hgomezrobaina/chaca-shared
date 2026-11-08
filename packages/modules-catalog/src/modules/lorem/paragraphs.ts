import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Paragraphs extends Module {
  constructor() {
    super({
      name: "Paragraphs",
      id: "paragraphs",
      method: "paragraphs",
      args: [
        new ModuleArgument({
          name: "paragraphsCount",
          label: { en: "count", es: "cantidad" },
          description: {
            en: "Number of paragraphs to generate",
            es: "Cantidad de párrafos a generar",
          },
          config: { type: ArgumentType.Number },
        }),
        new ModuleArgument({
          name: "separator",
          label: { en: "separator", es: "separador" },
          description: { en: "Separator between paragraphs", es: "Separador entre párrafos" },
          config: { type: ArgumentType.Text },
        }),
        new ModuleArgument({
          name: "minSentences",
          label: { en: "min sentences", es: "mín. de oraciones" },
          description: {
            en: "Minimum number of sentences each paragraph can have",
            es: "Cantidad mínima de oraciones que puede tener cada párrafo",
          },
          config: { type: ArgumentType.Number },
        }),
        new ModuleArgument({
          name: "maxSentences",
          label: { en: "max sentences", es: "máx. de oraciones" },
          description: {
            en: "Maximum number of sentences each paragraph can have",
            es: "Cantidad máxima de oraciones que puede tener cada párrafo",
          },
          config: { type: ArgumentType.Number },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.lorem.paragraphs({
      paragraphsCount: args.number("paragraphsCount"),
      separator: args.text("separator"),
      minSentences: args.number("minSentences"),
      maxSentences: args.number("maxSentences"),
    })
  }
}
