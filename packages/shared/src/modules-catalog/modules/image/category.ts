import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Category extends Module {
  constructor() {
    super({
      name: "Category",
      id: "category",
      method: "category",
      args: [
        new ModuleArgument({
          name: "category",
          label: { en: "category", es: "categoría" },
          description: {
            en: "Category the image belongs to",
            es: "Categoría a la que pertenece la imagen",
          },
          config: { type: ArgumentType.Text },
        }),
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
    return modules.image.category({
      category: args.text("category"),
      width: args.number("width"),
      height: args.number("height"),
    })
  }
}
