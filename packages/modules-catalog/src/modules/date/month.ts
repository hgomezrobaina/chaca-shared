import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Month extends Module {
  constructor() {
    super({
      name: "Month",
      id: "month",
      method: "month",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.date.month()
  }
}
