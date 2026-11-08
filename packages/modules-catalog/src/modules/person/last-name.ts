import { Language, modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class LastName extends Module {
  constructor() {
    super({
      name: "Last Name",
      id: "last_name",
      method: "lastName",
      args: [
        new ModuleArgument({
          name: "language",
          label: { en: "language", es: "idioma" },
          description: {
            en: "Language from which the value will be selected",
            es: "Idioma del cual se seleccionará el valor",
          },
          config: { type: ArgumentType.Select, values: ["en", "es"] },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.person.lastName({ language: args.select("language") as Language | undefined })
  }
}
