import { Language, modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Conjuction extends Module {
  constructor() {
    super({
      name: "Conjuction",
      id: "conjuction",
      // El id se conserva (está guardado en los datasets); el método es el de chaca, no su alias deprecado.
      method: "conjunction",
      args: [
        new ModuleArgument({
          name: "language",
          label: { en: "language", es: "idioma" },
          description: {
            en: "Language the word belongs to",
            es: "Idioma al que pertenece la palabra",
          },
          config: { type: ArgumentType.Select, values: ["es", "en"], default: "'en'" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.word.conjunction({ language: args.select("language") as Language | undefined })
  }
}
