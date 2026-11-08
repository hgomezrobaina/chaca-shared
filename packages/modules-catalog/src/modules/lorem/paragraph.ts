import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Paragraph extends Module {
  constructor() {
    super({
      name: "Paragraph",
      id: "paragraph",
      method: "paragraph",
      args: [
        new ModuleArgument({
          name: "count",
          label: { en: "count", es: "cantidad" },
          description: {
            en: "Number of sentences the paragraph will have",
            es: "Cantidad de oraciones que tendrá el párrafo",
          },
          config: { type: ArgumentType.Number },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.lorem.paragraph({ count: args.number("count") })
  }
}
