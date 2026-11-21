import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Cmyk extends Module {
  constructor() {
    super({
      name: "Cmyk",
      id: "cmyk",
      method: "cmyk",
      args: [
        new ModuleArgument({
          name: "format",
          label: { en: "format", es: "formato" },
          description: { en: "Format of the color to generate", es: "Formato del color a generar" },
          config: { type: ArgumentType.Select, values: ["binary", "css"], default: "'css'" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.color.cmyk({ format: args.select("format") as "binary" | "css" | undefined })
  }
}
