import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class LitecoinAddress extends Module {
  constructor() {
    super({
      name: "Litecoin Address",
      id: "litecoin_address",
      method: "litecoinAddress",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.finance.litecoinAddress()
  }
}
