import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Type extends Module {
  constructor() {
    super({
      name: "Animal type",
      id: "type",
      method: "type",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.animal.type()
  }
}
