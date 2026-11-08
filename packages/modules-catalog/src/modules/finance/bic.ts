import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Bic extends Module {
  constructor() {
    super({
      name: "Bic",
      id: "bic",
      method: "bic",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.finance.bic()
  }
}
