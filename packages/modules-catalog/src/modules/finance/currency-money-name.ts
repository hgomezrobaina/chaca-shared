import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class CurrencyMoneyName extends Module {
  constructor() {
    super({
      name: "Currency Money Name",
      id: "currency_money_name",
      method: "currencyMoneyName",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.finance.currencyMoneyName()
  }
}
