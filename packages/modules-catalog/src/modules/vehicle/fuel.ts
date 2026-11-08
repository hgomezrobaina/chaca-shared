import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Fuel extends Module {
  constructor() {
    super({
      name: "Fuel",
      id: "fuel",
      method: "fuel",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.vehicle.fuel()
  }
}
