import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Pin extends Module {
  constructor() {
    super({
      name: "Pin",
      id: "pin",
      method: "pin",
      args: [
        new ModuleArgument({
          name: "length",
          label: { en: "length", es: "longitud" },
          description: { en: "Length of the PIN code", es: "Longitud del código PIN" },
          config: { type: ArgumentType.Number, default: "4" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.finance.pin({ length: args.number("length") })
  }
}
