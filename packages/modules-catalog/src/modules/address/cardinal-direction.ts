import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class CardinalDirection extends Module {
  constructor() {
    super({
      name: "Cardinal Direction",
      id: "cardinal_direction",
      method: "cardinalDirection",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.address.cardinalDirection()
  }
}
