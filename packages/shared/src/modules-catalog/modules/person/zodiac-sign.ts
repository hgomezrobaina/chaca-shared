import { Language, modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class ZodiacSign extends Module {
  constructor() {
    super({
      name: "Zodiac Sign",
      id: "zodiac_sign",
      method: "zodiacSign",
      args: [
        new ModuleArgument({
          name: "language",
          label: { en: "language", es: "idioma" },
          description: {
            en: "Language to generate the zodiac sign in",
            es: "Idioma en el que generar el signo del zodiaco",
          },
          config: { type: ArgumentType.Select, values: ["en", "es"], default: "'en'" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.person.zodiacSign({
      language: args.select("language") as Language | undefined,
    })
  }
}
