import { Language, modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Type extends Module {
  constructor() {
    super({
      name: "Animal type",
      id: "type",
      method: "type",
      args: [
        new ModuleArgument({
          name: "language",
          label: { en: "language", es: "idioma" },
          description: {
            en: "Language to generate the animal type in",
            es: "Idioma en el que generar el tipo de animal",
          },
          config: { type: ArgumentType.Select, values: ["en", "es"], default: "'en'" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.animal.type({ language: args.select("language") as Language | undefined })
  }
}
