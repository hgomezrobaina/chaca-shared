import { Language, modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class AccountType extends Module {
  constructor() {
    super({
      name: "Account Type",
      id: "account_type",
      method: "accountType",
      args: [
        new ModuleArgument({
          name: "language",
          label: { en: "language", es: "idioma" },
          description: {
            en: "Language to generate the account type in",
            es: "Idioma en el que generar el tipo de cuenta",
          },
          config: { type: ArgumentType.Select, values: ["en", "es"], default: "'en'" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.finance.accountType({
      language: args.select("language") as Language | undefined,
    })
  }
}
