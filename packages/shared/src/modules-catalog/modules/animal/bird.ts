import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Bird extends Module {
  constructor() {
    super({
      name: "Bird",
      id: "bird",
      method: "bird",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.animal.bird()
  }
}
