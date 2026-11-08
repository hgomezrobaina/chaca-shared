import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class CreditCard extends Module {
  constructor() {
    super({
      name: "Credit Card",
      id: "credit_card",
      method: "creditCard",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.finance.creditCard()
  }
}
