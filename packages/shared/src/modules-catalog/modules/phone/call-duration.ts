import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class CallDuration extends Module {
  constructor() {
    super({
      name: "Call Duration",
      id: "call_duration",
      method: "callDuration",
      args: [
        new ModuleArgument({
          name: "min",
          label: { en: "min", es: "mín" },
          description: {
            en: "Minimum number of minutes the call can have",
            es: "Mínima cantidad de minutos que puede tener la llamada",
          },
          config: { type: ArgumentType.Number },
        }),
        new ModuleArgument({
          name: "max",
          label: { en: "max", es: "máx" },
          description: {
            en: "Maximum number of minutes the call can have",
            es: "Máxima cantidad de minutos que puede tener la llamada",
          },
          config: { type: ArgumentType.Number },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.phone.callDuration({ min: args.number("min"), max: args.number("max") })
  }
}
