import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class MoneyCode extends Module {
  constructor() {
    super({
      name: "Money Code",
      id: "money_code",
      method: "moneyCode",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.finance.moneyCode()
  }
}
