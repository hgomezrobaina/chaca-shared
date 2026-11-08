import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Url extends Module {
  constructor() {
    super({
      name: "Url",
      id: "url",
      method: "url",
      args: [
        new ModuleArgument({
          name: "secure",
          label: { en: "secure", es: "seguro" },
          description: {
            en: "The generated url uses the https protocol",
            es: "La url generada usa el protocolo https",
          },
          config: { type: ArgumentType.Boolean },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.internet.url({ secure: args.bool("secure") })
  }
}
