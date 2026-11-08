import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class AccountType extends Module {
  constructor() {
    super({
      name: "Account Type",
      id: "account_type",
      method: "accountType",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.finance.accountType()
  }
}
