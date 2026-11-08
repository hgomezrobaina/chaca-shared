import { modules } from "chaca"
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
          name: "sex",
          label: { en: "sex", es: "sexo" },
          description: { en: "Sex of the person", es: "Sexo de la persona" },
          config: { type: ArgumentType.Select, values: ["male", "female"] },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.person.prefix({ sex: args.select("sex") as "male" | "female" | undefined })
  }
}
