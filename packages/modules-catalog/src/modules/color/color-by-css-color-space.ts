import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class ColorByCssColorSpace extends Module {
  constructor() {
    super({
      name: "Color by CSS Color Space",
      id: "color_by_css_color_space",
      method: "colorByCSSColorSpace",
      args: [
        new ModuleArgument({
          name: "format",
          label: { en: "format", es: "formato" },
          description: { en: "Format of the color to generate", es: "Formato del color a generar" },
          config: { type: ArgumentType.Select, values: ["binary", "css"], default: "'css'" },
        }),
        new ModuleArgument({
          name: "space",
          label: { en: "space", es: "espacio" },
          description: {
            en: "CSS Space to generate the color",
            es: "CSS Space para generar el color",
          },
          config: {
            type: ArgumentType.Select,
            values: ["sRGB", "display-p3", "rec2020", "a98-rgb", "prophoto-rgb"],
            default: "'sRGB'",
          },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.color.colorByCSSColorSpace({
      format: args.select("format") as "binary" | "css" | undefined,
      space: args.select("space") as
        "sRGB" | "display-p3" | "rec2020" | "a98-rgb" | "prophoto-rgb" | undefined,
    })
  }
}
