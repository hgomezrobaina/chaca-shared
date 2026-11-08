import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Cow extends Module {
  constructor() {
    super({
      name: "Cow",
      id: "cow",
      method: "cow",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.animal.cow()
  }
}
