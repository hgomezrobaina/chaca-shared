import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Emoji extends Module {
  constructor() {
    super({
      name: "Emoji",
      id: "emoji",
      method: "emoji",
      args: [
        new ModuleArgument({
          name: "emoji",
          label: { en: "emoji", es: "emoji" },
          description: { en: "Emoji category", es: "Categoría del emoji" },
          config: {
            type: ArgumentType.Select,
            values: [
              "smiley",
              "body",
              "person",
              "nature",
              "food",
              "travel",
              "activity",
              "object",
              "symbol",
            ],
          },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.internet.emoji({
      emoji: args.select("emoji") as
        | "smiley"
        | "body"
        | "person"
        | "nature"
        | "food"
        | "travel"
        | "activity"
        | "object"
        | "symbol"
        | undefined,
    })
  }
}
