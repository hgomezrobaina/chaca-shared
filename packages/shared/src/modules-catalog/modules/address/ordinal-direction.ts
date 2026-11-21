import { Language, modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class OrdinalDirection extends Module {
  constructor() {
    super({
      name: "Ordinal Direction",
      id: "ordinal_direction",
      method: "ordinalDirection",
      args: [
        new ModuleArgument({
          name: "language",
          label: { en: "language", es: "idioma" },
          description: {
            en: "Language to generate the direction in",
            es: "Idioma en el que generar la dirección",
          },
          config: { type: ArgumentType.Select, values: ["en", "es"], default: "'en'" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.address.ordinalDirection({
      language: args.select("language") as Language | undefined,
    })
  }
}
