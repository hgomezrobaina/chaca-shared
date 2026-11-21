import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Anytime extends Module {
  constructor() {
    super({
      name: "Anytime",
      id: "anytime",
      method: "anytime",
      args: [
        new ModuleArgument({
          name: "refDate",
          label: { en: "ref date", es: "fecha de referencia" },
          description: {
            en: "Date used as the reference point for the defined range",
            es: "Fecha que se usa como punto de referencia para el rango definido",
          },
          config: { type: ArgumentType.Date, default: "new Date()" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.date.anytime({ refDate: args.date("refDate") })
  }
}
