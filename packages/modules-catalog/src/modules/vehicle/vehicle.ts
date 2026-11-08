import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Vehicle extends Module {
  constructor() {
    super({
      name: "Vehicle",
      id: "vehicle",
      method: "vehicle",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.vehicle.vehicle()
  }
}
