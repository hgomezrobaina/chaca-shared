import { Language, modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class PeriodicTableElement extends Module {
  constructor() {
    super({
      name: "Periodic Table Element",
      id: "periodic_table_element",
      method: "periodicTableElement",
      args: [
        new ModuleArgument({
          name: "language",
          label: { en: "language", es: "idioma" },
          description: {
            en: "Language to generate the element name in",
            es: "Idioma en el que generar el nombre del elemento",
          },
          config: { type: ArgumentType.Select, values: ["en", "es"], default: "'en'" },
        }),
        new ModuleArgument({
          name: "type",
          label: { en: "type", es: "tipo" },
          description: { en: "Format of the element", es: "Formato del elemento" },
          config: { type: ArgumentType.Select, values: ["symbol", "name"], default: "'name'" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.science.periodicTableElement({
      language: args.select("language") as Language | undefined,
      type: args.select("type") as "symbol" | "name" | undefined,
    })
  }
}
