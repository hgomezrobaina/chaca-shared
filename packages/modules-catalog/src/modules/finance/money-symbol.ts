import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class MoneySymbol extends Module {
  constructor() {
    super({
      name: "Money Symbol",
      id: "money_symbol",
      method: "moneySymbol",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.finance.moneySymbol()
  }
}
