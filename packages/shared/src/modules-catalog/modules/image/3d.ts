import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class ThreeD extends Module {
  constructor() {
    super({
      name: "3D",
      id: "3d",
      method: "threeDimension",
      args: [
        new ModuleArgument({
          name: "width",
          label: { en: "width", es: "ancho" },
          description: { en: "Width of the image in pixels", es: "Ancho de la imagen en píxeles" },
          config: { type: ArgumentType.Number },
        }),
        new ModuleArgument({
          name: "height",
          label: { en: "height", es: "alto" },
          description: { en: "Height of the image in pixels", es: "Alto de la imagen en píxeles" },
          config: { type: ArgumentType.Number },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.image.threeDimension({
      width: args.number("width"),
      height: args.number("height"),
    })
  }
}
