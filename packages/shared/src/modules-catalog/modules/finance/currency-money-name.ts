import { Language, modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class CurrencyMoneyName extends Module {
  constructor() {
    super({
      name: "Currency Money Name",
      id: "currency_money_name",
      method: "currencyMoneyName",
      args: [
        new ModuleArgument({
          name: "language",
          label: { en: "language", es: "idioma" },
          description: {
            en: "Language to generate the currency name in",
            es: "Idioma en el que generar el nombre de la moneda",
          },
          config: { type: ArgumentType.Select, values: ["en", "es"], default: "'en'" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.finance.currencyMoneyName({
      language: args.select("language") as Language | undefined,
    })
  }
}
