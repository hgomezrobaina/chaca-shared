import { Language as ChacaLanguage, modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Language extends Module {
  constructor() {
    super({
      name: "Language",
      id: "language",
      method: "language",
      args: [
        new ModuleArgument({
          name: "language",
          label: { en: "language", es: "idioma" },
          description: {
            en: "Language to generate the language name in",
            es: "Idioma en el que generar el nombre del idioma",
          },
          config: { type: ArgumentType.Select, values: ["en", "es"], default: "'en'" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.person.language({
      language: args.select("language") as ChacaLanguage | undefined,
    })
  }
}
