import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Crocodilia extends Module {
  constructor() {
    super({
      name: "Crocodilia",
      id: "crocodilia",
      method: "crocodilia",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.animal.crocodilia()
  }
}
