import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Soon extends Module {
  constructor() {
    super({
      name: "Soon",
      id: "soon",
      method: "soon",
      args: [
        new ModuleArgument({
          name: "days",
          label: { en: "days", es: "días" },
          description: {
            en: "Range of days in which the date to generate will fall",
            es: "Rango de días en los que se va a encontrar la fecha a generar",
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
    return modules.date.soon({ days: args.number("days"), refDate: args.date("refDate") })
  }
}
