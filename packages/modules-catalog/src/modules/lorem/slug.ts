import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Slug extends Module {
  constructor() {
    super({
      name: "Slug",
      id: "slug",
      method: "slug",
      args: [
        new ModuleArgument({
          name: "wordCount",
          label: { en: "words count", es: "cantidad de palabras" },
          description: {
            en: "Number of words in the text string",
            es: "Cantidad de palabras en la cadena de texto",
          },
          config: { type: ArgumentType.Number },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.lorem.slug({ wordCount: args.number("wordCount") })
  }
}
