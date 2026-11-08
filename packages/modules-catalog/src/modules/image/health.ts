import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Health extends Module {
  constructor() {
    super({
      name: "Health",
      id: "health",
      method: "health",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.image.health()
  }
}
