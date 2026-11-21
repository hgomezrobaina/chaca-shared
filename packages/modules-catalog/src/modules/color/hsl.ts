import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Hsl extends Module {
  constructor() {
    super({
      name: "Hsl",
      id: "hsl",
      method: "hsl",
      args: [
        new ModuleArgument({
          name: "format",
          label: { en: "format", es: "formato" },
          description: { en: "Format of the color to generate", es: "Formato del color a generar" },
          config: { type: ArgumentType.Select, values: ["binary", "css"], default: "'css'" },
        }),
        new ModuleArgument({
          name: "includeAlpha",
          label: { en: "include alpha", es: "incluir alfa" },
          description: {
            en: "Adds an alpha value to the generated color",
            es: "Añade un valor alpha al color generado",
          },
          config: { type: ArgumentType.Boolean, default: "false" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.color.hsl({
      format: args.select("format") as "binary" | "css" | undefined,
      includeAlpha: args.bool("includeAlpha"),
    })
  }
}
