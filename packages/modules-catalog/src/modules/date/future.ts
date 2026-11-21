import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Future extends Module {
  constructor() {
    super({
      name: "Future",
      id: "future",
      method: "future",
      args: [
        new ModuleArgument({
          name: "years",
          label: { en: "years", es: "años" },
          description: {
            en: "Range of years in which the date to generate falls",
            es: "Rango de años en los que se encuentra la fecha a generar",
          },
          config: { type: ArgumentType.Number },
        }),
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
    return modules.date.future({ years: args.number("years"), refDate: args.date("refDate") })
  }
}
