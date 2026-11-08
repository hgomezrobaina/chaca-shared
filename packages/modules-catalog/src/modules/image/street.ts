import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Street extends Module {
  constructor() {
    super({
      name: "Street",
      id: "street",
      method: "street",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.image.street()
  }
}
