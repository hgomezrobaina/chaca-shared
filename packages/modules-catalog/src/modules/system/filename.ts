import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Filename extends Module {
  constructor() {
    super({
      name: "File Name",
      id: "filename",
      method: "filename",
      args: [
        new ModuleArgument({
          name: "ext",
          label: { en: "ext", es: "extensión" },
          description: { en: "File extension", es: "Extensión del archivo" },
          config: { type: ArgumentType.Text },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.system.filename({ ext: args.text("ext") })
  }
}
