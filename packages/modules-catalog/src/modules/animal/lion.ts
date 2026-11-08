import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Lion extends Module {
  constructor() {
    super({
      name: "Lion",
      id: "lion",
      method: "lion",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.animal.lion()
  }
}
