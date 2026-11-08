import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Number extends Module {
  constructor() {
    super({
      name: "Number",
      id: "number",
      method: "number",
      args: [
        new ModuleArgument({
          name: "format",
          label: { en: "format", es: "formato" },
          description: { en: "Phone number format", es: "Formato del número de teléfono" },
          config: { type: ArgumentType.Text },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.phone.number({ format: args.text("format") })
  }
}
