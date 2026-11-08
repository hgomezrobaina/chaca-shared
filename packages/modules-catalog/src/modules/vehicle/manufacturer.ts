import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Manufacturer extends Module {
  constructor() {
    super({
      name: "Manufacturer",
      id: "manufacturer",
      method: "manufacturer",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.vehicle.manufacturer()
  }
}
