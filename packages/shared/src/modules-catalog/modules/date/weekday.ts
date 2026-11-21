import { Language, modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Weekday extends Module {
  constructor() {
    super({
      name: "Weekday",
      id: "weekday",
      method: "weekDay",
      args: [
        new ModuleArgument({
          name: "language",
          label: { en: "language", es: "idioma" },
          description: {
            en: "Language to generate the weekday name in",
            es: "Idioma en el que generar el nombre del día de la semana",
          },
          config: { type: ArgumentType.Select, values: ["en", "es"], default: "'en'" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.date.weekDay({ language: args.select("language") as Language | undefined })
  }
}
