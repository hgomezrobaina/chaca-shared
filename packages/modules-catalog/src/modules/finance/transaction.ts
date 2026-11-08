import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Transaction extends Module {
  constructor() {
    super({
      name: "Transaction",
      id: "transaction",
      method: "transaction",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.finance.transaction()
  }
}
