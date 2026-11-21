import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Horse extends Module {
  constructor() {
    super({
      name: "Horse",
      id: "horse",
      method: "horse",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.animal.horse()
  }
}
