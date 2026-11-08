import { Language, modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Prefix extends Module {
  constructor() {
    super({
      name: "Prefix",
      id: "prefix",
      method: "prefix",
      args: [
        new ModuleArgument({
          name: "language",
          label: { en: "language", es: "idioma" },
          description: {
            en: "Language to generate the prefix in",
            es: "Idioma en el que generar el tratamiento",
          },
          config: { type: ArgumentType.Select, values: ["en", "es"], default: "'en'" },
        }),
        new ModuleArgument({
          name: "sex",
          label: { en: "sex", es: "sexo" },
          description: { en: "Sex of the person", es: "Sexo de la persona" },
          config: { type: ArgumentType.Select, values: ["male", "female"] },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.person.prefix({
      language: args.select("language") as Language | undefined,
      sex: args.select("sex") as "male" | "female" | undefined,
    })
  }
}
