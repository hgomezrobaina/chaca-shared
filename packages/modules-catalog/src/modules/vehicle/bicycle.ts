import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Bicycle extends Module {
  constructor() {
    super({
      name: "Bicycle",
      id: "bicycle",
      method: "bicycle",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.vehicle.bicycle()
  }
}
