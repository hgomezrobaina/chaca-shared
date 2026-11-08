import { Language, modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Unit extends Module {
  constructor() {
    super({
      name: "Unit",
      id: "unit",
      method: "unit",
      args: [
        new ModuleArgument({
          name: "language",
          label: { en: "language", es: "idioma" },
          description: {
            en: "Language to generate the unit name in",
            es: "Idioma en el que generar el nombre de la unidad",
          },
          config: { type: ArgumentType.Select, values: ["en", "es"], default: "'en'" },
        }),
        new ModuleArgument({
          name: "type",
          label: { en: "type", es: "tipo" },
          description: {
            en: "Format of the unit of measurement",
            es: "Formato de la unidad de medida",
          },
          config: { type: ArgumentType.Select, values: ["symbol", "name"], default: "'name'" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.science.unit({
      language: args.select("language") as Language | undefined,
      type: args.select("type") as "symbol" | "name" | undefined,
    })
  }
}
