import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Cron extends Module {
  constructor() {
    super({
      name: "Cron",
      id: "cron",
      method: "cron",
      args: [
        new ModuleArgument({
          name: "includeYear",
          label: { en: "include year", es: "incluir año" },
          description: {
            en: "Include a year in the generated expression",
            es: "Incluir un año en la expresión generada",
          },
          config: { type: ArgumentType.Boolean, default: "false" },
        }),
        new ModuleArgument({
          name: "includeNonStandard",
          label: { en: "include non standard", es: "incluir no estándar" },
          description: {
            en: "Adds @yearly, @monthly, @daily and other tags to the generated expression",
            es: "Añade @yearly, @monthly, @daily y otras etiquetas en la expresión generada",
          },
          config: { type: ArgumentType.Boolean, default: "false" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.system.cron({
      includeYear: args.bool("includeYear"),
      includeNonStandard: args.bool("includeNonStandard"),
    })
  }
}
