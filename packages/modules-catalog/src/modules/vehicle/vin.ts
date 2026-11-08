import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Vin extends Module {
  constructor() {
    super({
      name: "Vin",
      id: "vin",
      method: "vin",
      args: [
        new ModuleArgument({
          name: "year",
          label: { en: "year", es: "año" },
          description: {
            en: "Model year encoded by the VIN",
            es: "Año de modelo que codifica el VIN",
          },
          config: { type: ArgumentType.Number },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.vehicle.vin({ year: args.number("year") })
  }
}
