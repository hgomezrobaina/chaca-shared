import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Rodent extends Module {
  constructor() {
    super({
      name: "Rodent",
      id: "rodent",
      method: "rodent",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.animal.rodent()
  }
}
