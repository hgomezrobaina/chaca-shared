import { Language, modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class FirstName extends Module {
  constructor() {
    super({
      name: "First Name",
      id: "first_name",
      method: "firstName",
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
    return modules.person.firstName({
      language: args.select("language") as Language | undefined,
      sex: args.select("sex") as "male" | "female" | undefined,
    })
  }
}
