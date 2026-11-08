import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Bear extends Module {
  constructor() {
    super({
      name: "Bear",
      id: "bear",
      method: "bear",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.animal.bear()
  }
}
