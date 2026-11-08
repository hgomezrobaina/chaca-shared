import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class OrdinalDirection extends Module {
  constructor() {
    super({
      name: "Ordinal Direction",
      id: "ordinal_direction",
      method: "ordinalDirection",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.address.ordinalDirection()
  }
}
