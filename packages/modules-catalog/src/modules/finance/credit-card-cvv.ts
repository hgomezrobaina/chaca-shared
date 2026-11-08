import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class CreditCardCvv extends Module {
  constructor() {
    super({
      name: "Credit Card CVV",
      id: "credit_card_cvv",
      method: "creditCardCVV",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.finance.creditCardCVV()
  }
}
